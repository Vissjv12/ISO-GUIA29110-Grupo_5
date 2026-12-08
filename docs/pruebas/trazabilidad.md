# E08 · Matriz de trazabilidad

| Campo | Valor |
| --- | --- |
| ID | E08 |
| Versión | 0.1 |
| Elabora | Andrés (QA) |
| Revisa | Julio (requisitos), Ricardo (diseño), cada dueño (código y pruebas) |
| Aprueba | — |
| Estado | Borrador |
| Fecha | AAAA-MM-DD |
| Base en la guía | Tabla 7 (IS: diseño trazable a los requisitos; matriz de trazabilidad) |

**Historial de versiones**

| Versión | Fecha | Autor | Cambio |
| --- | --- | --- | --- |
| 0.1 | AAAA-MM-DD | | Creación |
| 0.2 | 2026-12-06 | Jordy | Filas del backend base (RF-01, RF-02, RF-04, RF-13, RF-15, RF-16, RNF-03) |
| 0.3 | 2026-12-06 | Andrés | Filas de M4 y M5 (RF-05 a RF-12 y RF-14) con la API y las pantallas implementadas; casos aprobados en Pytest y comprobados a mano |
| 0.4 | 2026-12-07 | Andrés | RNF-05 y RNF-06 con su caso (CP-RNF-05 y CP-RNF-06), sin ejecutar |
| 0.6 | 2026-12-08 | Andrés | RF-09 con CP-M5-16 y la regla de la evaluación más reciente aprobada por el CL. La v0.5 es la de Jordy en el PR #50 |

---


| Requisito | Módulo | Dueño | Diseño (sección) | Código (archivo) | Caso de prueba | Resultado | Evidencia |
| --- | --- | --- | --- | --- | --- | --- | --- |
| RF-01 | M1 | Julio | E07a §2–3; E07b §1–2 | `frontend/src/modules/biblioteca/Biblioteca.jsx`, `backend/app/api/biblioteca.py` | CP-M1-01, CP-BASE-03 | Parcial: filtro e índice comprobados con dos normas de demostración | PR #1 |
| RF-02 | M2 | Julio (+ autores) | E07a §2–3; E07b §1–2 | `frontend/src/modules/ficha/Ficha.jsx`, `backend/app/api/biblioteca.py` | CP-M2-01, CP-BASE-04 | Fichas de demostración y vínculo interno comprobados en Chrome | PR #1 |
| RF-03 | M1 | Julio | E07a §2–3; E07b §1–2 | `frontend/src/modules/biblioteca/Biblioteca.jsx` | CP-M1-02 | Mapa y apertura por teclado comprobados en Chrome | [Captura](../evidencias/m1-mapa-demo.png) |
| RF-04 | M3 | Julio | E07a §2–3; E07b §1–2 | `frontend/src/modules/ficha/Ficha.jsx`, `backend/app/api/biblioteca.py` | CP-M3-01, CP-BASE-04 | Etiquetas gratuito y de pago comprobadas. Se verificó el destino del enlace gratuito en la interfaz | PR #1 |
| RF-05 | M4 | Andrés | E07a §2–3; E07b §1–2 | `backend/app/api/organizaciones.py`, `backend/app/services/evaluaciones.py`, `frontend/src/modules/checklist/Evaluaciones.jsx` | CP-EVAL-01, CP-EVAL-02, CP-E2E-01 | API aprobada en Pytest (2026-12-06). Pantalla comprobada a mano: CP-EVAL-01 y CP-EVAL-02 (solo con el nombre vacío). Falta CP-E2E-01 completo | `backend/tests/test_evaluaciones.py`, [prueba manual](resultados/2026-12-06-m4-m5-pantallas.md), [Pytest](resultados/2026-12-06-m4-m5-pytest.txt) |
| RF-06 | M4 | Andrés | E07a §2–3; E07b §1–2 | `backend/app/api/evaluaciones.py`, `backend/app/services/evaluaciones.py`, `frontend/src/modules/checklist/` | CP-EVAL-03, CP-EVAL-10, CP-EVAL-13, CP-EVAL-14, CP-EVAL-17, CP-CONT-01, CP-E2E-01 | API aprobada en Pytest: CP-EVAL-03, 10 y 17. Pantalla comprobada a mano: CP-EVAL-03 y CP-EVAL-13 (los datos persisten tras recargar). Falta CP-EVAL-14 (la norma 29110-5-1-2 no existe), CP-CONT-01 y CP-E2E-01 completo | `backend/tests/test_evaluaciones.py`, [prueba manual](resultados/2026-12-06-m4-m5-pantallas.md), [Pytest](resultados/2026-12-06-m4-m5-pytest.txt) |
| RF-07 | M4 | Andrés | E07a §2–3; E07b §1–2 | `backend/app/api/evaluaciones.py`, `backend/app/services/evaluaciones.py`, `frontend/src/modules/checklist/` | CP-EVAL-04, CP-EVAL-05, CP-EVAL-06, CP-EVAL-13, CP-EVAL-15, CP-E2E-01; CP-CALC-15 (validación de valores; parcial) | API aprobada en Pytest: CP-EVAL-04 a 06 y 15. Pantalla comprobada a mano: CP-EVAL-04 (con C, P y NC) y CP-EVAL-13. Falta CP-E2E-01 completo | `backend/tests/test_evaluaciones.py`, [prueba manual](resultados/2026-12-06-m4-m5-pantallas.md), [Pytest](resultados/2026-12-06-m4-m5-pytest.txt) |
| RF-08 | M4 | Andrés | E07a §2–3; E07b §1–2 | `backend/app/api/evaluaciones.py`, `backend/app/services/evaluaciones.py`, `frontend/src/modules/checklist/` | CP-EVAL-07, CP-EVAL-08, CP-EVAL-09, CP-EVAL-15, CP-EVAL-16, CP-EVAL-18, CP-E2E-01 | API aprobada en Pytest: CP-EVAL-07 a 09, 15, 16 y 18. Pantalla comprobada a mano: CP-EVAL-07, 08 y 09 (enlaces). **No se comprobó subir un archivo desde la pantalla**; el contrato no tiene ruta para descargar los adjuntos | `backend/tests/test_evaluaciones.py`, [prueba manual](resultados/2026-12-06-m4-m5-pantallas.md), [Pytest](resultados/2026-12-06-m4-m5-pytest.txt) |
| RF-09 | M5 | Andrés | E07a §2–3; E07b §1–2; ADR 0002 §1 y §4 | `backend/app/services/cumplimiento.py`, `backend/app/services/resumen.py`, `backend/app/services/evaluaciones.py`, `backend/app/api/organizaciones.py`, `frontend/src/modules/tablero/` | CP-CALC-01 a CP-CALC-03, CP-CALC-12, CP-CALC-13, CP-CALC-16 a CP-CALC-20, CP-M5-01, CP-M5-02, CP-M5-06 a CP-M5-08, CP-M5-13, CP-M5-14, CP-M5-15, CP-M5-16, CP-E2E-01 | CP-CALC y API aprobados en Pytest, salvo CP-M5-13, que espera la decisión del CL. CP-M5-07 y CP-M5-16 pasan: el CL aprobó el 2026-12-07 la regla de la evaluación más reciente de cada norma, aunque esté vacía. Tablero comprobado a mano: CP-M5-06 y CP-M5-11. Falta CP-E2E-01 completo | `backend/tests/test_cumplimiento.py`, `backend/tests/test_evaluaciones.py`, [prueba manual](resultados/2026-12-06-m4-m5-pantallas.md), [Pytest](resultados/2026-12-06-m4-m5-pytest.txt) |
| RF-10 | M5 | Andrés | E07a §2–3; E07b §1–2; ADR 0002 §2, §3, §5 y §6 | `backend/app/services/cumplimiento.py`, `backend/app/services/resumen.py`, `frontend/src/modules/tablero/` | CP-CALC-01 a CP-CALC-11, CP-CALC-13, CP-CALC-14, CP-CALC-18, CP-CALC-19, CP-CALC-21, CP-M5-01, CP-M5-03, CP-M5-08, CP-M5-12, CP-M5-14, CP-E2E-01 | CP-CALC y API aprobados en Pytest. Tablero comprobado a mano: CP-M5-03 («—» y «No aplica») y CP-M5-11. Falta ver en pantalla los umbrales de CP-M5-12 y CP-E2E-01 completo | `backend/tests/test_cumplimiento.py`, `backend/tests/test_evaluaciones.py`, [prueba manual](resultados/2026-12-06-m4-m5-pantallas.md), [Pytest](resultados/2026-12-06-m4-m5-pytest.txt) |
| RF-11 | M5 | Andrés | E07a §2–3; E07b §1–2 | `backend/app/services/resumen.py`, `backend/app/api/organizaciones.py`, `frontend/src/modules/tablero/` | CP-M5-06, CP-M5-11, CP-M5-15, CP-E2E-01 | Resumen por API aprobado en Pytest: CP-M5-06 y 15. Tablero con gráficos comprobado a mano: CP-M5-06 y CP-M5-11. Falta CP-E2E-01 completo | `backend/tests/test_evaluaciones.py`, [prueba manual](resultados/2026-12-06-m4-m5-pantallas.md), [Pytest](resultados/2026-12-06-m4-m5-pytest.txt) |
| RF-12 | M5 | Andrés | E07a §2–3; E07b §1–2 | `backend/app/services/resumen.py`, `frontend/src/modules/tablero/` | CP-M5-04, CP-M5-05, CP-E2E-01 | Brechas por API aprobadas en Pytest: CP-M5-04 y 05. Lista de brechas comprobada a mano en el tablero (CP-M5-04). Falta CP-E2E-01 completo | `backend/tests/test_evaluaciones.py`, [prueba manual](resultados/2026-12-06-m4-m5-pantallas.md), [Pytest](resultados/2026-12-06-m4-m5-pytest.txt) |
| RF-13 | M6 | Jordy | E07a §2–3; E07b §1–2; ADR 0003 | `backend/app/services/reportes.py`, `backend/app/api/reportes.py`, `backend/app/services/resumen.py`, `frontend/src/modules/reportes/` | CP-M6-01 a CP-M6-07 | Aprobados en Pytest (2026-12-06): CP-M6-01, 02, 04 y 05 en `test_reportes.py`; CP-M6-03 por la API en `test_api_base.py`. CP-M6-06 y 07 aprobados en `node --test` (2026-12-06); botón colocado en el detalle de la norma del tablero (`Tablero.jsx`); falta comprobarlo a mano en el navegador | `backend/tests/test_api_base.py`, `backend/tests/test_reportes.py`, `frontend/src/modules/reportes/descarga.test.mjs` |
| RF-14 | M5 | Andrés | E07a §2–3; E07b §1–2 | `backend/app/api/evaluaciones.py`, `backend/app/services/evaluaciones.py`, `frontend/src/modules/tablero/` | CP-M5-09, CP-M5-10, CP-E2E-01 | Historial por API aprobado en Pytest: CP-M5-09 y 10. Gráfico y tabla del historial comprobados a mano (CP-M5-09). Falta CP-E2E-01 completo | `backend/tests/test_evaluaciones.py`, [prueba manual](resultados/2026-12-06-m4-m5-pantallas.md), [Pytest](resultados/2026-12-06-m4-m5-pytest.txt) |
| RF-15 | M7 | Ricardo | E07a §2–3; E07b §1–2 | `backend/app/api/admin.py`, `backend/app/services/importacion.py` | CP-SEG-01, CP-FAM-01, CP-BASE-11 a CP-BASE-15 | Backend de contenido probado; revisión de pantalla pendiente; no acredita cierre completo | `backend/tests/test_api_base.py`; backend/tests/test_admin_usuarios.py; backend/tests/test_admin_contenido.py |
| RF-16 | M1/M7 | Ricardo | E07a §2–3; E07b §1–2 | `backend/app/api/biblioteca.py`, `frontend/src/modules/biblioteca/Biblioteca.jsx` | CP-BASE-02, CP-BASE-05, CP-BASE-12, CP-BASE-19 | Parcial: API por familia aprobada en Pytest (2026-12-06); falta el selector conectado a la API | `backend/tests/test_api_base.py` |
| RF-15 | M7 | Ricardo | E07a §2–3; E07b §1–2 | `backend/app/api/admin.py`, `backend/app/services/importacion.py` | CP-SEG-01, CP-FAM-01, CP-BASE-11 a CP-BASE-15 | Parcial: familia/importación y usuarios verificados; CP-SEG-02 a 05 en backend/tests/test_admin_usuarios.py; pantalla frontend/src/modules/admin/Admin.jsx. Falta edición/eliminación de familias y borrado de contenido | `backend/tests/test_api_base.py` |
| RF-16 | M1/M7 | Ricardo | E07a §2–3; E07b §1–2 | `backend/app/api/biblioteca.py`, `frontend/src/modules/biblioteca/Biblioteca.jsx` | CP-FAM-01, CP-BASE-02, CP-BASE-05, CP-BASE-12, CP-BASE-19 | Flujo de Biblioteca comprobado en Chrome con API real y SQLite temporal (2026-12-07): cambio de familia, limpieza de ficha y filtros, familia vacía y ficha importada visible sin reiniciar. El recorrido de CP-FAM-01 hasta Tablero queda pendiente | [Captura con datos sintéticos](../evidencias/2026-12-07-selector-familia.png) |
| RNF-01 | —; M2/M4 | Julio | E07a §4–7; E07b §2 |  | CP-M4-01 | Pendiente de integración |  |
| RNF-02 | — | Ricardo | E07a §4–7; E07b §2 |  | CP-EVAL-12 | Caso escrito; pendiente de implementación |  |
| RNF-03 | — | Ricardo | E07a §4–7; E07b §2 | `backend/app/auth/seguridad.py`, `backend/app/api/auth.py` | CP-BASE-08 a CP-BASE-11 | Aprobados en Pytest (2026-12-06): contraseña con bcrypt, JWT y permisos por rol | `backend/tests/test_api_base.py` |
| RNF-04 | — | Andrés | E07a §4–7; E07b §2 |  | CP-RNF-04 | Caso escrito; sin ejecutar |  |
| RNF-05 | — | Todos | E07a §4–7; E07b §2 |  | CP-RNF-05 | Caso escrito el 2026-12-07; sin ejecutar |  |
| RNF-06 | — | Ricardo / Jordy | E07a §4–7; E07b §2 |  | CP-RNF-06 | Caso escrito el 2026-12-07; sin ejecutar (depende del manual técnico) |  |
| RNF-07 | —; M1–M3 | Julio | E07a §4–7; E07b §2 | `frontend/src/styles.css` | CP-M1-03 | Parcial: activación por teclado, foco en ficha y ancho móvil comprobados | [Captura](../evidencias/m1-mapa-demo.png) |
