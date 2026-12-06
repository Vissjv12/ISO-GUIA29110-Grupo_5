"""Reporte PDF de una evaluación (M6, RF-13). Lo puede descargar cualquier usuario con sesión."""
from __future__ import annotations

from fastapi import APIRouter, Depends, HTTPException, Path, status
from fastapi.responses import Response
from sqlalchemy.orm import Session

from app.auth.seguridad import requerir_rol
from app.dependencias import obtener_db
from app.services.reportes import generar_reporte_pdf, nombre_archivo_reporte
from app.services.resumen import construir_resumen

router = APIRouter(tags=["reportes"])


@router.get(
    "/evaluaciones/{evaluacion_id}/reporte",
    response_class=Response,
    responses={200: {"content": {"application/pdf": {}}}},
    dependencies=[Depends(requerir_rol("admin", "evaluador", "consultor"))],
)
def descargar_reporte(evaluacion_id: int = Path(ge=1), db: Session = Depends(obtener_db)) -> Response:
    """Genera el PDF en memoria a partir del mismo resumen que muestra M5, sin recalcular."""
    resumen = construir_resumen(db, evaluacion_id)
    if resumen is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "La evaluación no existe.")
    nombre = nombre_archivo_reporte(resumen)
    return Response(
        content=generar_reporte_pdf(resumen),
        media_type="application/pdf",
        headers={"Content-Disposition": f'attachment; filename="{nombre}"'},
    )
