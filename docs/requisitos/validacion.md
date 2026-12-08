# E06 · Resultado de la validación de requisitos

> **Actividad académica simulada.** El rol de cliente (CL) lo representa un integrante del equipo (Ricardo), según lo indicado por el docente.

| Campo | Valor |
| --- | --- |
| ID | E06 |
| Versión | 0.4 |
| Elabora | Julio (AN) |
| Revisa | — |
| Aprueba | Ricardo (CL) |
| Estado | Borrador |
| Fecha | 2026-12-07 (preparación) |
| Base en la guía | Tabla 7 (IS: Especificación [validada]; resultado de validación) |

**Historial de versiones**

| Versión | Fecha | Autor | Cambio |
| --- | --- | --- | --- |
| 0.1 | AAAA-MM-DD | | Creación |
| 0.2 | 2026-12-05 | Julio (AN), con apoyo de Codex | Prepara los puntos de revisión y la evidencia esperada |
| 0.3 | 2026-12-07 | Julio (AN), con apoyo de Codex | Referencia el dictamen de QA y prepara la sesión con el CL |
| 0.4 | 2026-12-07 | Julio (AN), con apoyo de Codex | Prepara la sesión sobre E05 v0.5 y actualiza la agenda con las decisiones registradas en el PR #45 |

---


- Base verificada por Andrés: E05 v0.4, con dictamen «Verificada con observaciones» del 2026-12-07 en el [PR #43](https://github.com/Vissjv12/ISO-GUIA29110-Grupo_5/pull/43), commit `3769eff`. Confirmar con QA la versión consolidada para la sesión si se incorporan ajustes posteriores.
- Confirmo como CL (simulado) mi disponibilidad para el 2026-12-08 de 20:00 a 21:00 (Ecuador), según la propuesta del GP. La asistencia efectiva y el acta se registrarán después de la sesión.
- Base verificada por Andrés: E05 v0.4, con dictamen «Verificada con observaciones» del 2026-12-07 en el [PR #43](https://github.com/Vissjv12/ISO-GUIA29110-Grupo_5/pull/43), commit `3769eff`.
- Versión candidata: [E05 v0.5](especificacion.md), con los ajustes de los PR #44 y #45. Andrés debe confirmar los cambios respecto de la versión que verificó.
- Propuesta de Jordy: martes 2026-12-08 a las 20:00, hora de Ecuador (UTC−5). Ricardo había indicado disponibilidad para el lunes 7 a partir de las 20:00. Quedan por confirmar fecha y hora con los participantes.
- Versión efectivamente validada, decisión y evidencia del CL: pendientes.

| Requisito | ¿Validado? | Observación del CL | Acción |
| --- | --- | --- | --- |
| RF-01 y RF-03 | Pendiente | — | Confirmar agrupación, búsqueda y navegación desde el mapa. |
| RF-02 y RF-04 | Pendiente | — | Confirmar datos de las fichas y acceso al catálogo oficial con etiqueta de acceso. |
| RF-16 | Pendiente | — | Confirmar qué debe ocurrir al cambiar de familia y al consultar una familia sin normas. |
| RNF-01 y RNF-07 | Pendiente | — | Confirmar el recorrido de ficha a evaluación disponible y la navegación accesible. |
| RF-06, RF-09 y RF-12 | Pendiente | — | Revisar las decisiones ya aprobadas el 7-dic: 404 si el ítem no existe, 422 si pertenece a otra norma, evaluación más reciente incluso vacía y respuesta_id nullable. Queda decidir C sin evidencia en E06; ver decisiones-cl-2026-12-07.md. |
| RF-06 y RF-09 | Pendiente de validación de E05 | El CL ya resolvió 404/422 y la regla de evaluación más reciente, incluso si está vacía. | Presentar como antecedente la [decisión del 7 de diciembre](decisiones-cl-2026-12-07.md). |
| CP-M5-13 · C sin evidencia | Pendiente | — | Decidir el tratamiento de un «Cumple» sin evidencia. |
| RF-15, RNF-02 y RNF-03 | Pendiente | — | Revisar las observaciones de QA con el CL y registrar responsables y acciones. |
| Resto de requisitos de E05 | Pendiente | — | Confirmar el alcance y registrar la decisión del CL sobre la versión presentada. |

## Agenda de la sesión

1. Confirmar E05 v0.5 y el commit presentado, el dictamen de Andrés sobre v0.4 y su confirmación de los ajustes posteriores.
2. Revisar el alcance y las decisiones ya registradas en el [PR #45](https://github.com/Vissjv12/ISO-GUIA29110-Grupo_5/pull/45): 404/422, evaluación más reciente y `respuesta_id` nullable.
3. Resolver «C sin evidencia» y revisar las observaciones documentales que sigan abiertas (RF-15, RNF-02 y RNF-03).
4. Registrar la decisión de Ricardo sobre la especificación, sus observaciones, responsables, plazos y el enlace al acta o comentario de aprobación.

## Resultado
Pendiente de validación. En la sesión se registrarán la decisión de Ricardo (CL), sus observaciones y las acciones acordadas.

## Firmas

| Rol | Nombre | Firma / aprobación (PR o comentario) | Fecha |
| --- | --- | --- | --- |
| CL (simulado) | Ricardo | | |
| AN | Julio | | |
