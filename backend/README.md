# Backend (FastAPI) — capas de lógica de negocio y datos

| Carpeta | Dueño |
| --- | --- |
| app/models, app/repositories, app/auth, app/admin | Ricardo |
| app/services/contenido.py | Julio |
| app/services/cumplimiento.py, app/api/evaluaciones.py | Andrés |
| app/services/reportes.py | Jordy |

## M6: reportes PDF

La función `app.services.reportes.generar_reporte_pdf` recibe el resumen ya
calculado por M5 y devuelve los bytes de un PDF; `nombre_archivo_reporte`
genera el nombre de descarga estándar (`reporte-<codigo-norma>-<AAAA-MM-DD>.pdf`)
según el ADR 0003. El servicio no recalcula el porcentaje ni el estado de la
evaluación; esto permite probarlo antes de montar FastAPI.

Para instalar las dependencias y ejecutar las pruebas desde esta carpeta:

```powershell
python -m pip install -r requirements.txt
python -m pytest
```

La ruta `GET /evaluaciones/{id}/reporte` se conectará cuando el esqueleto del
backend llegue a `develop`.

El esqueleto de código se genera al conectar el repositorio.
