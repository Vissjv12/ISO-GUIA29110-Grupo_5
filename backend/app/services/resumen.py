"""Resumen de una evaluación (ResumenEvaluacion del contrato), compartido por M5 y M6.

Sigue E07a §3: recupera todos los ítems de la versión evaluada, completa las respuestas que falten con
``None`` y aplica el motor de cumplimiento de Andrés (ADR 0002). M5 lo muestra en el tablero y M6 lo imprime en
el PDF, así que los dos presentan siempre las mismas cifras.
"""
from __future__ import annotations

from typing import Any, Optional

from sqlalchemy import func, select
from sqlalchemy.orm import Session, selectinload

from app.models import Apartado, Evaluacion, Evidencia, NormaVersion, Respuesta
from app.repositories.contenido import indice_de
from app.services.cumplimiento import calcular_cumplimiento

ORDEN_BRECHAS = {"NC": 0, "P": 1}


def construir_resumen(db: Session, evaluacion_id: int) -> Optional[dict[str, Any]]:
    """Devuelve el resumen listo para serializar a JSON, o None si la evaluación no existe."""
    evaluacion = db.scalar(
        select(Evaluacion)
        .where(Evaluacion.id == evaluacion_id)
        .options(
            selectinload(Evaluacion.organizacion),
            selectinload(Evaluacion.evaluador),
            selectinload(Evaluacion.version)
            .selectinload(NormaVersion.apartados)
            .selectinload(Apartado.items),
        )
    )
    if evaluacion is None:
        return None

    respuestas = {
        respuesta.item_id: respuesta
        for respuesta in db.scalars(select(Respuesta).where(Respuesta.evaluacion_id == evaluacion.id))
    }
    evidencias = dict(
        db.execute(
            select(Evidencia.respuesta_id, func.count(Evidencia.id))
            .join(Respuesta, Respuesta.id == Evidencia.respuesta_id)
            .where(Respuesta.evaluacion_id == evaluacion.id)
            .group_by(Evidencia.respuesta_id)
        ).all()
    )

    todos_los_valores: list[Optional[str]] = []
    apartados = []
    brechas = []
    for apartado in evaluacion.version.apartados:
        items = []
        valores_apartado: list[Optional[str]] = []
        for item in apartado.items:
            respuesta = respuestas.get(item.id)
            valor = respuesta.valor if respuesta else None
            valores_apartado.append(valor)
            items.append(
                {
                    "id": item.id,
                    "codigo": item.codigo,
                    "enunciado": item.enunciado,
                    "valor": valor,
                    "observacion": respuesta.observacion if respuesta else "",
                    "responsable": respuesta.responsable if respuesta else "",
                    "fecha": respuesta.fecha.isoformat() if respuesta and respuesta.fecha else None,
                    "respuesta_id": respuesta.id if respuesta else None,
                    "evidencias": evidencias.get(respuesta.id, 0) if respuesta else 0,
                    "accion_mejora": respuesta.accion_mejora if respuesta else "",
                }
            )
            if valor in ORDEN_BRECHAS:
                brechas.append(
                    {"item": item.codigo, "valor": valor, "accion_mejora": respuesta.accion_mejora if respuesta else ""}
                )
        todos_los_valores.extend(valores_apartado)
        apartados.append(
            {
                "codigo": apartado.codigo,
                "nombre": apartado.nombre,
                "porcentaje": calcular_cumplimiento(valores_apartado).porcentaje,
                "items": items,
            }
        )

    resultado = calcular_cumplimiento(todos_los_valores)
    brechas.sort(key=lambda brecha: ORDEN_BRECHAS[brecha["valor"]])
    organizacion = evaluacion.organizacion
    return {
        "evaluacion": {
            "id": evaluacion.id,
            "fecha": evaluacion.fecha.date().isoformat(),
            "evaluador": evaluacion.evaluador.nombre,
        },
        "organizacion": {
            "id": organizacion.id,
            "nombre": organizacion.nombre,
            "numero_personas": organizacion.numero_personas,
            "perfil_objetivo": organizacion.perfil_objetivo,
        },
        "norma": indice_de(evaluacion.version.norma_id, evaluacion.version.ficha_json),
        "porcentaje": resultado.porcentaje,
        "estado": resultado.estado,
        "conteos": {
            "c": resultado.c,
            "p": resultado.p,
            "nc": resultado.nc,
            "na": resultado.na,
            "sin_responder": resultado.sin_responder,
        },
        "apartados": apartados,
        "brechas": brechas,
    }
