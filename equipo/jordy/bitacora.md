# Bitácora de trabajo

Registro personal para los reportes de avance (E10) y para evidenciar el aporte individual.

Las horas de cada día reflejan el tiempo dedicado (alrededor de 3 a 4 h por día hábil, con jornadas adicionales el fin de semana de integración). El reparto entre actividades es aproximado, porque no se cronometró cada una por separado.

| Fecha | Tarea / documento | Horas | Commit o PR | Notas |
| --- | --- | --- | --- | --- |
| 2026-11-28 | E00 (propuestas para la reunión), lista de revisión del E01, E02 v0.1, verificación de enlaces de 3-1, 3-2, 5-3 y 5-4, ADR 0003, exportador a Word | 3 (E00 1; lista del E01 0,5; E02 v0.1 1; enlaces, ADR 0003 y exportador 0,5) | Rama `docs/jordy-arranque` | Con apoyo de Claude (declaracion-ia.md). Antes del D1 |
| 2026-11-29 | Análisis de las fichas oficiales, vistas previas y textos gratuitos; borradores de las fichas 3-1, 3-2, 5-3 y 5-4 | 3 | Rama `docs/jordy-arranque` | Antes del D1 |
| 2026-11-30 | Reunión de arranque (09:00–11:00); acuerdos 5, 8 y 9 del E00; esquema v1.0, plantilla y conversor; JSON de mis 4 normas; E02 v0.2; revisión de las ramas de Ricardo y Julio y ajustes de concordancia | 3,5 (reunión de arranque 2; esquema, plantilla y conversor 0,5; E02 v0.2, ramas y JSON 0,5; servicio PDF de M6 0,5) | Rama `docs/jordy-arranque` | Tareas T-G01, T-G02 y T-G04 del E02. Detalle en [coordinacion-integracion.md](coordinacion-integracion.md) |
| 2026-11-30 | Revisión del E01 v0.2 con la lista de revisión: 29 Sí, 12 Parcial, 3 No; 12 observaciones para E01 §8 | 0,5 | Rama `docs/jordy-arranque`; observaciones en el PR #2 | Tarea T-G03 del E02. Falta la respuesta del CL |
| 2026-11-30 | Servicio PDF de M6 (`backend/app/services/reportes.py`), datos simulados y pruebas iniciales `CP-M6-01`/`CP-M6-02` | Incluidas en la primera fila del día | Rama `feature/m6-reportes`, commit `0c0952b` | Tarea T-G12 del E02 (adelanto) |
| 2026-12-01 | Reunión del equipo en clase (seguimiento) | 2 | — | Tarea T-G06 |
| 2026-12-01 | Corrección del conversor (no sobrescribir el JSON si la ficha tiene errores) y de M6 (porcentaje nulo, truncado, robustez del PDF y pruebas) | 1 | `59bdc83`, `c30f73b`, `0f7e434` en `feature/m6-reportes` | Adelanto de T-G11, T-G12 y T-G14 |
| 2026-12-02 | Revisión local de los cambios del equipo en las ramas y PR abiertos | 3 | — (trabajo local, sin commits) | Preparación de las revisiones de PR (T-G10) |
| 2026-12-03 | Reunión del equipo en clase (seguimiento) | 2 | — | Tarea T-G06 |
| 2026-12-03 | Revisión local de los cambios del equipo en las ramas y PR abiertos | 1 | — (trabajo local, sin commits) | Preparación de las revisiones de PR (T-G10) |
| 2026-12-04 | Revisión del repositorio y de los PR #2, #7 y #8 (aprobados y fusionados) | 1 | PR #2, #7 y #8 | |
| 2026-12-04 | Revisión de las fichas del PR #1 (cambios solicitados) | 0,5 | PR #1 | Revisión cruzada (T-G10) |
| 2026-12-04 | Integración de `develop` en M6 y limpieza de la declaración de IA | 0,5 | `2628851`, PR #9 | |
| 2026-12-04 | RA-01, AC-01 a AC-03, E02 v0.3 y E00 v0.3 | 1 | Rama `docs/gp-replanificacion`, PR #10 | Tareas T-G07, T-G04 y T-G01. Con apoyo de Claude (declaracion-ia.md) |
| 2026-12-05 | Ajuste de bitácora y RA-01; seguimiento de diseño y PR #35 | 1,5 | `c200f63`, `00bcd3b` | Fin de semana de coordinación |
| 2026-12-06 | Integración de PR #1, #5, #6, #9, #10 y #35; backend base FastAPI, CI en GitHub Actions, botón PDF de M6 en frontend, informe técnico D01 v0.1–v0.3, evidencias GP (acta de revisión IS, 1.er respaldo E13, borradores SC-01/SC-02, AC-04, borrador E20 e índice de evidencias) | 5,5 | PR #36, #37, #40, #41, #42 | Jornada de integración y cierre de M6 (T-G07, T-G08, T-G11 a T-G14, T-G17) |
| 2026-12-07 | Revisión e integración de PR #43, #44 y #45; firmas del GP en SC-01 y SC-02, cierre de H-12 y limpieza de trazabilidad; elaboración del Manual de usuario E17 en Quarto (cap. 1–8) y captura de 49 pantallas | 4,5 | PR #48, PR #50 (`57cbe4e`, `f5618bd`) | Tareas T-G07 y E17 |
| 2026-12-08 | Corrección de observaciones del PR #48, recorte de capturas, integración de 7 capturas nuevas de M7 y redacción de cap. 9 y referencias; fusión de PR #46, #48, #50, #51, #52, #53, #54, #55, #56 y #57; paquete GP D7 (RA-02 v0.1, cierre de AC-02/AC-03/AC-05, cierre de SC-01, evaluación GP de SC-03, revisión cruzada de las fichas de Ricardo y Andrés, orden cronológico de D02 e índice de evidencias) | 3,5 | PR #48 (`c3cb267`, `5df5798`), PR #53–#57, rama `docs/gp-paquete-d7` | Tareas T-G07, T-G08, T-G10 y E17 |
| 2026-12-09 | Revisión y fusión de PR #58 (`SC-03`), #59 (`E06 v0.6`) y #60 a #71 (`B1`, `RF-08`, `RNF-04`/`05`, `T-J08`, `D04`, `E2E`, `E15`, revisión LT); verificación independiente y cierre de `SC-03`; evaluación completa de 72 ítems de SoftAndes S.A.S. sobre `29110-5-1-2` y generación del reporte PDF definitivo E19; prueba `CP-RNF-06` (Docker + Railway Free); 2.º respaldo `git bundle` (E13); cierre de E00, E02, E11, RA-03, E16, E20 y consolidación y exportación PDF de D01, E17, E18 y evidencias | 5,5 | PR #58–#71, `docs/cierre-final-d9`, `feature/mejoras-usabilidad-ui` | Tareas T-G07, T-G08, T-G15, T-G16, T-G17 y E17 |
| 2026-12-10 | Verificación final de entrega `v1.0`, comprobación de Railway y ensayo de presentación | 1,5 | Cierre `v1.0` | Presentación y demostración |

**Total acumulado:** 44,0 horas (6 h previas al D1 + 16 h D1–D5 + 22,0 h del 05-dic al 10-dic).
