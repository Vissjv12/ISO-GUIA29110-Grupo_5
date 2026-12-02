"""Cálculo del porcentaje de cumplimiento y del estado de aplicación (RF-09, RF-10).

Las reglas están en ``docs/adr/0002-reglas-calculo.md`` y los casos de prueba en ``docs/pruebas/casos.md``
(CP-CALC-01 a CP-CALC-21). Este módulo no conoce la base de datos ni FastAPI: recibe los valores de los ítems
y devuelve el resultado, para poder probarlo con Pytest sin levantar nada.

Estado: solo está la firma. Las pruebas de ``backend/tests/test_cumplimiento.py`` se escribieron primero y
fallan hasta que se implemente el cálculo (tarea T-A01).
"""

from __future__ import annotations

from dataclasses import dataclass
from typing import Optional, Sequence

# Estados de aplicación (Tabla 4 de la guía y ADR 0002, sección 2).
NO_INICIADO = "No iniciado"
EN_INICIO = "En inicio"
EN_PROGRESO = "En progreso"
CASI_CONFORME = "Casi conforme"
CONFORME = "Conforme"
NO_APLICA = "No aplica"

# Valores que puede tener un ítem respondido. ``None`` significa «sin responder».
VALORES_VALIDOS = ("C", "P", "NC", "NA")


@dataclass(frozen=True)
class ResultadoCumplimiento:
    """Resultado del cálculo para una lista de ítems o para una organización.

    ``porcentaje`` ya viene truncado a un decimal (ADR 0002, sección 5) y es ``None`` cuando el estado es
    «No aplica» (sección 6). Quien lo muestre no debe recalcularlo ni volver a redondearlo.
    """

    porcentaje: Optional[float]
    estado: str
    c: int = 0
    p: int = 0
    nc: int = 0
    na: int = 0
    sin_responder: int = 0


def calcular_cumplimiento(valores: Sequence[Optional[str]]) -> ResultadoCumplimiento:
    """Calcula el cumplimiento de una lista de ítems (una norma o un apartado).

    ``valores`` trae un elemento por ítem: ``"C"``, ``"P"``, ``"NC"``, ``"NA"`` o ``None`` si no se respondió.
    Su longitud es T. Lanza ``ValueError`` si algún valor es distinto de los anteriores.
    """
    raise NotImplementedError("Pendiente de implementar: tarea T-A01, reglas en el ADR 0002")


def calcular_cumplimiento_organizacion(
    listas_por_norma: Sequence[Sequence[Optional[str]]],
) -> ResultadoCumplimiento:
    """Calcula el cumplimiento de una organización a partir de sus normas evaluadas.

    Recibe una lista de valores por cada norma evaluada. Promedia los porcentajes exactos de las normas
    (ADR 0002, sección 4): una norma «No aplica» se excluye y una «No iniciado» cuenta como 0.
    """
    raise NotImplementedError("Pendiente de implementar: tarea T-A01, reglas en el ADR 0002")
