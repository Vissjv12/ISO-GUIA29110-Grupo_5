# E11 · Registro de acciones correctivas

| Campo | Valor |
| --- | --- |
| ID | E11 |
| Versión | 0.3 |
| Elabora | Jordy (GP) |
| Revisa | Responsable de cada acción |
| Aprueba | — |
| Estado | Borrador |
| Fecha | 2026-12-06 |
| Base en la guía | Tabla 7 (GP: se compara el avance real con el plan y se definen acciones correctivas) |

**Historial de versiones**

| Versión | Fecha | Autor | Cambio |
| --- | --- | --- | --- |
| 0.1 | AAAA-MM-DD | | Creación |
| 0.2 | 2026-12-04 | Jordy | AC-01 a AC-03, derivadas del RA-01 |
| 0.3 | 2026-12-06 | Jordy | AC-04: se retiran las pruebas E2E automatizadas |

---


| ID | Fecha | Desviación detectada (RA) | Causa | Acción | Responsable | Fecha límite | Estado | Verificación |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AC-01 | 2026-12-04 | RA-01: la carga de Andrés es de 43 h (143 % de 30 h; 4,3 h por día hábil), sobre el máximo acordado de 40 h | El plan v0.2 no contaba 8 tareas que la matriz del README asigna a Andrés (E02 §5.3) | Aplicar el recorte propuesto por el autor en el PR #8: T-A13 con un solo flujo E2E, T-A14 a partir del E15 y T-A15 solo para los PR que bloquean a otros. Andrés registra sus horas resultantes en E02 §5.3 | Andrés (horas); Jordy (seguimiento) | D6 (2026-12-07) | Abierta | RA-02: carga de Andrés ≤ 40 h en E02 |
| AC-02 | 2026-12-04 | RA-01: H1 (D2) y H2 (D4) sin cerrar. Faltan el E00 aprobado, el ADR 0001 y el ADR 0002 (en estado «propuesto») y el E06 (borrador v0.1). `openapi.yaml` y el modelo ER no tienen avance en `develop` | El trabajo de los primeros días se concentró en el Enunciado, las fichas y el cálculo; las decisiones de Fase 0 no se registraron como aprobadas | Ricardo y Andrés entregan `openapi.yaml` y el modelo ER (T-R02, T-A10). Ricardo, como CL, decide el ADR 0002 (PR #5). El equipo aprueba el ADR 0001 y el E00. Julio y Ricardo (CL) cierran el E06 | Ricardo, Andrés, Julio; Jordy (seguimiento) | D6 (2026-12-07) | Abierta | RA-02: PR fusionados en `develop`; H3 se mantiene en el D7 con riesgo alto |
| AC-03 | 2026-12-04 | RA-01: no existe el tablero de GitHub Projects (T-G05) y no se hicieron reuniones diarias (T-G06). Después de la reunión de arranque (lunes 30-nov), el seguimiento se hizo en dos reuniones en clase (martes 01-dic y jueves 03-dic, 2 h cada una) | El equipo solo coincide en clase; el tablero no se priorizó frente a las revisiones de PR | Jordy crea el tablero con una issue por tarea pendiente. Propuesta para confirmar en la próxima clase: la reunión diaria se reemplaza por las reuniones en clase y un reporte diario por WhatsApp (qué hizo, qué hará, qué lo bloquea), que el GP pasa a issues | Jordy | D6 (2026-12-07) | Abierta | RA-02: tablero con issues y registro de los reportes diarios |
| AC-04 | 2026-12-06 | Las pruebas E2E automatizadas con Playwright (T-A13, ya reducidas a un flujo por AC-01) no caben antes del cierre del sistema (lunes 2026-12-07): M4 y M5 aún no están implementados | Alcance de pruebas mayor que el tiempo disponible; el flujo E2E depende de M4 y M5 | Decisión del GP (2026-12-06): se retira la automatización E2E con Playwright sin recortar el alcance funcional. Se actualizan el plan de pruebas (E09a) y el informe técnico. CP-E2E-01 a 03 quedan en E09b [PENDIENTE: decidir si se ejecutan a mano con capturas o se retiran] | Jordy (decisión); Andrés (plan de pruebas) | D6 (2026-12-07) | Abierta | E09a sin Playwright; estado de CP-E2E-01 a 03 registrado en E09b |
