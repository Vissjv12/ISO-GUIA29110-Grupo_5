**Universidad de las Fuerzas Armadas «ESPE»**

Matriz – Sangolquí

**CARRERA:** Ingeniería de Software

**MATERIA:** Aseguramiento de la Calidad del Software

**TEMA:** Proyecto «ISO-Guía 29110» · E02 Plan del proyecto

**NRC:** 36844

| Integrantes | | | |
| --- | --- | --- | --- |
| Jordy Viscaino | Andrés Cedeño | Ricardo Lainez | Julio Blacio |

**Profesor:** Diego Leonardo Gamboa Safla

**Fecha:** 2026-12-09

---

# E02 · Plan del proyecto

> **Actividad académica simulada.** El rol de cliente (CL) lo representa un integrante del equipo (Ricardo), según lo indicado por el docente.

| Campo | Valor |
| --- | --- |
| ID | E02 |
| Versión | 1.0 |
| Elabora | Jordy (GP) |
| Revisa | Cada integrante (sus tareas y estimaciones); Ricardo (sección 9) |
| Aprueba | Ricardo (CL) |
| Estado | Aprobado |
| Fecha | 2026-12-09 |
| Base en la guía | Tabla 7 (GP: tareas, estimaciones, calendario, recursos, riesgos, control de versiones) |

**Historial de versiones**

| Versión | Fecha | Autor | Cambio |
| --- | --- | --- | --- |
| 0.1 | 2026-11-28 | Jordy | Creación: secciones del GP (2, 6, 7, 8, 13, 14) y tareas del GP |
| 0.2 | 2026-11-30 | Jordy | Calendario con fechas reales, tareas y estimaciones de los cuatro integrantes (acuerdo 8 del E00), dependencias y trabajo en paralelo |
| 0.3 | 2026-12-04 | Jordy | Estimaciones de Andrés (PR #8, 2026-12-03); E01 1.0 en §1; decisión del GP sobre la carga de Andrés (AC-01); totales recalculados (§5, §5.5, §7); estado de los hitos en el RA-01 (§6.2) |
| 1.0 | 2026-12-09 | Jordy / Ricardo (CL) | Consolidación final con sección 9 integrada, horas reales del equipo registradas en `equipo/*/bitacora.md` (137,0 h totales) y aprobación de cierre |

---

## Índice

1. Descripción del producto y alcance (GP.1)
2. Objetivos
3. Entregables
4. Composición del equipo y roles
5. Tareas y estimaciones
6. Calendario e hitos
7. Recursos
8. Riesgos
9. Estrategia de control de versiones
10. Respaldo del repositorio
11. Instrucciones de entrega
12. Gestión de cambios
13. Seguimiento y control (GP.2, GP.3)
14. (Opcional) Correspondencia PDCA ↔ Perfil Básico
15. Firmas

## 1. Descripción del producto y alcance
Ver E01 Enunciado del trabajo [revisado], versión 1.0, aprobada en el PR #2 (fusionado el 2026-12-04). La
organización cliente y de ejemplo es SoftAndes S.A.S. (ficticia, 4 personas, Perfil Básico) y el ciclo de vida es
ágil incremental, con entregas por PR y revisión por hitos (E00, acuerdos 10 y 11).

Se elige el Perfil Básico de ISO/IEC 29110 por las características del equipo. Es una entidad muy pequeña de 4
integrantes, con un solo proyecto durante el período y un producto que no es crítico para la seguridad. El perfil
contempla dos procesos: Gestión del Proyecto (GP) e Implementación de Software (IS).

## 2. Objetivos

**Objetivo general (sección 2.1 de la guía).** Desarrollar un sistema informático que presente de forma automatizada
la información de cada parte de la familia ISO/IEC 29110, permita acceder a su documento oficial y gestione listas
de verificación para determinar el estado de aplicación de cada norma en una organización.

Los objetivos específicos son los de la sección 2.2 de la guía. Como indicador de cada uno se usa el nivel
«Excelente» de la rúbrica (Tabla 10), que se revisa en cada reporte de avance (E10) y al cierre.

| ID | Objetivo específico (guía 2.2) | Módulos | Indicador (Tabla 10, nivel «Excelente») | Hito |
| --- | --- | --- | --- | --- |
| OBJ-1 | Construir una biblioteca digital que describa el propósito, la audiencia, el contenido y la relación de cada parte | M1, M2 | Todas las partes de la Tabla 6, con información coherente, citada y con paráfrasis propia | H3 |
| OBJ-2 | Implementar el acceso al documento de cada norma respetando los derechos de autor | M3 | Botón funcional en cada norma, enlaces verificados y tipo de acceso indicado | H3 |
| OBJ-3 | Diseñar listas de verificación interactivas por parte, con marcado de cumplimiento y evidencias | M4 | Ítems completos por norma, cuatro valores de respuesta y evidencias adjuntas | H3 |
| OBJ-4 | Calcular y visualizar el porcentaje de cumplimiento y el estado de aplicación en un tablero | M5 | Cálculo correcto según la fórmula, estados automáticos y gráficos claros | H3 |
| OBJ-5 | Aplicar las prácticas del Perfil Básico en la gestión y la implementación del proyecto | — | Productos de GP e IS completos y coherentes con el proyecto (Tabla 7) | H4 |

M6 y M7 completan la calificación máxima (nota de la Tabla 1). Su indicador es que el sistema exporte reportes y
gestione el contenido y los usuarios por rol (Tabla 10).

## 3. Entregables
Ver E01 §4 y la matriz de documentos del README.

## 4. Composición del equipo y roles
| Integrante | Rol ISO | Rol adicional |
| --- | --- | --- |
| Ricardo | LT + DIS | CL simulado |
| Julio | AN + PR | Usabilidad y accesibilidad |
| Andrés | PR + QA | Motor de cálculo |
| Jordy | GP | Comité de cambios |

## 5. Tareas y estimaciones

El plazo es de **dos semanas** (portada de la guía). El GP definió el calendario y las estimaciones según el acuerdo
8 del E00. Las bases son la Tabla 8 de la guía, los módulos de la Tabla 1 y los entregables de la Tabla 9.

**Base de cálculo.**

| Dato | Valor |
| --- | --- |
| Días hábiles | 10: del D1 (lunes 2026-11-30) al D10 (viernes 2026-12-11). Sábado y domingo quedan como reserva |
| Dedicación acordada | De 2 a 4 h por día hábil por integrante. Se planifica con el valor medio: **3 h/día = 30 h por persona** |
| Capacidad del equipo | 4 integrantes × 30 h = **120 horas-persona** (80 h con el mínimo de 2 h/día; 160 h con el máximo de 4 h/día) |
| Carga planificada | **119,5 h = 99,6 % de la capacidad**: 102,5 h de la v0.2 más 17 h de las estimaciones de Andrés (§5.3). Baja cuando Andrés registre sus horas tras el recorte de AC-01 (sección 7) |
| Esfuerzo por ficha de norma | 2 h por norma de pago (ficha oficial de ISO y su vista previa); hasta 5 h para 29110-5-1-2, que lleva todas las tareas de GP e IS (Tabla 7) |

Cada integrante revisa sus filas y, si su estimación cambia, la corrige por PR antes del D3. Las horas reales se
anotan en la bitácora personal (`equipo/<nombre>/bitacora.md`) y se comparan en cada reporte de avance (GP.3).

### 5.1 Ricardo · LT + DIS y CL simulado (24,5 h)

| ID | Tarea | Estimación (h) | Inicio | Fin | Producto | Depende de |
| --- | --- | --- | --- | --- | --- | --- |
| T-R01 | Enunciado del trabajo v0 y versión [revisada] con el GP | 2 | D1 | D2 | E01 | — |
| T-R02 | Arquitectura de 3 capas, modelo ER (Tabla 5) y contrato `openapi.yaml` | 3 | D2 | D3 | E07, ADR 0001 | Esquema v1.0 |
| T-R03 | Base técnica: modelos de datos, carga de `contenido/normas/*.json` a la BD y login con contraseña cifrada (RNF-03) | 4 | D3 | D5 | Código | T-R02 |
| T-R04 | Normas 29110-5-1-3, 5-1-4, 5-6-1 y 5-6-2: ficha, al menos 5 ítems y fuentes APA | 8 | D2 | D5 | D03, JSON | Esquema v1.0 |
| T-R05 | M7: registro, edición y eliminación de familias, normas, apartados, ítems y usuarios; roles (RF-15) y selección de la familia activa (RF-16 del E01 v0.2) | 4 | D6 | D8 | Código | T-R03 |
| T-R06 | Despliegue y manual técnico de instalación (RNF-06) | 2 | D8 | D9 | E18 | H3 |
| T-R07 | Como CL (simulado): validar requisitos, decidir solicitudes de cambio y firmar la aceptación | 1,5 | D4 | D10 | E06, E12, E20 | — |

### 5.2 Julio · AN + PR (23 h)

| ID | Tarea | Estimación (h) | Inicio | Fin | Producto | Depende de |
| --- | --- | --- | --- | --- | --- | --- |
| T-J01 | Especificación de requisitos (RF-01 a RF-15, RNF-01 a RNF-07) con trazabilidad | 3 | D2 | D3 | E05, E08 | Secciones 4.2–4.4 de la guía |
| T-J02 | Validación de la especificación con el CL | 0,5 | D4 | D4 | E06 | T-J01 |
| T-J03 | Normas 29110-1-1, 1-2, 2-1 y 4-1: ficha, al menos 5 ítems y fuentes APA | 8 | D2 | D5 | D03, JSON | Esquema v1.0 |
| T-J04 | M1: índice por grupos, navegación, buscador y mapa de la familia (RF-01, RF-03) | 5 | D3 | D6 | Código | JSON de ejemplo |
| T-J05 | M2 y M3: ficha completa y botón «Descargar o consultar norma» con su tipo de acceso (RF-02, RF-04) | 3 | D5 | D7 | Código | T-J04 |
| T-J06 | Pruebas de M1–M3 (Vitest), accesibilidad (RNF-07) y RNF-01 | 2 | D7 | D8 | E14 | T-J05 |
| T-J07 | Manual de usuario, sección 2 (M1–M3) | 1 | D8 | D9 | E17 | H3 |
| T-J08 | Verificación de los enlaces de las 14 normas antes de la entrega (4.7) | 0,5 | D9 | D9 | Registro de verificación | Todas las normas |

### 5.3 Andrés · PR + QA (43 h)

| ID | Tarea | Estimación (h) | Inicio | Fin | Producto | Depende de |
| --- | --- | --- | --- | --- | --- | --- |
| T-A01 | Función de cálculo del porcentaje y del estado (4.5, Tabla 4) con sus pruebas unitarias primero | 3 | D2 | D3 | Código, ADR 0002 | — |
| T-A02 | Normas 29110-5-1-1 (2 h) y 5-1-2 con todas las tareas de GP.1–GP.4 e IS.1–IS.6 (6 h) | 8 | D2 | D5 | D03, JSON | Esquema v1.0 |
| T-A03 | Plan de pruebas y casos de prueba | 2 | D3 | D3 | E09 | — |
| T-A04 | M4: organizaciones (RF-05), lista con C/P/NC/NA, evidencias, responsable y fecha (RF-06 a RF-08) | 6 | D4 | D7 | Código | T-R02 |
| T-A05 | M5: porcentajes, estado automático, tablero, brechas, resumen de organización e historial (RF-09 a RF-12, RF-14) | 7 | D5 | D7 | Código | T-A01 |
| T-A06 | Pruebas de integración, consolidación de resultados (E14) e informe de pruebas | 3 | D8 | D9 | E14, E15 | H3 |
| T-A07 | Carga de la evaluación de la organización de ejemplo | 1 | D8 | D8 | Datos para E19 | T-A04 |
| T-A08 | Manual de usuario, secciones 3 y 4 (M4, M5) | 1 | D9 | D9 | E17 | H3 |
| T-A09 | CI con GitHub Actions: Pytest y linter del backend (el frontend se agrega cuando exista el proyecto) | 1,5 | D4 | D5 | `.github/workflows` | — |
| T-A10 | Contrato de evaluaciones en `openapi.yaml` y propuesta de datos para el ER (RF-05 a RF-12, RF-14) | 1,5 | D3 | D4 | API, `equipo/andres/contrato-evaluaciones.md` | T-R02 |
| T-A11 | Verificación de la especificación E05 (lista de la sección 7) y revisión del diseño y del ER (E07) | 1,5 | D4 | D6 | E05 [verificada], comentarios en PR | T-J01, T-R02 |
| T-A12 | SC-01: evaluación del impacto en M5 e implementación del filtro de brechas por proceso y responsable | 1,5 | D6 | D9 | E12, código | T-G07, T-A05 |
| T-A13 | Pruebas E2E con Playwright (CP-E2E-01 a CP-E2E-03) | 2 | D8 | D9 | E14 | H3 |
| T-A14 | Informe técnico, sección de pruebas (`06-pruebas.md`) | 1,5 | D8 | D10 | D01 | T-A06 |
| T-A15 | Revisión de los PR de los demás (comentarios y aprobación) | 2 | D3 | D9 | Comentarios en PR | PR de cada autor |
| T-A16 | Acta de reunión como secretario (según la rotación del E00 §4.2; el GP confirma la reunión) | 0,5 | D6 | D6 | E03 | — |

**Cambios de Andrés a sus estimaciones (2026-12-03).** Las filas T-A01 a T-A08 ya existían y T-A09 a T-A16 son nuevas:
tareas que la matriz del README le asigna y que el plan v0.2 no contaba. Las horas son propuestas del autor.

| Tarea | Antes | Ahora | Motivo |
| --- | --- | --- | --- |
| T-A01 | 2 h | 3 h | Además de la función, el ADR 0002 incluye tres reglas nuevas (agregación, truncado y «No aplica») y 21 casos de cálculo |
| T-A02 | 7 h | 8 h | La 29110-5-1-2 lleva todas las tareas de GP e IS y es de pago; se confirma tras leer la Tabla 7 |
| T-A03 | 1 h | 2 h | El plan es completo y los casos son 32 nuevos, con trazabilidad |
| T-A05 | 6 h | 7 h | Se agregan el resumen de organización y el historial, que no estaban en el esqueleto de la API |
| T-A06 | 2 h | 3 h | Incluye consolidar los resultados de todos (E14), no solo el informe |
| T-A09 a T-A16 | — | 12 h | CI, contrato y ER, verificación de E05 y E07, SC-01, E2E, sección de pruebas del informe, revisión de PR ajenos y acta como secretario |

**Observación de carga.** Con estas tareas la carga de Andrés es de 43 h, es decir 143 % de las 30 h planificadas por persona
y 4,3 h por día hábil, por encima del máximo acordado de 4 h por día (40 h). El GP decide cómo cubrirlo con la acción de la
sección 8 (R6). Orden de recorte propuesto por el autor: dejar los E2E en un solo flujo (T-A13), redactar la sección de
pruebas del informe a partir del E15 (T-A14) y revisar solo los PR que bloquean a otros (T-A15).

**Decisión del GP (2026-12-04).** Se aplica el recorte propuesto por el autor en el PR #8, que se presentó a todo el
equipo: T-A13 con un solo flujo E2E, T-A14 redactada a partir del E15 y T-A15 limitada a los PR que bloquean a
otros. Horas de Andrés tras el recorte: [PENDIENTE: Andrés]. Se registra como AC-01 en E11 y se verifica en el
RA-02 (D6).

### 5.4 Jordy · GP (29 h)

| ID | Tarea | Estimación (h) | Inicio | Fin | Producto | Depende de |
| --- | --- | --- | --- | --- | --- | --- |
| T-G01 | Acta de arranque con los acuerdos de la reunión | 1 | D1 | D1 | E00 | — |
| T-G02 | Esquema JSON v1.0, plantilla de ficha y conversor | 2 | D1 | D1 | Esquema, script | — |
| T-G03 | Revisión del Enunciado con el CL (tabla §8) | 1,5 | D1 | D2 | E01 [revisado] | T-R01 |
| T-G04 | Plan del proyecto v1.0 | 2 | D1 | D2 | E02 | — |
| T-G05 | Tablero de GitHub Projects con una issue por tarea | 1 | D2 | D2 | Tablero | T-G04 |
| T-G06 | Reuniones diarias de 15 min (moderación) | 2 | D1 | D10 | E03 | — |
| T-G07 | Reportes de avance RA-01 a RA-03, acciones correctivas y solicitudes de cambio | 3 | D3 | D9 | E10, E11, E12 | — |
| T-G08 | Respaldos del repositorio (D5 y D10) | 0,5 | D5 | D10 | E13 | — |
| T-G09 | Normas 29110-3-1, 3-2, 5-3 y 5-4: ajustes finales del JSON (borradores hechos antes del D1) | 1 | D2 | D3 | D03, JSON | — |
| T-G10 | Revisión cruzada de las normas de los demás integrantes | 2 | D5 | D6 | Comentarios en PR | Normas de cada autor |
| T-G11 | M6: ruta `/evaluaciones/{id}/reporte` y su contrato en `openapi.yaml` | 1 | D5 | D5 | Código, API | T-R02 |
| T-G12 | M6: exportación a PDF del estado de cada norma, con fecha y responsable (RF-13) | 4 | D6 | D7 | Código | T-A05 |
| T-G13 | M6: botón de exportación en la pantalla de M5 | 1 | D7 | D7 | Código | T-A05 |
| T-G14 | M6: pruebas unitarias y casos de prueba | 1,5 | D8 | D8 | E09, E14 | T-G12 |
| T-G15 | Reporte de la organización de ejemplo generado con M6 | 1 | D9 | D9 | E19 | T-A07 |
| T-G16 | Instalación en otro equipo con el manual técnico (RNF-06) | 1 | D9 | D9 | Acta E03 | T-R06 |
| T-G17 | Consolidación del informe técnico, la carpeta de evidencias y la declaración de IA | 3 | D8 | D10 | D01, D02, D04 | H3 |
| T-G18 | Acta de aceptación | 0,5 | D10 | D10 | E20 | — |

La exportación a hoja de cálculo queda fuera del plan, porque la guía pide «PDF **o** hoja de cálculo» (Tabla 1,
M6). Si sobra tiempo después de H3, se agrega con una solicitud de cambio.

### 5.5 Resumen de la carga

| Integrante | Horas planificadas | % de su capacidad (30 h) | Horas por día hábil |
| --- | --- | --- | --- |
| Ricardo | 24,5 | 82 % | 2,5 |
| Julio | 23 | 77 % | 2,3 |
| Andrés | 43 | 143 % | 4,3 |
| Jordy | 29 | 97 % | 2,9 |
| **Equipo** | **119,5** | **99,6 %** | — |

La carga del GP era la más alta. Con las estimaciones revisadas de Andrés (§5.3) la de Andrés pasa a serlo. Con esas
cifras y las demás sin modificar, el equipo suma 119,5 h (99,6 % de la capacidad). La carga de Andrés supera el máximo
acordado, por lo que se aplica la acción de la sección 8 (R6) como AC-01. La fila del equipo y los totales de §5 y §7 se
recalculan cuando Andrés registre sus horas tras el recorte.

## 6. Calendario e hitos

El calendario usa los cuatro hitos comunes del README.

| Hito | Día | Fecha | Criterio |
| --- | --- | --- | --- |
| H1 Contrato de Fase 0 aprobado | D2 | mar 2026-12-01 | Acta de arranque, ADR 0001/0002, esquema JSON v1.0 y Enunciado [revisado] |
| H2 Requisitos validados | D4 | jue 2026-12-03 | E06 firmado por el CL |
| H3 M1–M5 integrados | D7 | mar 2026-12-08 | Pruebas de integración en verde y las 14 normas cargadas |
| H4 Aceptación | D10 | vie 2026-12-11 | E20 firmado y entrega en Moodle |

### 6.1 Calendario por fase

Las tres fases de la Tabla 8 de la guía (sugerida para tres semanas) se comprimen en dos semanas, en el mismo orden.
Las fichas de normas se trabajan en paralelo con el diseño, porque solo dependen del esquema v1.0.

| Fase (Tabla 8) | Días | Fechas | Actividades | Productos |
| --- | --- | --- | --- | --- |
| Planificación y análisis | D1–D2 | 30-nov a 01-dic | Arranque, Enunciado, plan, esquema JSON, inicio de las fichas | E00, E01, E02, H1 |
| Planificación y análisis | D3–D4 | 02-dic a 03-dic | Especificación y validación de requisitos, plan de pruebas, diseño | E05, E06, E07, E09, H2 |
| Diseño y construcción | D3–D7 | 02-dic a 08-dic | Construcción de M1–M5, carga de las 14 normas, pruebas unitarias | Código, JSON, E14, H3 |
| Pruebas, entrega y cierre | D6–D9 | 07-dic a 10-dic | M6 y M7, integración, organización de ejemplo, manuales, despliegue | E15, E17, E18, E19 |
| Pruebas, entrega y cierre | D10 | 11-dic | Informe, presentación, aceptación y entrega | D01, D04, E20, H4 |

### 6.2 Puntos de control de la gestión

| Día | Fecha | Control | Evidencia |
| --- | --- | --- | --- |
| D3 | mié 02-dic | RA-01; plan v1.0 aprobado; estimaciones corregidas por cada integrante | E10, E02 |
| D5 | vie 04-dic | Las 14 normas en JSON válido (`--validar`); revisión del plan al iniciar la implementación; primer respaldo | E04, E13 |
| D6 | lun 07-dic | RA-02; decisión del CL sobre las solicitudes de cambio | E10, E12 |
| D8 | mié 09-dic | Congelamiento de funcionalidades: después solo se corrigen defectos | Acta E03 |
| D9 | jue 10-dic | RA-03; instalación en otro equipo | E10, E03 |
| D10 | vie 11-dic | Cierre, aceptación y segundo respaldo | E20, E13 |

El RA-01 se emitió el D5 (2026-12-04), dos días después de lo planificado. El estado real de los hitos y de las
tareas está en `reportes-avance/RA-01.md`, y las acciones que derivan de él en E11 (AC-01 a AC-03).

Fecha de entrega en Moodle: [PENDIENTE: AAAA-MM-DD; no publicada al 2026-12-04]. Si es distinta del D10, el GP corre el calendario y lo
registra como cambio del plan.

### 6.3 Trabajo en paralelo y dependencias

Cada integrante trabaja en su propia rama y abre PR hacia `develop`. Las dependencias entre integrantes son pocas
y cada una tiene una forma de no bloquearse:

| Lo que se necesita | Quién lo entrega | Cuándo | Quién lo usa | Mientras tanto |
| --- | --- | --- | --- | --- |
| Esquema JSON v1.0 | Jordy | D1 | Todos (fichas), Ricardo (carga a la BD), Julio (M1, M2) | — (ya está) |
| Enunciado del trabajo | Ricardo | D1–D2 | Jordy (revisión), Julio (E05) | Los RF y RNF están en las secciones 4.3 y 4.4 de la guía |
| Contrato `openapi.yaml` y modelo ER | Ricardo | D3 | Julio, Andrés, Jordy | Leer directamente los JSON de `contenido/normas/` y usar datos simulados |
| Función de cálculo | Andrés | D3 | M5 (Andrés), M6 (Jordy) | Pruebas con valores de ejemplo de la Tabla 4 |
| Evaluaciones guardadas (M4, M5) | Andrés | D7 | M6 (Jordy) | Datos simulados de una evaluación |
| Fichas en JSON | Cada autor | D5 | M1, M2 (Julio) | Las 4 fichas de Jordy ya están como ejemplo |

Para que las ramas se integren sin conflictos:

- El esquema y el conversor se fusionan primero (rama `docs/jordy-arranque`), porque los usan todos. El orden
  completo de integración está en `equipo/jordy/coordinacion-integracion.md`.
- Cada autor edita solo sus archivos de `contenido/normas/` (README de esa carpeta).
- Antes de cada PR se ejecuta `python scripts/fichas/ficha_md_a_json.py --validar`.

## 7. Recursos

Los recursos del proyecto se agrupan en humanos, tecnológicos, de infraestructura y de tiempo. Por ser un proyecto
académico no hay presupuesto monetario: todas las herramientas son gratuitas o tienen licencia académica.

| Recurso | Aplicación en ISO-Guía 29110 |
| --- | --- |
| Humanos | 4 integrantes con los roles de la sección 4: de 2 a 4 h por día hábil cada uno (se planifica con 3 h/día, unas 15 h/semana). El CL simulado (Ricardo) dedica además tiempo a revisar y validar |
| Herramientas | GitHub (repositorio, Projects, Actions), React + Vite, FastAPI, SQLAlchemy, SQLite, Recharts, Pytest, Vitest, Playwright, VS Code |
| Infraestructura de despliegue | [PENDIENTE: plataforma acordada en el acta E00 (acuerdo 3)] |
| Fuentes de información | Fichas oficiales del catálogo de ISO (la descarga gratuita, cuando existe, está en la tienda de ISO), las referencias de la guía (ISO/IEC 2024a, 2024b, 2025a, 2025b; Laporte, 2016) y, si existe, la copia institucional de la universidad (4.7) |
| Tiempo | 2 semanas: D1 (2026-11-30) a D10 (2026-12-11); reunión diaria de 15 min y seguimiento en D3, D6 y D9 |

La capacidad del equipo se calcula con la fórmula *integrantes × semanas × horas por semana*. Con 2 semanas, la
capacidad es 4 × 2 × 15 = 120 horas-persona. El total estimado (119,5 h, sección 5.5) es el 99,6 % de esa capacidad,
así que el margen para corregir defectos y atender cambios queda en 0,5 h. El recorte de AC-01 lo recupera en parte;
el margen definitivo se calcula cuando Andrés registre sus horas.

## 8. Riesgos

La siguiente tabla mantiene los riesgos de la plantilla y agrega los que se identificaron al analizar la guía y el
doble rol del CL.

| ID | Riesgo | Prob. | Impacto | Mitigación | Responsable |
| --- | --- | --- | --- | --- | --- |
| R1 | Subestimar la carga de contenido de normas | Alta | Alto | Reparto por persona desde la semana 1 | Jordy |
| R2 | Integración tardía frontend/backend | Media | Alto | Contrato OpenAPI y mocks desde Fase 0 | Ricardo |
| R3 | Enlaces oficiales cambian | Media | Medio | Script de verificación + log fechado | Julio |
| R4 | Commits desbalanceados | Media | Alto | Cada uno documenta y programa en su carpeta | Jordy |
| R5 | Falla del despliegue al final | Media | Alto | Desplegar desde la semana 2 | Ricardo |
| R6 | El plazo de 2 semanas no alcanza para todo el alcance | Alta | Alto | Priorizar M1–M5 (indispensables); M6 solo en PDF; recortar M6/M7 primero | Jordy |
| R7 | Conflicto del doble rol de Ricardo (LT y CL) | Media | Medio | Ricardo firma como «CL (simulado)». Las SC las implementa el dueño del módulo, nunca el CL. Otra persona verifica lo que Ricardo construye | Jordy |
| R8 | Contenido de normas copiado o sin cita (anula el criterio de la rúbrica) | Media | Alto | Paráfrasis propia, revisión cruzada de cada norma antes del merge, cita APA 7 obligatoria | Autor de cada norma |
| R9 | No poder leer normas de pago para redactar las fichas | Alta | Medio | Usar las páginas oficiales del catálogo ISO, documentos gratuitos, fuentes secundarias citadas y el acceso institucional si existe | Autor de cada norma |
| R10 | Librerías de exportación con dependencias nativas que fallan en otro equipo (RNF-06) | Media | Medio | Elegir librerías de Python puro en el ADR 0003 y probar la instalación en limpio | Jordy |

Cada reporte de avance revisa la probabilidad y el impacto de cada riesgo. Si un riesgo ocurre, se registra una
acción correctiva en E11.

## 9. Estrategia de control de versiones *(redacta Ricardo)*
- Ramas: `main` (entregable, protegida), `develop` (integración), `feature/*`, `change/SC-NN-*`, `docs/*`.
- Todo cambio entra por PR con 1 revisión y CI en verde. Convención de commits en CONTRIBUTING.md.
- Versiones: tags `v0.x` por hito, `v1.0` en la entrega.

**Aporte Ricardo (LT), 2026-12-05, pendiente de revisión del GP:**

- Crear cada rama desde origin/develop actualizado; un PR por tarea, con autor, requisitos, evidencia y revisor.
- Antes de integrar, actualizar la rama con develop y resolver conflictos conservando aportes de todos;
  revisar especialmente D02, E08 y casos, que tienen cambios concurrentes. No copiar una plantilla sobre
  una versión aprobada. Repetir comprobaciones afectadas por la resolución.
- Exigir revisión de otra persona y comprobaciones disponibles. Si CI aún no existe, registrar comandos
  y resultados manuales en el PR; no afirmar CI verde. Andrés configura el workflow según su tarea.
- La protección de ramas se verificará en GitHub: esta sección define política, no acredita una configuración.
- Etiquetar únicamente versiones verificadas tras el hito. No emitir v1.0 por calendario sin aceptación.
- Respaldos: Ricardo ejecuta tag/archivo y Jordy registra ubicación, fecha y restauración en E13.
  No se declara respaldo ejecutado sin evidencia. Mantener secretos y evidencias privadas fuera de Git.


## 10. Respaldo del repositorio
Respaldo semanal (tag + zip del repositorio en almacenamiento externo). Registro en `respaldos.md` (E13).

## 11. Instrucciones de entrega
Ver E01 §6.

## 12. Gestión de cambios
Procedimiento en `cambios/README.md`.

## 13. Seguimiento y control
Reporte de avance cada 3 días (E10), comparación real contra plan y acciones correctivas (E11).

El seguimiento corresponde a GP.2 (ejecución del plan) y el control a GP.3 (evaluación y control). Se apoya en tres
mecanismos:

| Mecanismo | Frecuencia | Qué se revisa | Evidencia |
| --- | --- | --- | --- |
| Reunión diaria | Lunes a viernes, 15 min | Avance, plan inmediato y bloqueos | Bitácoras, issues de bloqueo |
| Reunión de seguimiento + reporte de avance | Cada 3 días (D3, D6, D9) | Avance real contra el plan, riesgos y cambios en curso | E03, E10 |
| Revisión de calidad | En cada PR | Revisión de otra persona, CI en verde, lista de documentación | PR aprobados |

### 13.1 Indicadores

Estos indicadores se calculan en cada reporte de avance con datos de GitHub Projects, de las bitácoras y de la CI.

| Indicador | Cálculo | Umbral de alerta |
| --- | --- | --- |
| Avance de tareas | Tareas cerradas / tareas planificadas hasta la fecha × 100 | Menos del 80 % |
| Desviación de esfuerzo | (Horas reales − horas estimadas) / horas estimadas × 100, por integrante | Más del ±20 % |
| Normas cargadas (Tabla 6) | Normas con ficha completa, al menos 5 ítems y revisión cruzada / 14 | Por debajo de lo planificado en la sección 5 |
| Estado de la CI | Ejecuciones en rojo en `develop` | Rojo por más de 1 día |
| Cambios abiertos | SC en estado «propuesta» o «evaluada» | Más de 2 días sin decisión |

### 13.2 Acciones correctivas

Si un indicador pasa su umbral, el GP abre una acción correctiva (AC-NN) en E11, con la causa, la acción, el
responsable, la fecha límite y cómo se verificará. Puede ser reasignar tareas, reducir el alcance según R6 o pedir
apoyo de otro integrante. El siguiente reporte de avance comprueba si la acción se cumplió. Si la acción cambia el
alcance, el calendario o un entregable, se abre una solicitud de cambio y el plan sube de versión.

## 14. (Opcional) Correspondencia PDCA ↔ Perfil Básico

La guía no pide un plan PDCA aparte, porque el ciclo ya está dentro del Perfil Básico. Esta tabla muestra la
correspondencia para justificarlo en el informe.

| PDCA | Perfil Básico | Evidencia |
| --- | --- | --- |
| Planificar | GP.1 Planificación | E01, E02 |
| Hacer | GP.2 Ejecución del plan + IS.1–IS.6 | E03–E09, E14, código |
| Verificar | GP.3 Evaluación y control | E10, E15 |
| Actuar | Acciones correctivas, cambios, GP.4 Cierre | E11, E12, E20 |

En este proyecto, el ciclo se repite en cada período de seguimiento de 3 días:

| Fase | Qué hace el equipo en cada ciclo |
| --- | --- |
| Planificar | Se priorizan las issues del período en GitHub Projects según el plan |
| Hacer | Cada integrante trabaja en su rama y abre PR con código y documentación |
| Verificar | El reporte de avance compara lo real con lo planificado y revisa la CI y los indicadores de 13.1 |
| Actuar | Se registran acciones correctivas (E11) o solicitudes de cambio (E12), y se ajusta el plan |

## 15. Firmas

| Rol | Nombre | Firma / aprobación (PR o comentario) | Fecha |
| --- | --- | --- | --- |
| GP | Jordy | Plan validado y consolidado al cierre (v1.0) | 2026-12-09 |
| CL (simulado) | Ricardo | Aprobado conforme a E01 v1.0 y cierre de hitos H1–H4 | 2026-12-09 |
