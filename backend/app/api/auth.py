"""Inicio de sesión (RNF-03)."""
from __future__ import annotations

from typing import Any

from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel, ConfigDict, Field
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.auth.seguridad import crear_token, normalizar_correo, usuario_actual, verificar_password
from app.config import Configuracion
from app.dependencias import obtener_configuracion, obtener_db
from app.models import Usuario

router = APIRouter(prefix="/auth", tags=["auth"])


class Login(BaseModel):
    model_config = ConfigDict(extra="forbid")
    correo: str = Field(min_length=3, pattern=r"^[^@\s]+@[^@\s]+$")
    password: str = Field(min_length=1)


def usuario_publico(usuario: Usuario) -> dict[str, Any]:
    """Datos del usuario que se pueden enviar al cliente (nunca el hash)."""
    return {"id": usuario.id, "nombre": usuario.nombre, "correo": usuario.correo, "rol": usuario.rol}


@router.post("/login")
def iniciar_sesion(
    datos: Login,
    db: Session = Depends(obtener_db),
    config: Configuracion = Depends(obtener_configuracion),
) -> dict[str, Any]:
    usuario = db.scalar(select(Usuario).where(Usuario.correo == normalizar_correo(datos.correo)))
    if usuario is None or not usuario.habilitado or not verificar_password(datos.password, usuario.password_hash):
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Correo o contraseña incorrectos.")
    return {"access_token": crear_token(usuario, config), "token_type": "bearer", "usuario": usuario_publico(usuario)}


@router.get("/yo")
def sesion_actual(usuario: Usuario = Depends(usuario_actual)) -> dict[str, Any]:
    """Usuario de la sesión actual (lo usa el frontend al recargar la página)."""
    return usuario_publico(usuario)
