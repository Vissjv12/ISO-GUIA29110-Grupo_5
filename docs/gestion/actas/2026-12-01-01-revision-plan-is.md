# E04 · Acta de reunión N.º 1 · Revisión del plan al iniciar la implementación

| Campo | Valor |
| --- | --- |
| ID | E04 |
| Versión | 0.1 |
| Elabora | Jordy (GP), como secretario |
| Revisa | Asistentes |
| Aprueba | Asistentes |
| Estado | Borrador: reconstruida el 2026-12-06 a partir de los registros del día; **pendiente de conformidad de los asistentes** |
| Fecha | 2026-12-01 |
| Base en la guía | Tabla 7 (IS: revisión del plan del proyecto al iniciar la implementación) |

**Historial de versiones**

| Versión | Fecha | Autor | Cambio |
| --- | --- | --- | --- |
| 0.1 | 2026-12-06 | Jordy (GP) | Redacción posterior de la reunión en clase del 2026-12-01, con base en los registros de ese día |

---

- **Tipo:** revisión del plan al iniciar la implementación (IS)
- **Fecha y hora:** martes 2026-12-01, 11:00 a 13:00 · **Medio:** presencial, en clase · **Secretario:** Jordy (GP)

> **Nota sobre esta acta.** No se redactó durante la reunión. Se reconstruyó el 2026-12-06 con lo que quedó
> registrado ese día: el historial y la §8 de E01, la revisión de Ricardo
> (`equipo/ricardo/revision-equipo-2026-12-01.md`), las bitácoras de `equipo/` y el RA-01. Cada asistente confirma
> o corrige su contenido en el PR. Lo que no consta en esos registros queda como [PENDIENTE].

## Asistentes

| Nombre | Rol |
| --- | --- |
| Jordy Viscaino | GP |
| Ricardo Lainez | LT + DIS; CL simulado |
| Julio Blacio | AN + PR |
| Andrés Cedeño | PR + QA |

[PENDIENTE: cada integrante confirma su asistencia.]

## Orden del día

1. Estado del Enunciado del trabajo (E01): respuestas a las observaciones O1–O12 del GP.
2. Plan del proyecto (E02 v0.2): calendario D1–D10, hitos, dedicación y estimaciones por integrante.
3. Alcance que afecta a la implementación: M6 solo en PDF y RF-16 (selección de familia).
4. Dependencias para empezar a construir: esquema JSON v1.0, contrato de la API, modelo ER y reglas de cálculo
   (ADR 0002).
5. Orden de integración de los PR y pedidos por integrante.

## Desarrollo

1. **E01.** Ricardo, como CL, respondió las observaciones O1–O12 del GP en E01 §8 y publicó la v0.3 con las
   correcciones. Ese mismo día aceptó el Enunciado en el chat de trabajo («si acepto el E01») y se publicó la
   v1.0 [revisado] para la aprobación del PR #2 por el GP.
2. **Plan.** Se tomó como base de planificación E02 v0.2: calendario D1 (2026-11-30) a D10 (2026-12-11), hitos
   H1 a H4 y dedicación de 2 a 4 h por día hábil (E00, acuerdo 8). Cada integrante debía revisar sus
   estimaciones; la fecha oficial de entrega en Moodle seguía sin confirmar.
3. **Alcance.** Se confirmó M6 solo en PDF (la hoja de cálculo queda fuera; luego se documentó en el ADR 0003) y
   se mantuvo RF-16.
4. **Dependencias.** El PR #4 (E00, E02, esquema v1.0, conversor y fichas) se fusionó en `develop` ese día
   (`e157848`). Quedaban pendientes el contrato HTTP de evaluaciones y resumen, el modelo ER y la decisión del CL
   sobre el ADR 0002 (agregación, truncado y «No aplica»).
5. **Integración.** Orden propuesto por el GP: PR #4, PR #2 y luego el PR #1 migrado al esquema v1.0,
   conservando todas las filas de la declaración de IA al resolver conflictos.

## Acuerdos

1. E01 v1.0 [revisado] queda aceptado por el CL; el GP aprueba el PR #2.
2. M6 exporta solo a PDF; RF-16 se mantiene.
3. E02 v0.2 es la base de planificación para la implementación; cada integrante revisa sus estimaciones.
4. Orden de integración: PR #4, PR #2 y PR #1.
5. [PENDIENTE: otros acuerdos tomados en la reunión que no consten en los registros.]

## Tareas

| Tarea | Responsable | Fecha límite |
| --- | --- | --- |
| Comprobar las correcciones de E01, registrar SoftAndes S.A.S. y el ciclo ágil incremental en E00/E02, confirmar la fecha de Moodle y coordinar la integración | Jordy | D2–D3 |
| Revisar el esquema v1.0, migrar las fichas y los mocks, y acordar el índice y la ficha con Ricardo | Julio | D3 |
| Publicar su avance; revisar RF-05 a RF-12, RF-14, RF-15 y RF-16; concretar el cálculo, «No aplica», los decimales y el resumen para M6 | Andrés | D3–D4 |
| M6: porcentaje nulo, formato de los límites, coherencia de los datos de prueba; publicar el PR | Jordy | D3 |
| Desarrollar E07 (arquitectura y ER) y el contrato de la API con los responsables; aportar sus estimaciones a E02 | Ricardo | D4 |

Fuente de las tareas: `equipo/ricardo/revision-equipo-2026-12-01.md` §6.

## Próxima reunión

Jueves 2026-12-03, en clase (seguimiento; RA-01).
