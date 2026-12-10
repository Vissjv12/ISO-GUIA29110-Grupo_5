"""Modelos de datos según el diccionario del E07b (docs/diseno/modelo-er.md).

La familia es la raíz del modelo: ningún modelo depende de una familia concreta (guía 4.1). El contenido de cada norma se
publica en versiones inmutables (NormaVersion) para que editar una norma no altere evaluaciones anteriores
(RF-14). El porcentaje y el estado no se guardan: se calculan con el motor de cumplimiento (ADR 0002).
"""
from __future__ import annotations

from datetime import date, datetime, timezone
from typing import Any, Optional

from sqlalchemy import JSON, Date, DateTime, ForeignKey, Integer, String, Text, UniqueConstraint
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db import Base

ROLES = ("admin", "evaluador", "consultor")
VALORES_RESPUESTA = ("C", "P", "NC", "NA")


def ahora_utc() -> datetime:
    return datetime.now(timezone.utc)


# ---------------------------------------------------------------- contenido


class Familia(Base):
    __tablename__ = "familia"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    nombre: Mapped[str] = mapped_column(String(200), unique=True)
    descripcion: Mapped[str] = mapped_column(Text, default="")

    grupos: Mapped[list["GrupoDocumento"]] = relationship(back_populates="familia")
    normas: Mapped[list["Norma"]] = relationship(back_populates="familia")


class CargaSemilla(Base):
    """Huella de archivos ya importados: reiniciar no revierte ediciones/borrados de M7."""
    __tablename__ = "carga_semilla"
    archivo: Mapped[str] = mapped_column(String(300), primary_key=True)
    huella: Mapped[str] = mapped_column(String(64))


class GrupoDocumento(Base):
    __tablename__ = "grupo_documento"
    __table_args__ = (UniqueConstraint("familia_id", "nombre"),)

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    familia_id: Mapped[int] = mapped_column(ForeignKey("familia.id", ondelete="RESTRICT"))
    nombre: Mapped[str] = mapped_column(String(200))
    orden: Mapped[int] = mapped_column(Integer, default=1)

    familia: Mapped[Familia] = relationship(back_populates="grupos")


class Norma(Base):
    __tablename__ = "norma"
    __table_args__ = (UniqueConstraint("familia_id", "codigo"),)

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    familia_id: Mapped[int] = mapped_column(ForeignKey("familia.id", ondelete="RESTRICT"))
    grupo_id: Mapped[int] = mapped_column(ForeignKey("grupo_documento.id", ondelete="RESTRICT"))
    codigo: Mapped[str] = mapped_column(String(100))

    familia: Mapped[Familia] = relationship(back_populates="normas")
    grupo: Mapped[GrupoDocumento] = relationship()
    versiones: Mapped[list["NormaVersion"]] = relationship(
        back_populates="norma", order_by="NormaVersion.numero"
    )

    @property
    def version_vigente(self) -> "NormaVersion":
        return self.versiones[-1]


class NormaVersion(Base):
    __tablename__ = "norma_version"
    __table_args__ = (UniqueConstraint("norma_id", "numero"),)

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    norma_id: Mapped[int] = mapped_column(ForeignKey("norma.id", ondelete="RESTRICT"))
    numero: Mapped[int] = mapped_column(Integer)
    creada_en: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=ahora_utc)
    ficha_json: Mapped[dict[str, Any]] = mapped_column(JSON)

    norma: Mapped[Norma] = relationship(back_populates="versiones")
    apartados: Mapped[list["Apartado"]] = relationship(back_populates="version", order_by="Apartado.orden")


class Apartado(Base):
    __tablename__ = "apartado"
    __table_args__ = (UniqueConstraint("norma_version_id", "codigo"),)

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    norma_version_id: Mapped[int] = mapped_column(ForeignKey("norma_version.id", ondelete="RESTRICT"))
    codigo: Mapped[str] = mapped_column(String(100))
    nombre: Mapped[str] = mapped_column(String(300))
    orden: Mapped[int] = mapped_column(Integer)

    version: Mapped[NormaVersion] = relationship(back_populates="apartados")
    items: Mapped[list["Item"]] = relationship(back_populates="apartado", order_by="Item.id")


class Item(Base):
    __tablename__ = "item"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    apartado_id: Mapped[int] = mapped_column(ForeignKey("apartado.id", ondelete="RESTRICT"))
    codigo: Mapped[str] = mapped_column(String(100))
    enunciado: Mapped[str] = mapped_column(Text)
    producto_esperado: Mapped[str] = mapped_column(Text)
    rol_responsable: Mapped[str] = mapped_column(String(200))

    apartado: Mapped[Apartado] = relationship(back_populates="items")


# ---------------------------------------------------------------- usuarios


class Usuario(Base):
    __tablename__ = "usuario"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    nombre: Mapped[str] = mapped_column(String(200))
    correo: Mapped[str] = mapped_column(String(254), unique=True)
    password_hash: Mapped[str] = mapped_column(String(200))
    rol: Mapped[str] = mapped_column(String(20))
    habilitado: Mapped[bool] = mapped_column(default=True)


# ---------------------------------------------------------------- evaluaciones


class Organizacion(Base):
    __tablename__ = "organizacion"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    nombre: Mapped[str] = mapped_column(String(300))
    numero_personas: Mapped[int] = mapped_column(Integer)
    perfil_objetivo: Mapped[str] = mapped_column(String(100))


class Evaluacion(Base):
    __tablename__ = "evaluacion"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    organizacion_id: Mapped[int] = mapped_column(ForeignKey("organizacion.id", ondelete="RESTRICT"))
    norma_version_id: Mapped[int] = mapped_column(ForeignKey("norma_version.id", ondelete="RESTRICT"))
    evaluador_id: Mapped[int] = mapped_column(ForeignKey("usuario.id", ondelete="RESTRICT"))
    fecha: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=ahora_utc)

    organizacion: Mapped[Organizacion] = relationship()
    version: Mapped[NormaVersion] = relationship()
    evaluador: Mapped[Usuario] = relationship()
    respuestas: Mapped[list["Respuesta"]] = relationship(back_populates="evaluacion")


class Respuesta(Base):
    __tablename__ = "respuesta"
    __table_args__ = (UniqueConstraint("evaluacion_id", "item_id"),)

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    evaluacion_id: Mapped[int] = mapped_column(ForeignKey("evaluacion.id", ondelete="RESTRICT"))
    item_id: Mapped[int] = mapped_column(ForeignKey("item.id", ondelete="RESTRICT"))
    valor: Mapped[Optional[str]] = mapped_column(String(2), nullable=True)
    observacion: Mapped[str] = mapped_column(Text, default="")
    responsable: Mapped[str] = mapped_column(String(200), default="")
    fecha: Mapped[Optional[date]] = mapped_column(Date, nullable=True)
    accion_mejora: Mapped[str] = mapped_column(Text, default="")

    evaluacion: Mapped[Evaluacion] = relationship(back_populates="respuestas")
    item: Mapped[Item] = relationship()
    evidencias: Mapped[list["Evidencia"]] = relationship(back_populates="respuesta")


class Evidencia(Base):
    __tablename__ = "evidencia"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    respuesta_id: Mapped[int] = mapped_column(ForeignKey("respuesta.id", ondelete="RESTRICT"))
    tipo: Mapped[str] = mapped_column(String(20))  # «archivo» o «enlace»
    ruta: Mapped[str] = mapped_column(Text)
    descripcion: Mapped[str] = mapped_column(Text, default="")

    respuesta: Mapped[Respuesta] = relationship(back_populates="evidencias")
