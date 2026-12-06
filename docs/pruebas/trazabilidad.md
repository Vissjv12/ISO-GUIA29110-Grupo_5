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

---


| Requisito | Módulo | Dueño | Diseño (sección) | Código (archivo) | Caso de prueba | Resultado | Evidencia |
| --- | --- | --- | --- | --- | --- | --- | --- |
| RF-01 | M1 | Julio | E07a §2–3; E07b §1–2 | `frontend/src/modules/biblioteca/Biblioteca.jsx`, `backend/app/api/biblioteca.py` | CP-M1-01, CP-BASE-03 | Parcial: filtro e índice comprobados con dos normas de demostración | PR #1 |
| RF-02 | M2 | Julio (+ autores) | E07a §2–3; E07b §1–2 | `frontend/src/modules/ficha/Ficha.jsx`, `backend/app/api/biblioteca.py` | CP-M2-01, CP-BASE-04 | Fichas de demostración y vínculo interno comprobados en Chrome | PR #1 |
| RF-03 | M1 | Julio | E07a §2–3; E07b §1–2 | `frontend/src/modules/biblioteca/Biblioteca.jsx` | CP-M1-02 | Mapa y apertura por teclado comprobados en Chrome | [Captura](../evidencias/m1-mapa-demo.png) |
| RF-04 | M3 | Julio | E07a §2–3; E07b §1–2 | `frontend/src/modules/ficha/Ficha.jsx`, `backend/app/api/biblioteca.py` | CP-M3-01, CP-BASE-04 | Etiquetas gratuito y de pago comprobadas. Se verificó el destino del enlace gratuito en la interfaz | PR #1 |
| RF-05 | M4 | Andrés | E07a §2–3; E07b §1–2 |  | CP-EVAL-01, CP-EVAL-02, CP-E2E-01 | Casos escritos; pendiente de implementación |  |
| RF-06 | M4 | Andrés | E07a §2–3; E07b §1–2 |  | CP-EVAL-03, CP-EVAL-10, CP-EVAL-13, CP-EVAL-14, CP-CONT-01, CP-E2E-01 | Casos escritos; pendiente de implementación |  |
| RF-07 | M4 | Andrés | E07a §2–3; E07b §1–2 |  | CP-EVAL-04, CP-EVAL-05, CP-EVAL-06, CP-EVAL-13, CP-E2E-01; CP-CALC-15 (validación de valores; parcial) | Casos escritos; pendiente de implementación |  |
| RF-08 | M4 | Andrés | E07a §2–3; E07b §1–2 |  | CP-EVAL-07, CP-EVAL-08, CP-EVAL-09, CP-E2E-01 | Casos escritos; pendiente de implementación |  |
| RF-09 | M5 | Andrés | E07a §2–3; E07b §1–2; ADR 0002 §1 y §4 | `backend/app/services/cumplimiento.py` | CP-CALC-01 a CP-CALC-03, CP-CALC-12, CP-CALC-13, CP-CALC-16 a CP-CALC-20, CP-M5-01, CP-M5-02, CP-M5-06 a CP-M5-08, CP-M5-13, CP-E2E-01 | Parcial: los CP-CALC están automatizados en el PR 6 (sin fusionar); el resto, pendiente de implementación |  |
| RF-10 | M5 | Andrés | E07a §2–3; E07b §1–2; ADR 0002 §2, §3, §5 y §6 | `backend/app/services/cumplimiento.py` | CP-CALC-01 a CP-CALC-11, CP-CALC-13, CP-CALC-14, CP-CALC-18, CP-CALC-19, CP-CALC-21, CP-M5-01, CP-M5-03, CP-M5-08, CP-M5-12, CP-E2E-01 | Parcial: los CP-CALC están automatizados en el PR 6 (sin fusionar); el resto, pendiente de implementación |  |
| RF-11 | M5 | Andrés | E07a §2–3; E07b §1–2 |  | CP-M5-06, CP-M5-11, CP-E2E-01 | Casos escritos; pendiente de implementación |  |
| RF-12 | M5 | Andrés | E07a §2–3; E07b §1–2 |  | CP-M5-04, CP-M5-05, CP-E2E-01 | Casos escritos; pendiente de implementación |  |
| RF-13 | M6 | Jordy | E07a §2–3; E07b §1–2; ADR 0003 | `backend/app/services/reportes.py`, `backend/app/api/reportes.py`, `backend/app/services/resumen.py`, `frontend/src/modules/reportes/` | CP-M6-01 a CP-M6-07 | Aprobados en Pytest (2026-12-06): CP-M6-01, 02, 04 y 05 en `test_reportes.py`; CP-M6-03 por la API en `test_api_base.py`. CP-M6-06 y 07 aprobados en `node --test` (2026-12-06); falta colocar el botón en el tablero de M5 | `backend/tests/test_api_base.py`, `backend/tests/test_reportes.py`, `frontend/src/modules/reportes/descarga.test.mjs` |
| RF-14 | M5 | Andrés | E07a §2–3; E07b §1–2 |  | CP-M5-09, CP-M5-10, CP-E2E-01 | Casos escritos; pendiente de implementación |  |
| RF-15 | M7 | Ricardo | E07a §2–3; E07b §1–2 | `backend/app/api/admin.py`, `backend/app/services/importacion.py` | CP-SEG-01, CP-FAM-01, CP-BASE-11 a CP-BASE-15 | Parcial: crear familia e importar normas aprobados en Pytest (2026-12-06); falta el resto del CRUD de M7 | `backend/tests/test_api_base.py` |
| RF-16 | M1/M7 | Ricardo | E07a §2–3; E07b §1–2 | `backend/app/api/biblioteca.py`, `frontend/src/modules/biblioteca/Biblioteca.jsx` | CP-BASE-02, CP-BASE-05, CP-BASE-12, CP-BASE-19 | Parcial: API por familia aprobada en Pytest (2026-12-06); falta el selector conectado a la API | `backend/tests/test_api_base.py` |
| RNF-01 | —; M2/M4 | Julio | E07a §4–7; E07b §2 |  | CP-M4-01 | Pendiente de integración |  |
| RNF-02 | — | Ricardo | E07a §4–7; E07b §2 |  | CP-EVAL-12 | Caso escrito; pendiente de implementación |  |
| RNF-03 | — | Ricardo | E07a §4–7; E07b §2 | `backend/app/auth/seguridad.py`, `backend/app/api/auth.py` | CP-BASE-08 a CP-BASE-11 | Aprobados en Pytest (2026-12-06): contraseña con bcrypt, JWT y permisos por rol | `backend/tests/test_api_base.py` |
| RNF-04 | — | Andrés | E07a §4–7; E07b §2 |  | CP-RNF-04 | Caso escrito; sin ejecutar |  |
| RNF-05 | — | Todos | E07a §4–7; E07b §2 |  |  |  |  |
| RNF-06 | — | Ricardo / Jordy | E07a §4–7; E07b §2 |  |  |  |  |
| RNF-07 | —; M1–M3 | Julio | E07a §4–7; E07b §2 | `frontend/src/styles.css` | CP-M1-03 | Parcial: activación por teclado, foco en ficha y ancho móvil comprobados | [Captura](../evidencias/m1-mapa-demo.png) |
