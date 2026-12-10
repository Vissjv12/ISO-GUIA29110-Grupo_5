"""Biblioteca pública: familias, índice y ficha de normas (M1, M2, M3; RF-01 a RF-04, RF-16)."""
from __future__ import annotations

from typing import Any

from fastapi import APIRouter, Depends, HTTPException, Path, status
from sqlalchemy.orm import Session

from app.dependencias import obtener_db
from app.repositories import contenido as repo

router = APIRouter(tags=["biblioteca"])


@router.get("/familias")
def listar_familias(db: Session = Depends(obtener_db)) -> list[dict[str, Any]]:
    """Pública; lista vacía si no hay familias."""
    return [
        {"id": familia.id, "nombre": familia.nombre, "descripcion": familia.descripcion or ""}
        for familia in repo.listar_familias(db)
    ]


@router.get("/familias/{familia_id}/normas")
def listar_normas(familia_id: int = Path(ge=1), db: Session = Depends(obtener_db)) -> list[dict[str, Any]]:
    """Índice de la familia: 404 si la familia no existe; lista vacía si no tiene normas."""
    if repo.obtener_familia(db, familia_id) is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "La familia no existe.")
    return [repo.indice_de(norma.id, norma.version_vigente.ficha_json) for norma in repo.listar_normas(db, familia_id)]


@router.get("/familias/{familia_id}/normas/{codigo}")
def obtener_ficha(codigo: str, familia_id: int = Path(ge=1), db: Session = Depends(obtener_db)) -> dict[str, Any]:
    """Ficha completa (esquema v1.0) de la versión vigente. 404 si la familia o el código no existen."""
    if repo.obtener_familia(db, familia_id) is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "La familia no existe.")
    norma = repo.obtener_norma(db, familia_id, codigo)
    if norma is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "La norma no existe en esta familia.")
    return norma.version_vigente.ficha_json
