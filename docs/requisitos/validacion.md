# E06 · Resultado de la validación de requisitos

> **Actividad académica simulada.** El rol de cliente (CL) lo representa un integrante del equipo (Ricardo), según lo indicado por el docente.

| Campo | Valor |
| --- | --- |
| ID | E06 |
| Versión | 0.5 |
| Elabora | Julio (AN) |
| Revisa | — |
| Aprueba | Ricardo (CL) |
| Estado | Validación registrada con observaciones |
| Fecha | 2026-12-08 |
| Base en la guía | Tabla 7 (IS: Especificación [validada]; resultado de validación) |

**Historial de versiones**

| Versión | Fecha | Autor | Cambio |
| --- | --- | --- | --- |
| 0.1 | AAAA-MM-DD | | Creación |
| 0.2 | 2026-12-05 | Julio (AN), con apoyo de Codex | Prepara los puntos de revisión y la evidencia esperada |
| 0.3 | 2026-12-07 | Julio (AN), con apoyo de Codex | Referencia el dictamen de QA y prepara la sesión con el CL |
| 0.4 | 2026-12-07 | Julio (AN), con apoyo de Codex | Prepara la sesión sobre E05 v0.5 y actualiza la agenda con las decisiones registradas en el PR #45 |

| 0.5 | 2026-12-08 | Ricardo (CL simulado) | Valido E05 v0.5 con observaciones mediante aprobación expresa; registra B1, SC-03 y acciones posteriores |

---


- Línea base validada: E05 v0.5 en develop `e0c790f`, confirmada con observaciones por Andrés en #51. Los cambios posteriores a esa especificación requieren revisión de sus autores y verificación QA.
- Horario acordado con el equipo: 2026-12-08, 20:00–21:00 Ecuador. Julio consolida la referencia del acta y los datos de la sesión en el registro del equipo.
- Antecedentes: dictamen E05 v0.4 (#43), confirmación v0.5 (#51) y decisiones CL del [7-dic](decisiones-cl-2026-12-07.md) y [8-dic](decisiones-cl-2026-12-08.md).
- Decisión CL: **valido E05 v0.5 con observaciones**. Fuente: aprobación expresa de Ricardo en el chat de trabajo del 2026-12-08, después de revisar la propuesta de dictamen y sus observaciones.

| Requisito | ¿Validado? | Observación del CL | Acción |
| --- | --- | --- | --- |
| RF-01 y RF-03 | Validado con observaciones | Ver acciones de seguimiento | Confirmar agrupación, búsqueda y navegación desde el mapa. |
| RF-02 y RF-04 | Validado con observaciones | Ver acciones de seguimiento | Confirmar datos de las fichas y acceso al catálogo oficial con etiqueta de acceso. |
| RF-16 | Validado con observaciones | Ver acciones de seguimiento | Confirmar qué debe ocurrir al cambiar de familia y al consultar una familia sin normas. |
| RNF-01 y RNF-07 | Validado con observaciones | Ver acciones de seguimiento | Confirmar el recorrido de ficha a evaluación disponible y la navegación accesible. |
| RF-06 y RF-09 | Validado; ajuste editorial de RF-09 pendiente | El CL ya resolvió 404/422 y la regla de evaluación más reciente, incluso si está vacía. | Presentar como antecedente la [decisión del 7 de diciembre](decisiones-cl-2026-12-07.md). |
| CP-M5-13 · C sin evidencia | B1 aprobada; implementación pendiente | Apruebo aviso en tablero, sin cambiar fórmula, API ni PDF | Andrés implementa y actualiza caso; revisión independiente posterior |
| RF-15, RNF-02 y RNF-03 | Validado con observaciones | Ver acciones de seguimiento | Revisar las observaciones de QA con el CL y registrar responsables y acciones. |
| Resto de requisitos de E05 | Validado con observaciones | Ver acciones de seguimiento | Confirmar el alcance y registrar la decisión del CL sobre la versión presentada. |

## Agenda de la sesión

1. Confirmar E05 v0.5 y el commit presentado, el dictamen de Andrés sobre v0.4 y su confirmación de los ajustes posteriores.
2. Revisar el alcance y las decisiones ya registradas en el [PR #45](https://github.com/Vissjv12/ISO-GUIA29110-Grupo_5/pull/45): 404/422, evaluación más reciente y `respuesta_id` nullable.
3. Presentar B1 y SC-03 aprobadas como alcance, asignar implementación/verificación y revisar las observaciones documentales que sigan abiertas (RF-15, RNF-02 y RNF-03).
4. Registrar la decisión de Ricardo sobre la especificación, sus observaciones, responsables, plazos y el enlace al acta o comentario de aprobación.

## Resultado

**Valido E05 v0.5 con observaciones**, como cliente simulado. Acepto la especificación como base
para continuar con las acciones siguientes. Esta validación documental no cierra las pruebas de producto,
SC-01/SC-03 ni la aceptación final E20.

| Observación / acción | Responsable | Evidencia para cerrar |
| --- | --- | --- |
| RF-08: conciliar rechazo de descripción vacía con el archivo que usa nombre como descripción alternativa | Andrés propone; Julio consolida | E05 revisada y criterio/caso verificados por QA |
| RF-09: reponer cálculo de norma sobre todos los ítems, no promedio de apartados | Julio; verifica Andrés | Ajuste propuesto en #56 y confirmación de QA |
| B1: aviso C sin evidencia sin alterar fórmula, API o PDF | Andrés | PR y CP-M5-13 actualizado, verificado por otro integrante |
| SC-03: acceso directo y coherencia visual acotada | Julio; verifica QA/revisor | CP-M4-01, regresión de flujos y capturas E17 |
| RNF-07: medir contraste/foco de los módulos que cambien | Dueños de módulos; Andrés consolida | Mediciones de los estados afectados, no extrapolar M1–M3 |
| RNF-06 y entrega | Ricardo y Jordy | Instalación en otro equipo y resultado; E16/URL si se dispone de cuenta |
| Contenido | Equipo; integra Jordy | #53 integrado, catálogo completo y cotejo CP-CONT-01 |

Julio consolida la siguiente versión de E05 y enlaza estas acciones con sus casos. Andrés verifica
los criterios modificados antes de tratarlos como resueltos. Los plazos se coordinan en el plan de cierre.


## Firmas

| Rol | Nombre | Firma / aprobación (PR o comentario) | Fecha |
| --- | --- | --- | --- |
| CL (simulado) | Ricardo | Valido E05 v0.5 con observaciones mediante aprobación expresa en el chat del 2026-12-08; registrada en este PR | 2026-12-08 |
| AN | Julio | | |
