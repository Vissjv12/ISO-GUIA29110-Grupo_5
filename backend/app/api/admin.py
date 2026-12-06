"""Administración de contenido, base de M7 (RF-15, RF-16). Solo rol admin.

Incluye las dos rutas del contrato 0.2.0: crear familia e importar una ficha v1.0. El resto del CRUD de M7
(usuarios, edición y eliminación) lo agrega Ricardo sobre esta base.
"""
from __future__ import annotations

import json
from typing import Any

import yaml
from fastapi import APIRouter, Depends, HTTPException, Path, Request, status
from pydantic import BaseModel, ConfigDict, Field
from sqlalchemy.orm import Session

from app.auth.seguridad import requerir_rol
from app.config import Configuracion
from app.dependencias import obtener_configuracion, obtener_db
from app.models import Familia
from app.repositories import contenido as repo
from app.services.importacion import FichaNoValida, FichaSinCambios, publicar_norma

router = APIRouter(prefix="/admin", tags=["admin"], dependencies=[Depends(requerir_rol("admin"))])


class FamiliaEntrada(BaseModel):
    model_config = ConfigDict(extra="forbid")
    nombre: str = Field(min_length=1)
    descripcion: str


@router.post("/familias", status_code=status.HTTP_201_CREATED)
def crear_familia(datos: FamiliaEntrada, db: Session = Depends(obtener_db)) -> dict[str, Any]:
    nombre = datos.nombre.strip()
    if not nombre:
        raise HTTPException(422, "nombre: no puede estar vacío")
    if repo.obtener_familia_por_nombre(db, nombre) is not None:
        raise HTTPException(422, "nombre: ya existe una familia con ese nombre")
    familia = Familia(nombre=nombre, descripcion=datos.descripcion)
    db.add(familia)
    db.commit()
    return {"id": familia.id, "nombre": familia.nombre, "descripcion": familia.descripcion}


@router.post("/familias/{familia_id}/normas/importar", status_code=status.HTTP_201_CREATED)
async def importar_norma(
    request: Request,
    familia_id: int = Path(ge=1),
    db: Session = Depends(obtener_db),
    config: Configuracion = Depends(obtener_configuracion),
) -> dict[str, Any]:
    """Importa una ficha JSON o YAML en una transacción atómica y publica una versión nueva."""
    familia = repo.obtener_familia(db, familia_id)
    if familia is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "La familia no existe.")
    cuerpo = await request.body()
    tipo = request.headers.get("content-type", "").split(";")[0].strip().lower()
    try:
        if tipo in ("application/yaml", "application/x-yaml", "text/yaml"):
            ficha = yaml.safe_load(cuerpo.decode("utf-8"))
        else:
            ficha = json.loads(cuerpo.decode("utf-8"))
    except (UnicodeDecodeError, json.JSONDecodeError, yaml.YAMLError):
        raise HTTPException(422, "El cuerpo no es un JSON o YAML válido.") from None
    try:
        norma = publicar_norma(db, familia, ficha, config.esquema_norma)
        db.commit()
    except FichaNoValida as error:
        db.rollback()
        raise HTTPException(422, "; ".join(error.errores)) from None
    except FichaSinCambios as error:
        db.rollback()
        raise HTTPException(status.HTTP_409_CONFLICT, str(error)) from None
    return repo.indice_de(norma.id, ficha)
