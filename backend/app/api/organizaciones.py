"""Organizaciones y su resumen de cumplimiento (M4 y M5; RF-05, RF-09, RF-10, RF-11).

Leer exige sesión con cualquier rol; registrar una organización exige rol evaluador o admin (E07a §4).
"""
from __future__ import annotations

from typing import Any, Optional

from fastapi import APIRouter, Depends, HTTPException, Path, Query, status
from pydantic import BaseModel, ConfigDict, Field
from sqlalchemy.orm import Session

from app.auth.seguridad import requerir_rol
from app.dependencias import obtener_db
from app.models import Organizacion
from app.repositories import contenido as repo
from app.services import evaluaciones as servicio

router = APIRouter(tags=["organizaciones"])

LECTURA = Depends(requerir_rol("admin", "evaluador", "consultor"))
ESCRITURA = Depends(requerir_rol("admin", "evaluador"))


class OrganizacionEntrada(BaseModel):
    model_config = ConfigDict(extra="forbid")
    nombre: str = Field(min_length=1)
    numero_personas: int = Field(ge=1)
    perfil_objetivo: str


def obtener_organizacion_o_404(db: Session, organizacion_id: int) -> Organizacion:
    organizacion = db.get(Organizacion, organizacion_id)
    if organizacion is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "La organización no existe.")
    return organizacion


@router.get("/organizaciones", dependencies=[LECTURA])
def listar_organizaciones(db: Session = Depends(obtener_db)) -> list[dict[str, Any]]:
    """Todas las organizaciones, de la más antigua a la más nueva; lista vacía si no hay ninguna."""
    return [servicio.organizacion_a_dict(o) for o in servicio.listar_organizaciones(db)]


@router.post("/organizaciones", status_code=status.HTTP_201_CREATED, dependencies=[ESCRITURA])
def registrar_organizacion(datos: OrganizacionEntrada, db: Session = Depends(obtener_db)) -> dict[str, Any]:
    nombre = datos.nombre.strip()
    if not nombre:
        raise HTTPException(422, "nombre: no puede estar vacío")
    organizacion = servicio.crear_organizacion(db, nombre, datos.numero_personas, datos.perfil_objetivo.strip())
    return servicio.organizacion_a_dict(organizacion)


@router.get("/organizaciones/{organizacion_id}/resumen", dependencies=[LECTURA])
def resumen_de_organizacion(
    organizacion_id: int = Path(ge=1),
    familia_id: Optional[int] = Query(default=None, ge=1),
    db: Session = Depends(obtener_db),
) -> dict[str, Any]:
    """Promedio simple de las normas evaluadas, con la evaluación más reciente de cada una (ADR 0002 §4)."""
    organizacion = obtener_organizacion_o_404(db, organizacion_id)
    if familia_id is not None and repo.obtener_familia(db, familia_id) is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "La familia no existe.")
    return servicio.resumen_organizacion(db, organizacion, familia_id)
