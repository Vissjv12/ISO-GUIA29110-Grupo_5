**Universidad de las Fuerzas Armadas «ESPE»**

Matriz – Sangolquí

**CARRERA:** Ingeniería de Software

**MATERIA:** Aseguramiento de la Calidad del Software

**TEMA:** Proyecto «ISO-Guía 29110» · Lista de revisión del Enunciado del trabajo (apoyo a E01)

**NRC:** 36844

| Integrantes | | | |
| --- | --- | --- | --- |
| Jordy Viscaino | Andrés Cedeño | Ricardo Lainez | Julio Blacio |

**Profesor:** Diego Leonardo Gamboa Safla

**Fecha:** 2026-11-30

---

# Lista de revisión del Enunciado del trabajo (GP.1)

> **Actividad académica simulada.** El rol de cliente (CL) lo representa un integrante del equipo (Ricardo), según lo indicado por el docente.

| Campo | Valor |
| --- | --- |
| Documento revisado | E01 · Enunciado del trabajo v0.2 del 2026-11-30 (rama `docs/ricardo-arranque`, PR #2), emitido por Ricardo como CL |
| Revisa | Jordy (GP), junto con el CL |
| Uso | Herramienta de trabajo del GP. La evidencia oficial es la tabla §8 de E01 |
| Base en la guía | Tabla 7, GP.1: «Se revisó el Enunciado del trabajo y se definieron con el cliente las instrucciones de entrega» |

---

## Índice

1. Cómo usar esta lista
2. Identificación del documento
3. Alcance: sistema y módulos
4. Alcance: contenido mínimo de normas
5. Entregables
6. Restricciones
7. Instrucciones de entrega
8. Criterios de aceptación
9. Cierre de la revisión

## 1. Cómo usar esta lista

Cada punto se compara con la sección de la guía del docente que se indica en la columna «Guía». El Enunciado no debe
pedir menos de lo que pide la guía y tampoco agregar alcance que la guía no pide. Para cada punto se marca **Sí**,
**Parcial** o **No**. Si la respuesta es Parcial o No, se copia la observación en la tabla §8 de E01, con la fecha,
y el CL responde en su columna.

## 2. Identificación del documento

| ID | Verificar | Guía | Sí / Parcial / No | Si falta, anotar en §8 |
| --- | --- | --- | --- | --- |
| C1 | Tiene la leyenda de actividad académica simulada que identifica a Ricardo como CL | Decisión del docente (README §1) | Sí
| C2 | La tabla de control tiene versión y fecha real de emisión | Tabla 7, GP.1 | Sí
| C3 | La descripción del producto coincide con el objetivo general: información de cada parte de la familia, acceso al documento oficial y listas de verificación para el estado de aplicación | 2.1 | Sí

## 3. Alcance: sistema y módulos

| ID | Verificar | Guía | Sí / Parcial / No | Si falta, anotar en §8 |
| --- | --- | --- | --- | --- |
| A1 | Es una aplicación web, subida a GitHub con toda la documentación y un README de uso | 4.1 | Parcial: dice aplicación web; falta GitHub con documentación y README de uso
| A2 | Es extensible: se pueden registrar otras familias de normas (por ejemplo, ISO 9001 o ISO/IEC 25010) desde la administración, sin modificar el código | 4.1 | Sí (§3)
| A3 | Incluye los módulos M1 a M7 con sus funciones mínimas e indica que M1–M5 son indispensables y que M6–M7 completan la calificación máxima | 4.2, Tabla 1 y su nota | Sí (§3)
| A4 | Hace referencia a RF-01…RF-15 con su prioridad y a RNF-01…RNF-07 con su criterio de aceptación | 4.3, 4.4, Tablas 2 y 3 | Sí (§3)
| A5 | Incluye la fórmula de cumplimiento y los cinco estados de aplicación | 4.5, Tabla 4 | Parcial: §7 cita la fórmula de 4.5; no nombra los cinco estados de la Tabla 4
| A6 | Considera el modelo de datos mínimo: familia, norma, apartado, ítem, organización, evaluación, respuesta, evidencia y usuario | 4.6, Tabla 5 | No: no hace referencia a las entidades de la Tabla 5
| A7 | Incluye la evaluación de una organización de ejemplo, cuyo reporte genera el propio sistema | Tabla 8 (sem. 3), Tabla 9 (entregable 6) | Parcial: §4 incluye el reporte; la organización de ejemplo sigue sin definir (§7.1)
| A8 | «Fuera del alcance» solo contiene lo que la guía excluye: redistribuir documentos de pago y emitir dictámenes de certificación | 4.7, nota de la Tabla 4 | Sí (§3, con dos exclusiones coherentes con 4.7 y la Tabla 4)
| A9 | El acceso es con usuario y contraseña cifrada y roles de administrador, evaluador y consultor | RNF-03, Tabla 1 (M7) | Parcial: §7 exige hash y permisos; no nombra los tres roles de M7

> **Nota del GP.** El punto A9 define el tipo de acceso que pide la guía: usuario y contraseña cifrada. Por eso la
> SC-02 (inicio de sesión con Google), que está prevista en el README, se puede evaluar después como un cambio que no
> está en el alcance acordado.

## 4. Alcance: contenido mínimo de normas

| ID | Verificar | Guía | Sí / Parcial / No | Si falta, anotar en §8 |
| --- | --- | --- | --- | --- |
| N1 | Incluye, como mínimo, todas las partes de la Tabla 6 con la edición que indica la guía | 5, Tabla 6 | Sí (§3, §7)
| N2 | Cada ficha muestra: código, título, edición vigente, propósito, introducción, audiencia, perfiles relacionados, contenido principal y normas vinculadas | Tabla 1 (M2) | Sí (§7)
| N3 | La introducción de cada ficha se redacta a partir de fuentes oficiales, con paráfrasis propia y cita; no se acepta la copia textual | 5, RF-02 | Sí (§5)
| N4 | Las partes se agrupan por tipo: visión general, perfiles, evaluación y certificación, y guías | RF-01 | Parcial: remite a RF-01, pero no nombra los cuatro grupos
| N5 | Cada parte tiene su propia lista de verificación de al menos 5 ítems. En las guías, los ítems salen de las tareas de cada actividad; en visión general, vocabulario y certificación, verifican que la organización conoce y prepara lo que la parte establece | 6 | Parcial: exige 5 ítems; falta el criterio de la sección 6 para formularlos
| N6 | La lista de la 29110-5-1-2 parte de la Tabla 7 y se completa con todas las tareas de la norma | 6, Tabla 7 | Sí (§3, §7)
| N7 | Cada ficha tiene el botón «Descargar o consultar norma» con su tipo de acceso (gratuito, pago o institucional), y los enlaces se verifican antes de la entrega | 4.7, RF-04, Tabla 6 (columna Acceso) | Sí (§3, §7)

## 5. Entregables

| ID | Verificar | Guía | Sí / Parcial / No | Si falta, anotar en §8 |
| --- | --- | --- | --- | --- |
| B1 | Están los 7 entregables de la Tabla 9 | Tabla 9 | Sí (§4)
| B2 | Cada entregable indica su formato: enlace al repositorio; URL o instalador; PDF APA 7; PDF o carpeta comprimida; PDF; PDF u hoja de cálculo; exposición | Tabla 9 | Sí (§4)
| B3 | El sistema se entrega con un usuario de prueba para el docente | Tabla 9 (entregable 2) | Sí (§4)
| B4 | El informe técnico tiene introducción, requisitos, arquitectura, modelo de datos, justificación tecnológica y pruebas | Tabla 9 (entregable 3) | No: no lista las secciones del informe técnico
| B5 | La carpeta de evidencias tiene enunciado, plan, actas, solicitudes de cambio, informe de pruebas y acta de aceptación | Tabla 9 (entregable 4) | Sí (§4)

## 6. Restricciones

| ID | Verificar | Guía | Sí / Parcial / No | Si falta, anotar en §8 |
| --- | --- | --- | --- | --- |
| D1 | El lenguaje es libre, pero se justifica en el informe técnico | 4.1 | Sí (§5)
| D2 | La arquitectura separa al menos presentación, lógica de negocio y datos | 4.8 | Sí (§5)
| D3 | El contenido de las normas y las listas va en BD o en JSON/YAML, para que el docente lo corrija sin recompilar | 4.8 | Sí (§5)
| D4 | El botón de descarga no guarda ni redistribuye documentos de pago | 4.7 | Sí (§3)
| D5 | Se declara el uso de herramientas de IA en el informe | 10 | No: no menciona la declaración de uso de IA
| D6 | Cada integrante demuestra su aporte con commits y con su participación en la exposición | 10 | Sí (§4, §7)
| D7 | El plazo se completa con la fecha de Moodle y el calendario sigue las fases de la Tabla 8 | Portada («Según Plataforma Moodle»), Tabla 8 | Parcial: dos semanas sí; delega el calendario al E02, que ya existe (v0.2)
| D8 | El proyecto se gestiona con el Perfil Básico (ciclo predictivo o ágil) | 7 | Parcial: menciona evidencias del Perfil Básico, no que el proyecto se gestiona con él
| D9 | El equipo tiene 4 integrantes, aunque la guía dice 3, y el docente autorizó el CL simulado | Portada (modalidad) | Sí (§1 y leyenda)

## 7. Instrucciones de entrega

El ítem GP.1 pide definir las instrucciones de entrega con el cliente. La guía fija tres cosas: el medio (Moodle),
el formato de cada entregable (Tabla 9) y el formato de los documentos (sección 10).

| ID | Verificar | Guía | Sí / Parcial / No | Si falta, anotar en §8 |
| --- | --- | --- | --- | --- |
| E1 | La entrega se hace por Moodle, con la fecha que indique la plataforma | Portada | Parcial: Moodle sí; la fecha sigue pendiente
| E2 | El docente tiene acceso al repositorio y al sistema (enlaces y usuario de prueba) | Tabla 9 (entregables 1 y 2) | Sí (§4, §6)
| E3 | Los documentos siguen APA 7: Times New Roman 12, interlineado 1,5 y sangría de 1,27 cm | 10 | Sí (§6)
| E4 | La presentación y demostración en vivo dura 10 minutos | Tabla 9 (entregable 7) | Sí (§4, §6)

## 8. Criterios de aceptación

Los criterios deben poder comprobarse. La guía ya da dos fuentes medibles: la columna «Excelente» de la rúbrica
(Tabla 10) y los criterios de los RNF (Tabla 3).

| ID | Verificar | Guía | Sí / Parcial / No | Si falta, anotar en §8 |
| --- | --- | --- | --- | --- |
| F1 | M1 y M2: todas las partes de la Tabla 6, con información coherente, citada y con paráfrasis propia | Tabla 10 | Sí (§5, §7)
| F2 | M3: el botón funciona en cada norma, con enlaces verificados y tipo de acceso indicado | Tabla 10 | Sí (§7)
| F3 | M4: ítems completos por norma, cuatro valores de respuesta y evidencias adjuntas | Tabla 10 | Sí (§7)
| F4 | M5: cálculo correcto según la fórmula, estados automáticos y gráficos claros | Tabla 10, 4.5 | Parcial: fórmula y estados sí; faltan los gráficos de M5
| F5 | M6 y M7: exporta reportes y gestiona contenido y usuarios por rol | Tabla 10 | Sí (§7)
| F6 | Se cumplen los criterios de RNF-01 a RNF-07 (menos de 3 clics, persistencia, contraseña cifrada, menos de 2 s, README, instalación en otro equipo, accesibilidad) | Tabla 3 | Parcial: cubre RNF-01 a 04 y 06; faltan RNF-05 y RNF-07
| F7 | El cliente firma el acta de aceptación al cierre | Tabla 7, GP.4 | Parcial: §4 menciona la aceptación; falta el acta firmada por el CL

## 9. Cierre de la revisión

Cuando todos los puntos están en «Sí», o tienen una respuesta del CL en la tabla §8, se cierra la revisión.

1. El CL corrige el Enunciado o justifica cada observación en la tabla §8.
2. El E01 pasa a «[revisado]», cambia de versión y se agrega una fila al historial.
3. El CL y el GP aprueban el PR.
4. El Plan del proyecto (E02 §1) hace referencia a esa versión.

Resumen de la revisión del E01 v0.2 (2026-11-30): **29 Sí, 12 Parcial y 3 No** de 44 puntos. Las 15 respuestas Parcial o No se agrupan en las 12 observaciones de la sección 10. Fecha de cierre: [PENDIENTE: cuando el CL responda en E01 §8].

## 10. Observaciones para la tabla §8 del E01

Se copian en la tabla §8 del E01 (PR #2). El CL responde en la tercera columna: acepta y corrige, o justifica por qué
no aplica. Cuando todas tengan respuesta, el E01 pasa a la versión [revisada] (hito H1, D2).

| Fecha | Observación del GP | Respuesta / acuerdo del CL |
| --- | --- | --- |
| 2026-11-30 | O1 [§3, §5] Indicar que el sistema se publica en GitHub con toda la documentación y un README de uso (4.1). (A1) | |
| 2026-11-30 | O2 [§7] Nombrar los cinco estados de la Tabla 4 y que M5 los asigna automáticamente y los muestra con gráficos de avance (4.5; Tabla 10, M5). (A5, F4) | |
| 2026-11-30 | O3 [§5] Hacer referencia al modelo de datos mínimo de la Tabla 5; las ampliaciones, como RF-16, se justifican en el ER (4.6). (A6) | |
| 2026-11-30 | O4 [§1 o §4] Definir la organización de ejemplo del entregable 6: nombre ficticio, número de personas y perfil objetivo (RF-05). (A7) | |
| 2026-11-30 | O5 [§7] Nombrar los tres roles de M7: administrador, evaluador y consultor (Tabla 1; RNF-03). (A9) | |
| 2026-11-30 | O6 [§3] Nombrar los cuatro grupos de RF-01 y el criterio de la sección 6 para los ítems: en las guías salen de las tareas; en visión general, vocabulario, perfiles y certificación verifican que la organización conoce y prepara lo que la parte establece. Coincide con el campo `tipo_lista` del esquema v1.0. (N4, N5) | |
| 2026-11-30 | O7 [§4] Listar las secciones del informe técnico: introducción, requisitos, arquitectura, modelo de datos, justificación tecnológica y pruebas (Tabla 9, entregable 3). (B4) | |
| 2026-11-30 | O8 [§5] Agregar que el uso de herramientas de IA se declara en el informe (sección 10); el registro ya existe en `docs/informe/declaracion-ia.md`. (D5) | |
| 2026-11-30 | O9 [§5, §6, §7.1] Hacer referencia al calendario del E02 v0.2: D1 lunes 2026-11-30 a D10 viernes 2026-12-11, hitos H1 (D2), H2 (D4), H3 (D7) y H4 (D10). En §7.1, dar por atendidos el calendario y las horas (acuerdo 8 del E00); solo queda pendiente la fecha de Moodle. (D7, E1) | |
| 2026-11-30 | O10 [§5] Indicar que el proyecto se gestiona aplicando el Perfil Básico de ISO/IEC 29110 y con qué ciclo de vida (predictivo o ágil) (sección 7). (D8) | |
| 2026-11-30 | O11 [§7] Completar los criterios con RNF-05 (README, instalación y comentarios) y RNF-07 (contraste, texto alternativo y teclado) de la Tabla 3. (F6) | |
| 2026-11-30 | O12 [§7] Indicar que la aceptación se formaliza con el acta de aceptación E20 firmada por el CL (Tabla 7, GP.4). (F7) | |
| 2026-11-30 | Respuesta del GP a §3: se confirma M6 solo en PDF (E02 v0.2 §5.4; ADR 0003). Se acepta RF-16 dentro del alcance; está en la tarea T-R05 del E02. | |
