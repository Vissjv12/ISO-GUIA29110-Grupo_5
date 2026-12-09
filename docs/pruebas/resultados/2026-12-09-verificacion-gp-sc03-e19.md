# Verificación independiente GP · SC-03, CP-EVAL-14 y reporte definitivo E19

- **Fecha:** 2026-12-09
- **Verificador:** Jordy Viscaino (GP / responsable de M6)
- **Base verificada:** `develop` en commit `8cb3ea0` (tras fusión de PR #53 a #59), Windows 11, Python 3.12 (`FastAPI TestClient`, SQLite aislado con las 14 fichas cargadas desde `contenido/normas/`) y Node 22 (`node --test`).

## 1. Verificación independiente de SC-03 (PR #58 · `8cb3ea0`)

Se contrastó la implementación integrada por Julio en el [PR #58](https://github.com/Vissjv12/ISO-GUIA29110-Grupo_5/pull/58) contra el alcance aprobado por el cliente simulado en [SC-03-decision-cl.md](../../gestion/cambios/SC-03-decision-cl.md):

| Punto verificado | Comprobación ejecutada | Resultado |
| --- | --- | --- |
| **RNF-01 / CP-M4-01 (flujo directo)** | Inspección de `Ficha.jsx`, `main.jsx`, `Evaluaciones.jsx` y `ListaVerificacion.jsx` + prueba de contrato HTTP (`GET /organizaciones`, `GET /evaluaciones?organizacion_id=1&norma_id=…`, `GET /evaluaciones/{id}/resumen` y `PUT /evaluaciones/{id}/respuestas/{item_id}`) | **Conforme.** Con organización y evaluación unívocas, **Evaluar esta norma** abre directamente `<ListaVerificacion />` con foco en el título y permite guardar la respuesta en el siguiente clic (2 clics desde la ficha). |
| **Casos ambiguos y reintento** | Revisión de `Ficha.jsx` líneas 51–99 | **Conforme.** Con 0 o múltiples organizaciones sin foco activo, o sin evaluación previa para la norma, no elige registros arbitrarios: redirige con `preseleccion` (`familiaId`, `normaId`, `aviso`). Ante fallo HTTP muestra `role="alert"` y **Reintentar consulta**. |
| **Permisos por rol (RF-15)** | Condición `puedeEscribir(sesion?.usuario?.rol)` en `Ficha.jsx` + petición real como `consultor` a `PUT /evaluaciones/{id}/respuestas/{item_id}` y `GET /admin/usuarios` | **Conforme.** El rol `consultor` no ve **Evaluar esta norma** ni **Administración**, y el backend rechaza escritura y administración con `HTTP 403`. |
| **Coherencia visual y etiquetas de E17** | Inspección de `Admin.jsx`, `styles.css`, `04-ficha.qmd` y capturas `04-07-evaluar-esta-norma.png` y `2026-12-08-sc03-administracion.png` | **Conforme.** Se conservan intactos todos los nombres de botones y confirmaciones documentados en E17 cap. 8; capturas recortadas sin datos personales. |
| **Contraste WCAG AA (RNF-07)** | Cálculo de relación de luminancia relativa sobre colores de `frontend/src/styles.css` | **Conforme (≥ 4,5:1):** `.primario` (`#ffffff` / `#174d8b`) = **8,50:1**; `.peligro` (`#912920` / `#ffffff`) = **8,26:1**; botón estándar (`#172743` / `#ffffff`) = **14,93:1**; contorno `:focus-visible` (`#b54a09` / `#f2f5f8`) = **4,72:1**. |
| **Regresión automatizada** | `npm test` en `frontend/` | **40 de 40 pruebas en verde** (`488 ms`, 0 fallos). |

*Alcance de esta verificación:* cubre código integrado, estilos computados, suite unitaria de frontend, integración en Quarto y contrato FastAPI real; el recorrido interactivo en Chrome se complementa con la evidencia registrada en [2026-12-08-sc03-rnf01.md](2026-12-08-sc03-rnf01.md).

## 2. Verificación de CP-EVAL-14 (`29110-5-1-2`) y generación del reporte definitivo E19

Sobre una base SQLite limpia inicializada por `crear_app()`, se verificó la carga automática de las **14 de 14 normas** (`0` errores de esquema v1.0) y se registró la evaluación completa de la organización de ejemplo **SoftAndes S.A.S.** (`4` personas, perfil objetivo `Básico`) sobre **`29110-5-1-2` (*Guía del Perfil Básico*, edición 2025, 72 ítems)**:

- **Cobertura de la lista (`CP-EVAL-14`):** se cargaron y respondieron los **72 ítems** distribuidos en los 10 procesos (`GP.1` con 16, `GP.2` con 7, `GP.3` con 4, `GP.4` con 2, `IS.1` con 2, `IS.2` con 8, `IS.3` con 9, `IS.4` con 7, `IS.5` con 11 e `IS.6` con 6).
- **Evidencias (`RF-08`):** se adjuntaron y verificaron 9 evidencias de tipo enlace (`POST /respuestas/{id}/evidencias` → `201`) y 2 archivos adjuntos (`POST /respuestas/{id}/archivos` → `201`).
- **Conteos y cálculo (`RF-09`, `RF-10`, ADR 0002):**
  - `C = 59`, `P = 8`, `NC = 3`, `NA = 2` (`IS.5.7` e `IS.5.8`), `sin_responder = 0`.
  - Cumplimiento devuelto por `GET /evaluaciones/{id}/resumen`: `[(59 + 0,5 × 8) / (72 − 2)] × 100 = (63 / 70) × 100 = 90,0 %`, estado **`Casi conforme`**.
  - Cumplimiento por apartado: `GP.1` `96,8 %`, `GP.2` `78,5 %`, `GP.3` `87,5 %`, `GP.4` `100,0 %`, `IS.1` `100,0 %`, `IS.2` `75,0 %`, `IS.3` `88,8 %`, `IS.4` `92,8 %`, `IS.5` `94,4 %`, `IS.6` `91,6 %` (comprobando que el total de la norma se calcula sobre los 70 ítems aplicables y no como promedio simple de apartados, que daría `90,5 %`).
- **Exportación PDF M6 (`RF-13`, entregable `E19`):**
  - `GET /evaluaciones/{id}/reporte` respondió `HTTP 200` (`application/pdf`, `Content-Disposition: attachment; filename="reporte-29110-5-1-2-2026-12-09.pdf"`) tanto para `evaluador` como para `consultor`.
  - Archivo archivado en [docs/entrega/reporte-softandes-29110-5-1-2.pdf](../../entrega/reporte-softandes-29110-5-1-2.pdf) (6 páginas revisadas visualmente: tabla de resumen con `90,0 %` y `Casi conforme`, 72 ítems agrupados por apartado con tildes íntegras y tabla final con las 11 brechas —3 `NC` seguidas de 8 `P`— y sus acciones de mejora).
