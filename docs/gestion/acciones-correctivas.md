# E11 · Registro de acciones correctivas

| Campo | Valor |
| --- | --- |
| ID | E11 |
| Versión | 0.4 |
| Elabora | Jordy (GP) |
| Revisa | Responsable de cada acción |
| Aprueba | — |
| Estado | Al día |
| Fecha | 2026-12-08 |
| Base en la guía | Tabla 7 (GP: se compara el avance real con el plan y se definen acciones correctivas) |

**Historial de versiones**

| Versión | Fecha | Autor | Cambio |
| --- | --- | --- | --- |
| 0.1 | AAAA-MM-DD | | Creación |
| 0.2 | 2026-12-04 | Jordy | AC-01 a AC-03, derivadas del RA-01 |
| 0.3 | 2026-12-06 | Jordy | AC-04: se retiran las pruebas E2E automatizadas |
| 0.4 | 2026-12-08 | Jordy | Seguimiento en RA-02: cierre de AC-02, AC-03 y AC-05 tras PR #53 a #57; reprogramación de AC-01 y AC-04 al cierre de E15 |

---


| ID | Fecha | Desviación detectada (RA) | Causa | Acción | Responsable | Fecha límite | Estado | Verificación |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AC-01 | 2026-12-04 | RA-01: la carga de Andrés era de 43 h (143 % de 30 h), sobre el máximo acordado de 40 h | El plan v0.2 no contaba 8 tareas que la matriz del README asigna a Andrés (E02 §5.3) | Se aplicó el recorte técnico (retiro de Playwright por AC-04, T-A14 desde E15 y T-A15 en PR bloqueantes). Falta que Andrés registre sus horas reales en E02 §5.3 y en `equipo/andres/bitacora.md` | Andrés (horas); Jordy (seguimiento) | D9 (2026-12-10) | Abierta (solo resta registro de horas) | RA-03: horas registradas en E02 y bitácora de Andrés completa |
| AC-02 | 2026-12-04 | RA-01: H1 y H2 sin cerrar; faltaban OpenAPI, modelo ER, ADR 0002 aprobado y E06 | Trabajo inicial concentrado en Enunciado, fichas y cálculo | Se integraron OpenAPI, ER, backend, M1–M7 e instalador (PR #35–#52), el CL aprobó ADR 0002 y validó E05 v0.5 con observaciones en E06 v0.5 (PR #57) | Ricardo, Andrés, Julio; Jordy | D7 (2026-12-08) | **Cerrada** (2026-12-08) | Comprobada en RA-02 (`develop` `c1f88ca`): PR #35, #37, #51 y #57 fusionados |
| AC-03 | 2026-12-04 | RA-01: no existía tablero de GitHub Projects ni reuniones diarias formales | El equipo coordina en clase y por chat | Se consolidó el seguimiento mediante reuniones en clase, coordinación diaria por chat, PR con revisión obligatoria y reportes de avance RA-01/RA-02 | Jordy | D6 (2026-12-07) | **Cerrada** (2026-12-08) | Comprobada en RA-02: PR #35 a #57 integrados con revisión cruzada y trazabilidad |
| AC-04 | 2026-12-06 | Las pruebas E2E automatizadas con Playwright (T-A13) no cabían antes del cierre | Alcance de automatización E2E mayor al tiempo disponible | Se retiró Playwright sin recortar alcance funcional. Falta actualizar `E09a` y documentar la comprobación manual de `CP-E2E-01` a `03` en el informe de pruebas E15 | Jordy (decisión); Andrés (E09a, E15) | D9 (2026-12-10) | Abierta (pendiente de E15) | `E09a` actualizado y resultados manuales consolidados en E15 |
| AC-05 | 2026-12-08 | Al inicio del D7 faltaban `29110-5-1-1` y `29110-5-1-2` en `develop` (12 de 14 normas) | Concentración de carga en M4/M5 y verificación de E05 (R1, R6) | Andrés entregó ambas fichas en el PR #53 (`41` y `72` ítems), Jordy completó la revisión cruzada (`revision-fichas-andres.md`) y Ricardo confirmó la edición 2025 (PR #57) | Andrés; Jordy; Ricardo | D7 (2026-12-08) | **Cerrada** (2026-12-08) | PR #53 fusionado en `develop` (`75769c3`); 14 de 14 fichas válidas con `--validar` |
