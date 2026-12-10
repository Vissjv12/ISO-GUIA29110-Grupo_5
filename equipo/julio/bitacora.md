# Bitácora de trabajo

Registro personal para los reportes de avance (E10) y para evidenciar el aporte individual.

| Fecha | Tarea / documento | Horas | Commit o PR | Notas |
| --- | --- | --- | --- | --- |
| 2026-11-28 | Arranque M1–M3, criterios E05, fuentes y simulación de biblioteca | Por registrar por Julio | `feature/m1-m3-biblioteca` · `feat(biblioteca): prepara datos y requisitos de arranque` | Avance preparado con Codex. Pendientes la aprobación del contrato y las pruebas de interfaz. |
| 2026-11-28 | Carga de las cuatro fichas de Julio en `contenido/normas/` | Por registrar por Julio | `docs(contenido): completa las cuatro fichas de julio` | Cuatro JSON válidos y 20 ítems con evidencia esperada y rol. Las consultas directas al catálogo devolvieron HTTP 403 en el entorno. Queda pendiente la revisión cruzada. |
| 2026-11-30 | Migración de las cuatro fichas, ejemplos y mock de Julio al esquema v1.0 (PR #4) | Por registrar por Julio | `feature/m1-m3-biblioteca` · `docs(contenido): migra fichas de julio y mocks al esquema v1.0` | Fuentes `.md` adaptadas a la plantilla v1.0, JSON generados en copia temporal del conversor y validados con `Draft202012Validator` + `FormatChecker` (0 errores, 20 ítems). Nuevas consultas al catálogo ISO devolvieron HTTP 403; verificación visual en navegador y capturas pendientes. |
| 2026-12-05 | Corrige integración del PR #1, prepara E06 y contrasta accesos en ISO | Por registrar por Julio | PR #1 | Acuerdos con Ricardo y revisión cruzada de fichas pendientes. |
| 2026-12-06 | Frontend base, login e interfaz M1–M3 | Por registrar por Julio | PR #1, issue #34 | Demostración con mock y cliente para el contrato del PR #35. |
| 2026-12-06 | Revisión del recorrido Biblioteca–Administración con API real | Por registrar por Julio | [Revisión del PR #38](https://github.com/Vissjv12/ISO-GUIA29110-Grupo_5/pull/38#pullrequestreview-6211791286) | Ocho fichas, alta e importación en una familia temporal con Chrome y SQLite. |
| 2026-12-07 | Prueba del selector, verificación de URLs, revisión del informe, D04 y preparación de E06 | Por registrar por Julio | `feature/julio-cierre-d6` | La prueba del selector usó datos sintéticos. E06 espera la sesión y decisión del CL. |
| 2026-12-08 | Evidencias PDCA, repetición de CP-M5-17, SC-03 y consolidación de E06 | Por registrar por Julio | PR #56, #58 y #59 | CP-M5-17 aprobado en prueba independiente. CP-M4-01 registró dos clics. E06 conserva el dictamen de Ricardo sobre E05 v0.5. |
| 2026-12-09 | Informe §§2–3, presentación y guion; revisión de E16 y E20 | Por registrar por Julio | PR #61 | Se comprobaron las seis diapositivas en Chrome y los 72 ítems del PDF E19. |
| 2026-12-09 | Repetición T-J08, CP-M5-13 y CP-EVAL-19; ajustes de E05 y seguimiento de E06 | Por registrar por Julio | PR #62, #64 y #65 | B1 aprobado en prueba independiente. Pasaron los dos casos CP-EVAL-19. Se cotejaron 14 referencias ISO y quedó pendiente la apertura manual. |

**Comprobación del avance.** Las cuatro fichas (`29110-1-1`, `29110-1-2`, `29110-2-1` y `29110-4-1`) y los dos ejemplos pasan el esquema v1.0 (`Draft202012Validator` con comprobación de formatos, 0 errores; aviso esperado por `[PENDIENTE]` en la verificación manual de enlaces) y suman 20 ítems con evidencia esperada y rol en siglas. Con Node.js 22 se comprobó el recorrido familia → índice (`titulo_resumido`) → ficha, los dos tipos de acceso y las consultas con identificadores desconocidos. Los seis requisitos de Julio tienen criterio y caso trazado. Los casos de interfaz de E09 siguen pendientes.

## Puntos para coordinar en Fase 0

- **Ricardo (LT):** confirmó el detalle por familia y código en el PR #35. Mock sincronizado con las tres rutas de lectura. Se verificaron cinco casos con Node.js y la forma de las respuestas contra el OpenAPI.
- **Andrés (QA):** revisar los criterios y casos de M1–M3, y acordar el paso de la ficha al checklist para probar RNF-01.
- **Jordy (GP):** registrar la revisión del esquema y del mock en el acta de arranque E00.
- **Ricardo (CL simulado):** validar E05 después de la verificación y dejar constancia en E06 con Julio.
