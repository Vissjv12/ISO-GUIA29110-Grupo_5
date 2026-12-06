"""Evaluaciones, respuestas y evidencias (M4) y su resumen e historial (M5). RF-06 a RF-12 y RF-14.

Escribir exige rol evaluador o admin; leer, cualquier rol con sesión (E07a §4). El detalle de cada ruta
(cuerpos, códigos de error) está en docs/api/openapi.yaml.
"""
from __future__ import annotations

import re
import uuid
from datetime import date
from pathlib import Path as Ruta
from typing import Any, Literal, Optional
from urllib.parse import urlparse

from fastapi import APIRouter, Depends, File, Form, HTTPException, Path, Query, UploadFile, status
from pydantic import BaseModel, ConfigDict, Field, field_validator
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.api.organizaciones import ESCRITURA, LECTURA, obtener_organizacion_o_404
from app.auth.seguridad import requerir_rol
from app.config import Configuracion
from app.dependencias import obtener_configuracion, obtener_db
from app.models import Evaluacion, Evidencia, Norma, Respuesta, Usuario
from app.services import evaluaciones as servicio
from app.services.resumen import construir_resumen

router = APIRouter(tags=["evaluaciones"])

LIMITE_ARCHIVO = 10 * 1024 * 1024  # 10 MiB (contrato: 413 si se excede)
BLOQUE = 1024 * 1024
LARGO_RESPONSABLE = 200  # columna String(200) del ER


# ---------------------------------------------------------------- cuerpos de entrada


class EvaluacionEntrada(BaseModel):
    model_config = ConfigDict(extra="forbid")
    organizacion_id: int = Field(ge=1)
    norma_id: int = Field(ge=1)


class RespuestaEntrada(BaseModel):
    """``valor`` es obligatorio (``null`` quita la marca). Los demás campos, si se omiten, conservan lo anterior."""

    model_config = ConfigDict(extra="forbid")
    valor: Optional[Literal["C", "P", "NC", "NA"]]
    observacion: str = ""
    responsable: str = ""
    # Omitida = None. Un null explícito se rechaza: la fecha de una respuesta nunca queda vacía.
    fecha: date = None  # type: ignore[assignment]
    accion_mejora: str = ""

    @field_validator("responsable")
    @classmethod
    def _largo_responsable(cls, valor: str) -> str:
        if len(valor) > LARGO_RESPONSABLE:
            raise ValueError(f"no puede pasar de {LARGO_RESPONSABLE} caracteres")
        return valor


class EvidenciaEntrada(BaseModel):
    model_config = ConfigDict(extra="forbid")
    tipo: Literal["enlace"]
    ruta: str
    descripcion: str

    @field_validator("ruta")
    @classmethod
    def _enlace_http(cls, valor: str) -> str:
        valor = valor.strip()
        partes = urlparse(valor)
        if partes.scheme not in ("http", "https") or not partes.netloc or re.search(r"\s", valor):
            raise ValueError("debe ser un enlace http o https válido")
        return valor

    @field_validator("descripcion")
    @classmethod
    def _descripcion_con_texto(cls, valor: str) -> str:
        if not valor.strip():
            raise ValueError("no puede estar vacía")
        return valor.strip()


# ---------------------------------------------------------------- búsquedas con 404


def _evaluacion_o_404(db: Session, evaluacion_id: int) -> Evaluacion:
    evaluacion = db.get(Evaluacion, evaluacion_id)
    if evaluacion is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "La evaluación no existe.")
    return evaluacion


def _respuesta_o_404(db: Session, respuesta_id: int) -> Respuesta:
    respuesta = db.get(Respuesta, respuesta_id)
    if respuesta is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "La respuesta no existe.")
    return respuesta


def _evidencia_a_dict(evidencia: Evidencia) -> dict[str, Any]:
    return {
        "id": evidencia.id,
        "respuesta_id": evidencia.respuesta_id,
        "tipo": evidencia.tipo,
        "ruta": evidencia.ruta,
        "descripcion": evidencia.descripcion,
    }


# ---------------------------------------------------------------- evaluaciones


@router.post("/evaluaciones", status_code=status.HTTP_201_CREATED)
def crear_evaluacion(
    datos: EvaluacionEntrada,
    db: Session = Depends(obtener_db),
    usuario: Usuario = Depends(requerir_rol("admin", "evaluador")),
) -> dict[str, Any]:
    """Evaluación nueva sobre la versión vigente de la norma. La fecha y el evaluador los pone el servidor."""
    organizacion = obtener_organizacion_o_404(db, datos.organizacion_id)
    if db.get(Norma, datos.norma_id) is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "La norma no existe.")
    evaluacion = servicio.crear_evaluacion(db, organizacion, datos.norma_id, usuario)
    if evaluacion is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "La norma no tiene una versión publicada.")
    return servicio.evaluacion_a_dict(evaluacion, datos.norma_id)


@router.get("/evaluaciones", dependencies=[LECTURA])
def historial_de_evaluaciones(
    organizacion_id: Optional[int] = Query(default=None, ge=1),
    norma_id: Optional[int] = Query(default=None, ge=1),
    db: Session = Depends(obtener_db),
) -> list[dict[str, Any]]:
    """Historial (RF-14): fecha e id descendentes. Un filtro que no existe da 404; sin evaluaciones, lista vacía."""
    if organizacion_id is not None:
        obtener_organizacion_o_404(db, organizacion_id)
    if norma_id is not None and db.get(Norma, norma_id) is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "La norma no existe.")
    return servicio.historial(db, organizacion_id, norma_id)


@router.get("/evaluaciones/{evaluacion_id}/resumen", dependencies=[LECTURA])
def resumen_de_evaluacion(evaluacion_id: int = Path(ge=1), db: Session = Depends(obtener_db)) -> dict[str, Any]:
    """Porcentaje, estado, conteos, apartados y brechas. M6 imprime este mismo resumen en el PDF."""
    resumen = construir_resumen(db, evaluacion_id)
    if resumen is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "La evaluación no existe.")
    return resumen


# ---------------------------------------------------------------- respuestas


@router.put("/evaluaciones/{evaluacion_id}/respuestas/{item_id}", dependencies=[ESCRITURA])
def responder_item(
    datos: RespuestaEntrada,
    evaluacion_id: int = Path(ge=1),
    item_id: int = Path(ge=1),
    db: Session = Depends(obtener_db),
) -> dict[str, Any]:
    """Crea o actualiza la respuesta del ítem; ``valor`` null la deja sin responder."""
    evaluacion = _evaluacion_o_404(db, evaluacion_id)
    campos = {c: getattr(datos, c) for c in servicio.CAMPOS_RESPUESTA if c in datos.model_fields_set}
    try:
        respuesta = servicio.guardar_respuesta(db, evaluacion, item_id, datos.valor, campos)
    except servicio.ItemInexistente:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "El ítem no existe.") from None
    except servicio.ItemAjeno:
        raise HTTPException(422, "item: no pertenece a la norma de esta evaluación") from None
    return servicio.respuesta_a_dict(respuesta)


# ---------------------------------------------------------------- evidencias


@router.post("/respuestas/{respuesta_id}/evidencias", status_code=status.HTTP_201_CREATED, dependencies=[ESCRITURA])
def registrar_enlace(
    datos: EvidenciaEntrada, respuesta_id: int = Path(ge=1), db: Session = Depends(obtener_db)
) -> dict[str, Any]:
    """Guarda el enlace tal como se envió. No se descarga ni se visita (contrato)."""
    _respuesta_o_404(db, respuesta_id)
    evidencia = Evidencia(respuesta_id=respuesta_id, tipo="enlace", ruta=datos.ruta, descripcion=datos.descripcion)
    db.add(evidencia)
    db.commit()
    return _evidencia_a_dict(evidencia)


@router.get("/respuestas/{respuesta_id}/evidencias", dependencies=[LECTURA])
def consultar_evidencias(respuesta_id: int = Path(ge=1), db: Session = Depends(obtener_db)) -> list[dict[str, Any]]:
    _respuesta_o_404(db, respuesta_id)
    evidencias = db.scalars(select(Evidencia).where(Evidencia.respuesta_id == respuesta_id).order_by(Evidencia.id))
    return [_evidencia_a_dict(e) for e in evidencias]


def _nombre_para_mostrar(nombre: Optional[str]) -> str:
    """Nombre original del archivo, sin carpetas ni caracteres de control, para usarlo como descripción."""
    limpio = re.sub(r"[\x00-\x1f\x7f]", "", Ruta((nombre or "").replace("\\", "/")).name).strip()
    return limpio[:200]


@router.post("/respuestas/{respuesta_id}/archivos", status_code=status.HTTP_201_CREATED, dependencies=[ESCRITURA])
def adjuntar_archivo(
    respuesta_id: int = Path(ge=1),
    archivo: UploadFile = File(...),
    descripcion: str = Form(default=""),
    db: Session = Depends(obtener_db),
    config: Configuracion = Depends(obtener_configuracion),
) -> dict[str, Any]:
    """Guarda el archivo (máximo 10 MiB) con un nombre generado por el servidor.

    Nunca se usa el nombre que envía el cliente para escribir en disco, el archivo no se ejecuta ni se sirve, y
    la respuesta solo trae el nombre interno, no la ruta del disco.
    """
    _respuesta_o_404(db, respuesta_id)
    config.evidence_dir.mkdir(parents=True, exist_ok=True)
    nombre = uuid.uuid4().hex
    destino = config.evidence_dir / nombre
    total = 0
    try:
        with destino.open("wb") as salida:
            while bloque := archivo.file.read(BLOQUE):
                total += len(bloque)
                if total > LIMITE_ARCHIVO:
                    raise HTTPException(413, "El archivo supera el máximo de 10 MiB.")
                salida.write(bloque)
        if total == 0:
            raise HTTPException(422, "archivo: está vacío")
        evidencia = Evidencia(
            respuesta_id=respuesta_id,
            tipo="archivo",
            ruta=nombre,
            descripcion=descripcion.strip() or _nombre_para_mostrar(archivo.filename) or "Archivo adjunto",
        )
        db.add(evidencia)
        db.commit()
    except BaseException:
        destino.unlink(missing_ok=True)
        db.rollback()
        raise
    return _evidencia_a_dict(evidencia)
