# ADR 0003 · Librerías de exportación de M6 (PDF y hoja de cálculo)

- **Estado:** aceptado (implementado en M6 e integrado en PR #9, #37 y #42) · **Autor:** Jordy · **Actualizado:** 2026-12-09
- **Alcance ya fijado:** el E02 v0.2 (§5.4) y el E01 v0.2 (§3) planifican M6 **solo en PDF**. La hoja de cálculo
  queda fuera del plan y solo entra con una solicitud de cambio si sobra tiempo después de H3.

## Contexto
RF-13 (prioridad media) y M6 en la Tabla 1 piden exportar el estado de cada norma **a PDF o a hoja de cálculo**,
con fecha y responsable. La Tabla 9 (entregable 6) acepta el reporte de la organización de ejemplo en cualquiera de
los dos formatos. Para cumplir la guía basta con un formato. El backend es FastAPI (ADR 0001). Las librerías que se elijan deben cumplir tres condiciones: instalarse en otro equipo sin pasos
especiales (RNF-06), poder probarse con Pytest y armar tablas de ítems y brechas. Lo ideal es que también admitan un
gráfico simple.

## Opciones para PDF

| Librería | Enfoque | Licencia | Dependencias nativas | A favor | En contra |
| --- | --- | --- | --- | --- | --- |
| ReportLab | API de Python (Platypus: párrafos, tablas) | BSD | No | Madura, buenas tablas, gráficos básicos | API extensa |
| fpdf2 | API de Python sencilla | LGPL-3.0 | No | Liviana, fácil de aprender, tiene tablas | Menos opciones de maquetación |
| WeasyPrint | HTML + CSS a PDF | BSD | Sí (Pango/GTK) | Maquetación con CSS, plantillas HTML | En Windows se instala con dificultad: afecta RNF-06 y R10 |
| xhtml2pdf | HTML a PDF (sobre ReportLab) | Apache 2.0 | No | Reutiliza HTML | Soporte de CSS limitado |

## Opciones para hoja de cálculo

| Librería | Lectura | Escritura | Licencia | A favor | En contra |
| --- | --- | --- | --- | --- | --- |
| openpyxl | Sí | Sí | MIT | Lee y escribe; las pruebas pueden abrir el archivo generado | Más lenta con archivos grandes (no es el caso) |
| XlsxWriter | No | Sí | BSD | Formato y gráficos muy completos | Solo escribe; las pruebas necesitan otra librería para leer |
| pandas (`to_excel`) | Sí | Sí | BSD | Cómoda si ya se usa pandas | Dependencia pesada solo para exportar |

## Propuesta
**ReportLab** para el PDF: es Python puro (evita R10 y protege RNF-06) y arma tablas de ítems y brechas. Si más
adelante se aprueba la hoja de cálculo, se usaría **openpyxl**, porque las pruebas pueden leer el archivo generado.

**Contrato.** Se usa la ruta que ya figura en `docs/api/openapi.yaml`: `GET /evaluaciones/{id}/reporte`. Sin
parámetro devuelve el PDF (`application/pdf`, descarga con nombre `reporte-<codigo-norma>-<AAAA-MM-DD>.pdf`). El
parámetro `formato` se reserva para `xlsx`. Los errores siguen la convención propuesta por Ricardo
(`equipo/ricardo/coordinacion-arranque.md` §3): `{"detail": "mensaje"}`, 404 si la evaluación no existe, 401 sin
sesión. El archivo se genera en memoria, sin archivos temporales.

**Contenido mínimo del PDF (Tabla 1, M6; RF-13):** organización, norma (código y título resumido), fecha de la
evaluación y del reporte, evaluador o responsable, porcentaje y estado calculados por la función de Andrés
(ADR 0002), tabla de ítems por apartado con su respuesta, y lista de brechas (NC y P) con su acción de mejora
(RF-12).

**Datos de entrada.** M6 no recalcula nada: lee `GET /evaluaciones/{id}/resumen` (Andrés). Mientras no exista,
se programa contra una evaluación simulada con la misma forma.

Decisión: **Aceptada**. Se adoptó `reportlab` en `backend/requirements.txt`, implementada en `backend/app/services/reportes.py` y `backend/app/api/reportes.py` (PR #9 y #37), conectada al frontend en `frontend/src/modules/reportes/` (PR #42) y utilizada para generar el reporte definitivo E19 (`docs/entrega/reporte-softandes-29110-5-1-2.pdf`). La exportación a hoja de cálculo quedó diferida formalmente al resolverse `SC-01` (2026-12-07).

## Consecuencias
Las dependencias que se elijan se agregan a `backend/requirements` y se documentan en el README y en el manual
técnico (regla de oro). Los casos de prueba de M6 (CP-M6-01 a CP-M6-03) ya están en `docs/pruebas/casos.md` y en la
trazabilidad.
