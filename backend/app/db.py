"""Conexión a la base de datos con SQLAlchemy (capa de datos, E07a §1)."""
from __future__ import annotations

from collections.abc import Iterator
from pathlib import Path

from sqlalchemy import create_engine, event
from sqlalchemy.engine import Engine
from sqlalchemy.orm import DeclarativeBase, Session, sessionmaker


class Base(DeclarativeBase):
    """Base de todos los modelos."""


def crear_motor(database_url: str) -> Engine:
    """Crea el motor. En SQLite activa las claves foráneas en cada conexión (E07b §2)."""
    argumentos = {}
    if database_url.startswith("sqlite"):
        argumentos["connect_args"] = {"check_same_thread": False}
        ruta = database_url.removeprefix("sqlite:///")
        if ruta and ruta != ":memory:" and not ruta.startswith("file:"):
            Path(ruta).parent.mkdir(parents=True, exist_ok=True)
    motor = create_engine(database_url, **argumentos)
    if database_url.startswith("sqlite"):

        @event.listens_for(motor, "connect")
        def _activar_claves_foraneas(conexion, _registro):  # pragma: no cover - lo ejecuta SQLAlchemy
            cursor = conexion.cursor()
            cursor.execute("PRAGMA foreign_keys=ON")
            cursor.close()

    return motor


def crear_fabrica_sesiones(motor: Engine) -> sessionmaker[Session]:
    return sessionmaker(bind=motor, autoflush=False, expire_on_commit=False)


def sesiones(fabrica: sessionmaker[Session]) -> Iterator[Session]:
    sesion = fabrica()
    try:
        yield sesion
    finally:
        sesion.close()
