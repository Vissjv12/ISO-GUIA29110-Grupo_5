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


- Línea base para presentar: E05 v0.5 de develop, confirmada con observaciones por Andrés en #51; anotar el commit exacto de E05 presentado en la sesión.
- Confirmo mi disponibilidad como CL para el 2026-12-08, 20:00–21:00 Ecuador. Asistencia y acta efectiva: pendientes.
- Antecedentes: dictamen E05 v0.4 (#43), confirmación v0.5 (#51) y decisiones CL del [7-dic](decisiones-cl-2026-12-07.md) y [8-dic](decisiones-cl-2026-12-08.md).
- Decisión global de validación y firma: pendientes; no se anticipan por fusionar código.

| Requisito | ¿Validado? | Observación del CL | Acción |
| --- | --- | --- | --- |
| RF-01 y RF-03 | Pendiente | — | Confirmar agrupación, búsqueda y navegación desde el mapa. |
| RF-02 y RF-04 | Pendiente | — | Confirmar datos de las fichas y acceso al catálogo oficial con etiqueta de acceso. |
| RF-16 | Pendiente | — | Confirmar qué debe ocurrir al cambiar de familia y al consultar una familia sin normas. |
| RNF-01 y RNF-07 | Pendiente | — | Confirmar el recorrido de ficha a evaluación disponible y la navegación accesible. |
| RF-06 y RF-09 | Pendiente de validación de E05 | El CL ya resolvió 404/422 y la regla de evaluación más reciente, incluso si está vacía. | Presentar como antecedente la [decisión del 7 de diciembre](decisiones-cl-2026-12-07.md). |
| CP-M5-13 · C sin evidencia | B1 aprobada como decisión parcial; validación global pendiente | Apruebo aviso en tablero, sin cambiar fórmula, API ni PDF | Andrés implementa y actualiza caso; revisión independiente posterior |
| RF-15, RNF-02 y RNF-03 | Pendiente | — | Revisar las observaciones de QA con el CL y registrar responsables y acciones. |
| Resto de requisitos de E05 | Pendiente | — | Confirmar el alcance y registrar la decisión del CL sobre la versión presentada. |

## Agenda de la sesión

1. Confirmar E05 v0.5 y el commit presentado, el dictamen de Andrés sobre v0.4 y su confirmación de los ajustes posteriores.
2. Revisar el alcance y las decisiones ya registradas en el [PR #45](https://github.com/Vissjv12/ISO-GUIA29110-Grupo_5/pull/45): 404/422, evaluación más reciente y `respuesta_id` nullable.
3. Presentar B1 y SC-03 aprobadas como alcance, asignar implementación/verificación y revisar las observaciones documentales que sigan abiertas (RF-15, RNF-02 y RNF-03).
4. Registrar la decisión de Ricardo sobre la especificación, sus observaciones, responsables, plazos y el enlace al acta o comentario de aprobación.

## Resultado
Pendiente de validación. En la sesión se registrarán la decisión de Ricardo (CL), sus observaciones y las acciones acordadas.

## Firmas

| Rol | Nombre | Firma / aprobación (PR o comentario) | Fecha |
| --- | --- | --- | --- |
| CL (simulado) | Ricardo | | |
| AN | Julio | | |
