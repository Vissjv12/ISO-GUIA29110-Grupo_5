"""Generación de reportes PDF a partir del resumen de una evaluación."""

from __future__ import annotations

import math
import re
from datetime import date
from html import escape
from io import BytesIO
from typing import Any, Mapping

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import cm
from reportlab.platypus import Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle


def _texto(valor: Any, predeterminado: str = "—") -> str:
    """Convierte valores del resumen a texto seguro para Paragraph."""
    if valor is None or valor == "":
        return predeterminado
    return escape(str(valor))


def _parrafo(valor: Any, estilo: ParagraphStyle, predeterminado: str = "—") -> Paragraph:
    return Paragraph(_texto(valor, predeterminado), estilo)


def formatear_porcentaje(valor: float | None) -> str:
    """Presenta el porcentaje con un decimal, truncado y con coma decimal.

    Se trunca (no se redondea) para que el valor mostrado nunca alcance un umbral de la Tabla 4
    que el valor real no alcanzó: 39,96 se muestra 39,9 % («En inicio») y 99,96 se muestra 99,9 %
    («Casi conforme»), nunca 40,0 % ni 100,0 %. Sin porcentaje (todos los ítems No aplica) se muestra
    «—», y el estado «No aplica» va en su propia fila (decisión del CL, ADR 0002 §6). El estado no se deduce aquí: lo entrega M5 calculado con el valor sin redondear.
    """
    if valor is None:
        return "—"
    truncado = math.floor(float(valor) * 10 + 1e-9) / 10
    return f"{truncado:.1f}".replace(".", ",") + " %"


def nombre_archivo_reporte(
    resumen: Mapping[str, Any],
    fecha_reporte: date | None = None,
) -> str:
    """Construye el nombre de descarga del PDF según el ADR 0003.

    Formato: ``reporte-<codigo-norma>-<AAAA-MM-DD>.pdf``, sanitizado para la
    cabecera HTTP ``Content-Disposition``.
    """
    norma = resumen.get("norma") or {}
    codigo_crudo = str(norma.get("codigo") or "sin-norma").strip()
    codigo_seguro = re.sub(r"[^A-Za-z0-9._-]+", "-", codigo_crudo).strip("-.") or "sin-norma"
    fecha = (fecha_reporte or date.today()).isoformat()
    return f"reporte-{codigo_seguro}-{fecha}.pdf"


def _tabla_resumen(
    resumen: Mapping[str, Any],
    estilo: ParagraphStyle,
    fecha_reporte: date,
) -> Table:
    evaluacion = resumen.get("evaluacion") or {}
    organizacion = resumen.get("organizacion") or {}
    norma = resumen.get("norma") or {}
    estado = resumen.get("estado") or "No iniciado"
    filas = [
        [_parrafo("Organización", estilo), _parrafo(organizacion.get("nombre"), estilo)],
        [_parrafo("Norma", estilo), _parrafo(f"{norma.get('codigo') or '—'} — {norma.get('titulo_resumido') or '—'}", estilo)],
        [_parrafo("Fecha de evaluación", estilo), _parrafo(evaluacion.get("fecha"), estilo)],
        [_parrafo("Fecha de reporte", estilo), _parrafo(fecha_reporte.isoformat(), estilo)],
        [_parrafo("Responsable", estilo), _parrafo(evaluacion.get("evaluador"), estilo)],
        [_parrafo("Cumplimiento", estilo), _parrafo(formatear_porcentaje(resumen.get("porcentaje")), estilo)],
        [_parrafo("Estado", estilo), _parrafo(estado, estilo)],
    ]
    tabla = Table(filas, colWidths=[4.2 * cm, 12.3 * cm])
    tabla.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (0, -1), colors.HexColor("#e8eef7")),
        ("GRID", (0, 0), (-1, -1), 0.4, colors.HexColor("#6b7280")),
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("LEFTPADDING", (0, 0), (-1, -1), 6),
        ("RIGHTPADDING", (0, 0), (-1, -1), 6),
        ("TOPPADDING", (0, 0), (-1, -1), 5),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 5),
    ]))
    return tabla


def generar_reporte_pdf(
    resumen: Mapping[str, Any],
    fecha_reporte: date | None = None,
) -> bytes:
    """Genera un PDF descargable usando el resumen calculado por M5.

    La función solo presenta los valores recibidos; el cálculo de cumplimiento
    y el estado pertenecen al servicio de evaluaciones.
    """
    fecha_actual = fecha_reporte or date.today()
    salida = BytesIO()
    documento = SimpleDocTemplate(
        salida,
        pagesize=letter,
        rightMargin=1.5 * cm,
        leftMargin=1.5 * cm,
        topMargin=1.5 * cm,
        bottomMargin=1.5 * cm,
        title="Reporte de evaluación",
        author="Sistema ISO-Guía 29110",
    )
    estilos = getSampleStyleSheet()
    cuerpo = ParagraphStyle("CuerpoReporte", parent=estilos["BodyText"], fontSize=8, leading=10)
    encabezado = ParagraphStyle("Encabezado", parent=estilos["Heading1"], alignment=TA_CENTER, fontSize=16, leading=20)
    subtitulo = ParagraphStyle("Subtitulo", parent=estilos["Heading2"], fontSize=11, leading=14, spaceBefore=10, spaceAfter=5)
    elementos: list[Any] = [
        Paragraph("Reporte de evaluación", encabezado),
        Spacer(1, 0.3 * cm),
        _tabla_resumen(resumen, cuerpo, fecha_actual),
        Paragraph("Ítems evaluados", subtitulo),
    ]

    filas_items = [[_parrafo(campo, cuerpo) for campo in ("Apartado", "Código", "Ítem", "Respuesta", "Responsable", "Fecha")]]
    for apartado in resumen.get("apartados") or []:
        for item in apartado.get("items") or []:
            filas_items.append([
                _parrafo(f"{apartado.get('codigo') or '—'} — {apartado.get('nombre') or '—'}", cuerpo),
                _parrafo(item.get("codigo"), cuerpo),
                _parrafo(item.get("enunciado"), cuerpo),
                _parrafo(item.get("valor"), cuerpo),
                _parrafo(item.get("responsable"), cuerpo),
                _parrafo(item.get("fecha"), cuerpo),
            ])
    estilo_items = [
        ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#1f4e78")),
        ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
        ("GRID", (0, 0), (-1, -1), 0.35, colors.HexColor("#9ca3af")),
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("FONTSIZE", (0, 0), (-1, -1), 7),
        ("LEFTPADDING", (0, 0), (-1, -1), 4),
        ("RIGHTPADDING", (0, 0), (-1, -1), 4),
        ("TOPPADDING", (0, 0), (-1, -1), 4),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
    ]
    if len(filas_items) == 1:
        filas_items.append([_parrafo("Sin ítems evaluados.", cuerpo), "", "", "", "", ""])
        estilo_items.append(("SPAN", (0, 1), (-1, 1)))
    tabla_items = Table(filas_items, repeatRows=1, colWidths=[3.1 * cm, 2.1 * cm, 5.0 * cm, 1.7 * cm, 2.3 * cm, 2.1 * cm])
    tabla_items.setStyle(TableStyle(estilo_items))
    elementos.append(tabla_items)

    elementos.append(Paragraph("Brechas y acciones de mejora", subtitulo))
    filas_brechas = [[_parrafo(campo, cuerpo) for campo in ("Ítem", "Respuesta", "Acción de mejora")]]
    for brecha in resumen.get("brechas") or []:
        filas_brechas.append([
            _parrafo(brecha.get("item"), cuerpo),
            _parrafo(brecha.get("valor"), cuerpo),
            _parrafo(brecha.get("accion_mejora"), cuerpo),
        ])
    estilo_brechas = [
        ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#1f4e78")),
        ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
        ("GRID", (0, 0), (-1, -1), 0.35, colors.HexColor("#9ca3af")),
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("FONTSIZE", (0, 0), (-1, -1), 7),
        ("LEFTPADDING", (0, 0), (-1, -1), 4),
        ("RIGHTPADDING", (0, 0), (-1, -1), 4),
        ("TOPPADDING", (0, 0), (-1, -1), 4),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
    ]
    if len(filas_brechas) == 1:
        filas_brechas.append([_parrafo("No se registran brechas pendientes.", cuerpo), "", ""])
        estilo_brechas.append(("SPAN", (0, 1), (-1, 1)))
    tabla_brechas = Table(filas_brechas, repeatRows=1, colWidths=[4 * cm, 2.5 * cm, 9.8 * cm])
    tabla_brechas.setStyle(TableStyle(estilo_brechas))
    elementos.append(tabla_brechas)
    documento.build(elementos)
    return salida.getvalue()
