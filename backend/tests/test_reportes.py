import copy
import json
from io import BytesIO
from pathlib import Path

from pypdf import PdfReader

from app.services.reportes import generar_reporte_pdf


DATOS = Path(__file__).parent / "datos" / "evaluacion_ejemplo.json"


def cargar_evaluacion() -> dict:
    return json.loads(DATOS.read_text(encoding="utf-8"))


def texto_pdf(contenido: bytes) -> str:
    lector = PdfReader(BytesIO(contenido))
    return "\n".join(pagina.extract_text() or "" for pagina in lector.pages)


def test_cp_m6_01_genera_reporte_con_resumen_items_y_brechas():
    contenido = generar_reporte_pdf(cargar_evaluacion())
    texto = texto_pdf(contenido)

    assert contenido.startswith(b"%PDF-")
    assert "Organización de ejemplo" in texto
    assert "29110-5-4" in texto
    assert "75.0 %" in texto
    assert "En progreso" in texto
    assert "TE.PM.1.1" in texto
    assert "TE.PM.2.3" in texto
    assert "Registrar y revisar los riesgos" in texto


def test_cp_m6_02_reporte_sin_respuestas_muestra_cero_y_no_iniciado():
    resumen = copy.deepcopy(cargar_evaluacion())
    resumen["porcentaje"] = 0.0
    resumen["estado"] = "No iniciado"
    resumen["brechas"] = []
    for apartado in resumen["apartados"]:
        apartado["porcentaje"] = 0.0
        apartado["items"] = []

    texto = texto_pdf(generar_reporte_pdf(resumen))

    assert "0.0 %" in texto
    assert "No iniciado" in texto
