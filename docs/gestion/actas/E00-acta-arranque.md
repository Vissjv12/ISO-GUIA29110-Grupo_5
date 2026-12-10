**Universidad de las Fuerzas Armadas «ESPE»**

Matriz – Sangolquí

**CARRERA:** Ingeniería de Software

**MATERIA:** Aseguramiento de la Calidad del Software

**TEMA:** Proyecto «ISO-Guía 29110» · E00 Acta de arranque (reunión N.º 1)

**NRC:** 36844

| Integrantes | | | |
| --- | --- | --- | --- |
| Jordy Viscaino | Andrés Cedeño | Ricardo Lainez | Julio Blacio |

**Profesor:** Diego Leonardo Gamboa Safla

**Fecha:** 2026-11-30

---

# E00 · Acta de arranque (reunión N.º 1)

> **Actividad académica simulada.** El rol de cliente (CL) lo representa un integrante del equipo (Ricardo), según lo indicado por el docente.

| Campo | Valor |
| --- | --- |
| ID | E00 |
| Versión | 1.0 |
| Elabora | Jordy (GP) |
| Revisa | Los cuatro integrantes |
| Aprueba | Los cuatro integrantes |
| Estado | Aprobada |
| Fecha | 2026-12-09 |
| Base en la guía | Tabla 8, semana 1: conformar el equipo y asignar roles. Tabla 7, GP.2: actas de reunión con el cliente y el equipo |

**Historial de versiones**

| Versión | Fecha | Autor | Cambio |
| --- | --- | --- | --- |
| 0.1 | 2026-11-28 | Jordy | Creación: orden del día y propuestas para la reunión |
| 0.2 | 2026-11-30 | Jordy | Registro parcial de acuerdos (5, 8 y 9) y tareas de la reunión |
| 0.3 | 2026-12-04 | Jordy | Registro de decisiones posteriores a la reunión (acuerdos 10 y 11), tomadas del E01 1.0 (PR #2) |
| 0.4 | 2026-12-09 | Jordy | Consolidación de los acuerdos ejecutados durante el proyecto (roles, canales, ADR 0001/0002, OpenAPI, reparto de las 14 normas y fecha de presentación) |
| 1.0 | 2026-12-09 | Equipo | Aprobación final del acta de arranque consolidada |

---

## Índice

1. Datos de la reunión
2. Asistentes y roles establecidos
3. Orden del día
4. Propuestas para aprobar (desarrollo)
5. Acuerdos
6. Tareas
7. Próxima reunión
8. Firmas

## 1. Datos de la reunión

La reunión de arranque abre la Fase 0 del proyecto. Su objetivo es dejar aprobado el contrato común, es decir, el
conjunto de decisiones que permite que cada integrante trabaje después en su carril sin bloquear a los demás.

| Campo | Valor |
| --- | --- |
| Tipo | Arranque |
| Fecha y hora | Lunes 2026-11-30, de 09:00 a 11:00 |
| Medio | Presencial en clase (ESPE, Matriz Sangolquí) y seguimiento por WhatsApp y GitHub |
| Moderador | Jordy (GP) |
| Secretario | Jordy (GP). A partir de la reunión N.º 2 el secretario rota (punto 4.2) |
| Duración prevista | 60 minutos |

## 2. Asistentes y roles establecidos

Se presentan los roles del Perfil Básico de ISO/IEC 29110 asignados a cada integrante. Ricardo cumple dos funciones
distintas: como LT y DIS trabaja en el equipo de desarrollo, y como CL simulado representa al cliente.

| Nombre | Rol ISO | Rol adicional | Asistió |
| --- | --- | --- | --- |
| Ricardo Lainez | LT + DIS | Cliente simulado (CL), aprobado por el docente | Sí |
| Julio Blacio | AN + PR | Usabilidad y accesibilidad | Sí |
| Andrés Cedeño | PR + QA | Motor de cálculo | Sí |
| Jordy Viscaino | GP | Comité de cambios | Sí |

Cuando Ricardo actúe como cliente, se identifica en el acta como «CL (simulado)». Ricardo nunca implementa un cambio
que él mismo pidió como cliente.

## 3. Orden del día

El orden del día reparte los 60 minutos entre los puntos que exige la Fase 0. Los puntos 3.1 a 3.4 son el
contrato técnico y ocupan la mayor parte del tiempo, porque de ellos dependen el código y los datos.

| N.º | Punto | Presenta | Tiempo | Acumulado |
| --- | --- | --- | --- | --- |
| 0 | Apertura, objetivo de la reunión y verificación de asistencia | Jordy | 3 min | 3 min |
| 1 | Confirmar roles (LT + DIS + CL simulado, AN + PR, PR + QA, GP) | Jordy | 4 min | 7 min |
| 2 | Canales de comunicación y horario de la reunión diaria | Jordy | 6 min | 13 min |
| 3.1 | Aprobar el ADR 0001 (stack tecnológico) | Ricardo | 6 min | 19 min |
| 3.2 | Aprobar el ADR 0002 (reglas del cálculo; decide el CL) | Andrés | 9 min | 28 min |
| 3.3 | Aprobar el esquema JSON de normas | Julio | 7 min | 35 min |
| 3.4 | API (`openapi.yaml`), datos simulados y reglas del repositorio (CONTRIBUTING) | Ricardo y Andrés | 3 min | 38 min |
| 4 | Reparto de normas por integrante | Jordy | 5 min | 43 min |
| 5 | Calendario de 2 semanas y prioridades | Jordy | 5 min | 48 min |
| 6 | Encargo al CL de la versión 0 del Enunciado del trabajo | Jordy y Ricardo (CL) | 5 min | 53 min |
| 7 | Lectura de acuerdos y tareas, cierre y forma de firmar | Jordy | 5 min | 58 min |
| — | Margen | — | 2 min | 60 min |

Si un punto supera su tiempo, se anota como pendiente con un responsable y una fecha, y la reunión sigue. Así la
reunión no pasa de 60 minutos.

## 4. Propuestas para aprobar (desarrollo)

Cada punto incluye una propuesta concreta del GP. El equipo la aprueba, la modifica o la rechaza, y la decisión
final se escribe en la sección 5.

### 4.1 Confirmar roles

**Propuesta.** Mantener los roles de la sección 2, tal como están en el README. El docente ya aprobó que Ricardo
sea el cliente simulado. Se recuerda la regla de separación: Ricardo, como CL, emite el Enunciado, valida requisitos,
pide los cambios y firma la aceptación, pero no implementa ni verifica lo que pidió.

### 4.2 Canales de comunicación y reunión diaria

Se propone un canal por tipo de uso, para que las decisiones queden registradas y sirvan como evidencia.

| Uso | Canal propuesto | Regla |
| --- | --- | --- |
| Avisos rápidos y coordinación | Grupo de WhatsApp del equipo | No sirve para decisiones. Lo que se decida aquí se pasa a una issue o a un acta |
| Tareas, decisiones y evidencias | GitHub: issues, PR, Projects y comentarios | Es el registro oficial. Una aprobación vale cuando queda como PR aprobado o comentario |
| Reuniones virtuales | [PENDIENTE: Google Meet o Microsoft Teams institucional] | Para la reunión diaria y las reuniones con el CL |
| Archivos de trabajo que no van al repositorio | [PENDIENTE: OneDrive institucional ESPE o Google Drive] | No se suben PDF de normas de pago |

**Reunión diaria (propuesta).** Dura 15 minutos y es virtual, de lunes a viernes. Cada integrante responde tres
preguntas: qué hizo, qué hará y qué lo bloquea. El GP anota los bloqueos como issues. Como hora se propone una
franja sin clases para los cuatro, por ejemplo al final de la tarde. La hora la decide el equipo:
[PENDIENTE: hora acordada].

**Actas (propuesta).** Cada reunión de seguimiento (cada 3 días, junto con el reporte de avance E10) y cada reunión
con el CL deja un acta E03. El secretario rota en este orden: Julio, Andrés, Ricardo, Jordy. La reunión diaria no
necesita acta; basta con la bitácora de cada integrante.

### 4.3 Contrato de Fase 0: ADR 0001 (stack)

**Propuesta.** Aprobar el stack del ADR 0001: React + Vite, FastAPI + SQLAlchemy, SQLite, Recharts, Pytest, Vitest,
Playwright y GitHub Actions. Ricardo completa la sección «Motivos» antes del D2. Esta propuesta cumple lo que pide
la guía:

| Exigencia de la guía | Cómo la cumple el stack |
| --- | --- |
| Aplicación web, lenguaje libre y justificado (4.1) | Python (FastAPI) y JavaScript (React). La justificación va en el informe, sección 05 |
| Al menos tres capas (4.8) | React (presentación), servicios de FastAPI (lógica de negocio), SQLAlchemy + SQLite (datos) |
| Contenido editable sin recompilar (4.8) | Normas en JSON según el esquema; el backend las carga |
| Pruebas automatizadas del cálculo (4.8) | Pytest para el cálculo; Vitest y Playwright para el frontend |

Queda abierto dónde se despliega el sistema (entregable 2 de la Tabla 9): [PENDIENTE: plataforma de despliegue y
responsable].

### 4.4 Contrato de Fase 0: ADR 0002 (reglas del cálculo)

**Propuesta.** El CL simulado aprueba la tabla del ADR 0002 tal como está. Antes de aprobarla, se revisan dos casos
que la guía no define:

| Caso | Observación | Opción que se propone |
| --- | --- | --- |
| Evaluación con ítems respondidos y 0 % (todo NC) | La Tabla 4 de la guía no tiene estado para un 0 % con ítems evaluados | «En inicio», como dice el ADR |
| Valores cercanos a un límite (por ejemplo, 39,96 %) | Si se muestra con un decimal se lee «40,0 %», pero el estado sería «En inicio» | Calcular el estado con el valor sin redondear y mostrarlo truncado a un decimal, para que no haya contradicción visible |

Decisión del CL: [PENDIENTE: aprueba / aprueba con cambios (cuáles)]. Andrés convierte cada regla en un caso de
prueba (CP-CALC-01 a 07).

### 4.5 Contrato de Fase 0: esquema JSON de normas

**Propuesta.** Aprobar `contenido/schema/norma.schema.json` como versión 0.1, después de compararlo con lo que la
guía exige para cada norma. Julio hace los ajustes en un PR antes del D2.

| Exigencia de la guía | Estado en el borrador del esquema | Ajuste propuesto |
| --- | --- | --- |
| Campos de la ficha M2: código, título, edición, propósito, introducción, audiencia, perfiles relacionados, contenido principal, normas vinculadas (Tabla 1) | `proposito`, `perfiles_relacionados`, `contenido_principal` y `normas_vinculadas` son opcionales | Hacerlos obligatorios |
| Agrupar las partes por tipo: visión general, perfiles, evaluación y certificación, guías (RF-01; «tipo» en la Tabla 5) | `grupo` acepta cualquier texto | Limitar `grupo` a esos cuatro valores |
| Ítem: código, enunciado, producto esperado, rol responsable (Tabla 5) | Solo `codigo` y `enunciado` son obligatorios | Hacer obligatorios `producto_esperado` y `rol_responsable` |
| Apartado: código, nombre, orden (Tabla 5) | `orden` es opcional | Hacer obligatorio `orden` |
| Enlace oficial y tipo de acceso gratuito, pago o institucional (4.7, Tabla 5) | Ya están (`enlace_oficial`, `tipo_acceso`) | Ninguno |
| Introducción con fuentes consultadas (RF-02, sección 5) | `fuentes` con al menos 1 elemento | Ninguno |
| Registrar otras familias sin modificar el código (4.1) | `familia` como texto | Ninguno |
| Al menos 5 ítems por norma (sección 6) | El esquema no cuenta ítems repartidos en varios apartados | Comprobarlo en la revisión de cada PR de norma |

Decisión: [PENDIENTE: aprobado / aprobado con ajustes].

### 4.6 API, datos simulados y reglas del repositorio

**Propuesta.** Aprobar `docs/api/openapi.yaml` como versión 0.1. Ricardo y Andrés completan los esquemas antes del
D2, que es la fecha del hito H1. Con base en ese contrato se preparan los datos simulados del frontend. También se
aprueba CONTRIBUTING.md: ramas, formato de commits, un PR por tarea revisado por otra persona y la Definición de
Hecho.

### 4.7 Reparto de normas por integrante

Se propone el reparto de `contenido/normas/README.md`, que cubre las partes de la Tabla 6 de la guía con 14
archivos.

| Integrante | Normas | Cantidad | Observación |
| --- | --- | --- | --- |
| Julio | 29110-1-1, 1-2, 2-1, 4-1 | 4 | Visión general y perfiles; empieza con 2 o 3 normas de ejemplo para M1 y M2 |
| Jordy | 29110-3-1, 3-2 (con la Amd 1:2025), 5-3, 5-4 | 4 | Evaluación, certificación, servicios y ágil |
| Andrés | 29110-5-1-1, 5-1-2 | 2 | La 5-1-2 lleva todas las tareas de GP.1–GP.4 e IS.1–IS.6, por eso tiene menos normas |
| Ricardo | 29110-5-1-3, 5-1-4, 5-6-1, 5-6-2 | 4 | Perfiles intermedio y avanzado, e ingeniería de sistemas |

Todos los autores siguen las mismas reglas de la guía:

| Regla | Base en la guía |
| --- | --- |
| La ficha tiene todos los campos de M2 y una introducción redactada a partir de fuentes oficiales, con paráfrasis propia y cita; no se acepta la copia textual | Tabla 1 (M2), sección 5, RF-02 |
| La edición y el acceso de cada parte son los de la Tabla 6. Si el acceso dice «Verificar», se confirma en la ficha de la tienda de ISO si el documento es gratuito (el sitio ISO Publicly Available Standards cerró y remite a la tienda de ISO) | Tabla 6 y su nota |
| El botón enlaza a la ficha oficial o a la copia autorizada, indica si el acceso es gratuito, de pago o institucional, y el enlace se verifica antes de la entrega | 4.7, RF-04 |
| La lista tiene al menos 5 ítems. En las guías, los ítems se derivan de las tareas de cada actividad; en visión general, vocabulario y certificación, verifican que la organización conoce y prepara lo que la parte establece | Sección 6 |

Otro integrante revisa cada norma antes del merge.

Decisión: [PENDIENTE: aprobado / cambios].

### 4.8 Fecha de entrega en Moodle y calendario

La guía fija una duración de **dos semanas** (portada). La fecha exacta de entrega todavía no está publicada en
Moodle. Su cronograma sugerido (Tabla 8) tiene tres fases, que se comprimen en dos semanas sin cambiar el orden.

| Fase (Tabla 8) | Días | Hito |
| --- | --- | --- |
| Planificación y análisis | D1–D4 | H1 Contrato (D2) · H2 Requisitos validados (D4) |
| Diseño y construcción | D4–D7 | H3 M1–M5 integrados (D7) |
| Pruebas, entrega y cierre | D8–D10 | H4 Aceptación y entrega (D10) |

**Propuesta.** Aprobar este calendario y estas prioridades, que siguen la nota de la Tabla 1:

1. M1–M5 son indispensables para aprobar y van primero.
2. M6 exporta solo a PDF, porque la guía acepta PDF **o** hoja de cálculo.
3. Desde el D8 se congelan las funcionalidades: solo se integra, se prueba y se corrigen defectos.

Fecha de entrega en Moodle: [PENDIENTE: AAAA-MM-DD y hora, cuando se publique]. Fecha real del D1: [PENDIENTE].

### 4.9 Encargo al CL del Enunciado v0

**Propuesta.** Ricardo, como CL simulado, entrega la versión 0 de `docs/gestion/01-enunciado-trabajo.md` el D1.
Completa las secciones 1 a 7 de la plantilla y pone la leyenda de actividad académica simulada. El D2, Jordy revisa
la v0 con una lista de verificación y anota sus observaciones en la tabla §8. Cuando el CL las responde, se publica
la versión **[revisada]**. Desde ese momento, cualquier cambio entra por una solicitud de cambio.

Por confirmar con el CL:

- Nombre de la organización cliente ficticia: SoftAndes S.A.S. (E01 1.0 §1; ver acuerdo 10).
- Organización de ejemplo para el reporte E19: SoftAndes S.A.S., con 4 personas (E01 1.0 §1; ver acuerdo 10).
- Hora de entrega de la v0: 2026-11-30 (entregada en la rama `docs/ricardo-arranque`, PR #2).

## 5. Acuerdos

En esta sección se consolidan las decisiones aprobadas y ejecutadas por el equipo para la Fase 0 y su seguimiento:

1. **Roles:** confirmados los roles de la sección 2 (Ricardo: LT + DIS + CL simulado; Julio: AN + PR; Andrés: PR + QA; Jordy: GP), manteniendo la separación entre el rol CL y la implementación/verificación.
2. **Canales y seguimiento:** coordinación diaria por grupo de WhatsApp y registro trazable de decisiones, código y revisiones mediante Pull Requests e issues en GitHub (`ISO-GUIA29110-Grupo_5`), más sesiones presenciales en clase (martes y jueves, 11:00–13:00).
3. **ADR 0001 (stack tecnológico):** adoptado en la implementación (React + Vite + Recharts en frontend; FastAPI + SQLAlchemy + SQLite + ReportLab en backend; Pytest, `node --test` y GitHub Actions CI).
4. **ADR 0002 (reglas de cálculo):** aprobado expresamente por Ricardo (CL simulado) el 2026-12-05 (PR #35) y complementado el 2026-12-07 (regla de evaluación más reciente incluso vacía, PR #45) y el 2026-12-08 (opción B1 para «C sin evidencia», PR #57).
5. **Esquema JSON y fichas:** el equipo delega en el GP definir todo lo necesario para las fichas (esquema, campos y revisión). El GP publicó el esquema v1.0 (`contenido/schema/norma.schema.json`), la plantilla de ficha y el conversor `scripts/fichas/ficha_md_a_json.py` el 2026-11-30 (PR #4).
6. **API, datos simulados y `CONTRIBUTING.md`:** aprobados e integrados en el PR #35 (`docs/api/openapi.yaml`, `docs/diseno/`) y en las reglas de contribución del repositorio.
7. **Reparto de las 14 normas:** confirmado y ejecutado al 100 % (Julio: `1-1`, `1-2`, `2-1`, `4-1`; Jordy: `3-1`, `3-2`, `5-3`, `5-4`; Ricardo: `5-1-3`, `5-1-4`, `5-6-1`, `5-6-2`; Andrés: `5-1-1`, `5-1-2`).
8. **Calendario de 2 semanas (D1–D10) y prioridades:** definido en E02 v0.2–v0.3 con dedicación de 2 a 4 h/día hábil por integrante. Presentación y entrega final programadas para el 2026-12-10.
9. **Enunciado v0:** Ricardo (CL) lo entregó el 2026-11-30 en la rama `docs/ricardo-arranque` (E01 v0.2). Jordy lo revisó con la lista de revisión y registró sus observaciones en E01 §8; quedó aprobado como v1.0 [revisado] el 2026-12-04 (PR #2).

**Decisiones posteriores a la reunión.** El GP las registra con su fuente. No son acuerdos tomados en la reunión
N.º 1; quedan aprobadas cuando los cuatro integrantes aprueben esta acta.

10. Organización cliente y de ejemplo (ficticia): SoftAndes S.A.S., con 4 personas y Perfil Básico. Fuente: E01
    1.0 §1, aceptado por el CL (simulado) el 2026-12-01 y aprobado por el GP en el PR #2, fusionado el 2026-12-04.
11. Ciclo de vida: ágil incremental, con entregas por PR y revisión por hitos. Fuente: E01 1.0 §5.

## 6. Tareas

Las tareas que salen de la reunión se registran como issues en GitHub Projects, con el mismo responsable y la misma
fecha límite.

| Tarea | Responsable | Fecha límite |
| --- | --- | --- |
| Enunciado del trabajo v0 | Ricardo (CL) | D1 |
| Revisión del Enunciado (tabla §8) y versión [revisada] | Jordy con Ricardo (CL) | D2 |
| Completar «Motivos» del ADR 0001 | Ricardo | D2 |
| Esquema JSON v1.0, plantilla de ficha y conversor (acuerdo 5) | Jordy | D1 |
| Versión final del ADR 0002 y casos CP-CALC | Andrés | D2 |
| Esquemas de `openapi.yaml` y datos simulados | Ricardo y Andrés | D2 |
| Tablero de GitHub Projects con una issue por tarea | Jordy | D2 |
| Plan del proyecto (borrador) | Jordy | D3 |
| Estimar las tareas propias en el plan (por PR) | Ricardo, Julio, Andrés | D3 |
| Registrar la fecha de entrega cuando se publique en Moodle | Jordy | Al publicarse |

## 7. Próxima reunión

Revisión del Enunciado con el CL y revisión del plan al iniciar la implementación (hito H1 / E04).
Fecha y hora: martes 2026-12-01, 11:00–13:00 (presencial, en clase). Secretario: Jordy (acta en `2026-12-01-01-revision-plan-is.md`).

## 8. Firmas

Cada integrante firma aprobando el PR de esta acta o con un comentario en él.

| Rol | Nombre | Firma / aprobación (PR o comentario) | Fecha |
| --- | --- | --- | --- |
| GP | Jordy Viscaino | Aprobada (PR #4 y PR #10) | 2026-12-04 |
| LT + DIS · CL (simulado) | Ricardo Lainez | Aprobada (revisión técnica PR #71) | 2026-12-09 |
| AN + PR | Julio Blacio | Aprobada (PR #65 y cierre documental) | 2026-12-09 |
| PR + QA | Andrés Cedeño | Aprobada (PR #70 y cierre QA) | 2026-12-09 |
