# E01 · Enunciado del trabajo

> **Actividad académica simulada.** El rol de cliente (CL) lo representa un integrante del equipo (Ricardo), según lo indicado por el docente.

| Campo | Valor |
| --- | --- |
| ID | E01 |
| Versión | 1.0 [revisado] |
| Elabora | Ricardo (CL simulado) emite la v0 |
| Revisa | Jordy (GP) con el CL |
| Aprueba | Ricardo (CL simulado), después de la revisión del GP |
| Estado | Revisado por el GP y aprobado por el CL (simulado); PR #2 aprobado y fusionado el 2026-12-04 |
| Fecha | 2026-12-01 |
| Base en la guía | Tabla 7 (GP, primer ítem: Enunciado del trabajo [revisado]); Tablas 8 y 9 |

**Historial de versiones**

| Versión | Fecha | Autor | Cambio |
| --- | --- | --- | --- |
| 0.1 | AAAA-MM-DD | | Creación |
| 0.2 | 2026-11-30 | Ricardo (CL simulado) | Enunciado v0: alcance, entregables, aceptación y pendientes para el GP |
| 0.3 | 2026-12-01 | Ricardo (CL simulado) | Corrección de O1–O12 del GP y respuestas en §8; incorporación de la planificación E02 v0.2 y del alcance M6 PDF; ajuste de redacción formal |
| 1.0 | 2026-12-01 | Ricardo (CL simulado) | Aceptación expresa de E01 en el chat de trabajo: «si acepto el E01»; publicación de la versión [revisado] para aprobación del PR por el GP |

---


> Primer documento del proyecto. El CL emite la v0 (día 1); el GP la revisa con el CL y se publica la versión
> **[revisada]** (día 2). Cualquier cambio posterior pasa por una solicitud de cambio (docs/gestion/cambios/).

## 1. Cliente y organización
- Organización cliente y de ejemplo (ficticia): SoftAndes S.A.S., con un equipo de 4 personas y perfil
  objetivo Básico. Se define como dato de demostración para E19; no representa una evaluación ya realizada.
  El GP incorpora esta definición a E00; Andrés la utilizará al cargar la evaluación de ejemplo.
- Representante (CL simulado): Ricardo
- Proveedor: equipo de desarrollo (Julio, Andrés, Jordy, Ricardo como LT)

## 2. Descripción del producto
Aplicación web «ISO-Guía 29110»: biblioteca digital de la familia ISO/IEC 29110, acceso a los documentos
oficiales, listas de verificación por norma y tablero del estado de aplicación en una organización.

## 3. Alcance
**Dentro del alcance**
- Módulos M1 a M7 (Tabla 1 de la guía); M1–M5 indispensables.
- Repositorio GitHub del equipo con código, documentación y README de instalación y uso:
  https://github.com/Vissjv12/ISO-GUIA29110-Grupo_5.
- Biblioteca agrupada en los cuatro tipos de RF-01: visión general, perfiles, evaluación y certificación,
  y guías. Las etiquetas de otras familias se registran como contenido, sin fijarlas en el código.
- Todas las partes de la Tabla 6 cargadas con ficha y lista de verificación (≥ 5 ítems; 5-1-2 completa).
- En las guías de gestión e ingeniería, los ítems se derivan de las tareas de cada actividad; en visión
  general, vocabulario y certificación comprueban que la organización conoce y prepara lo establecido
  (§6). Para perfiles y evaluación se aplica el criterio `conoce_prepara` definido por el GP en el
  esquema v1.0. Se conserva la distinción `tipo_lista` sin atribuir ese campo técnico a la guía.
- Administración de familias de normas implementada (registrar otra familia sin modificar el código).
- RF-01 a RF-15 de la Tabla 2 y RNF-01 a RNF-07 de la Tabla 3.
- RF-16 del equipo: seleccionar y cambiar la familia activa. Hace verificable la extensibilidad de §4.1;
  no es un código de requisito de la Tabla 2 del docente.

**Orden de construcción propuesto**
- Priorizar la integración de M1–M5, indispensables según la nota de la Tabla 1.
- Diseñar desde el inicio la persistencia, los roles y la relación familia–contenido para no bloquear M1–M5.
- Completar M6 y M7 para la calificación máxima; su menor prioridad de construcción no los elimina del alcance.
- M6 exporta solo a PDF, conforme a la respuesta del GP al PR #2 y E02 v0.2 §5.4.
  RF-13 y la Tabla 9 permiten PDF u hoja de cálculo; añadir hoja de cálculo requerirá evaluar un cambio.

**Fuera del alcance**
- Redistribuir documentos ISO de pago.
- Certificación real de organizaciones (los estados son una convención académica).
- Procesar pagos o vender normas; el acceso se limita a fuentes oficiales o institucionales autorizadas.
- Garantizar que una autoevaluación equivalga a una certificación o auditoría acreditada.

## 4. Entregables (Tabla 9)
1. Repositorio Git con commits de los cuatro integrantes.
2. Sistema funcional instalado o desplegado, con usuario de prueba para el docente (Tabla 9).
   El README del equipo propone despliegue web; URL y alojamiento quedan por acordar.
3. Informe técnico en PDF, APA 7: introducción, requisitos, arquitectura, modelo de datos,
   justificación tecnológica y pruebas.
4. Evidencias del Perfil Básico: enunciado revisado, plan, actas, cambios, pruebas y aceptación;
   entrega en PDF o carpeta comprimida según la Tabla 9.
5. Manual de usuario y manual técnico de instalación en PDF.
6. Reporte de evaluación de SoftAndes S.A.S. (§1), generado por el propio sistema en PDF, conforme
   al formato elegido por el equipo entre las alternativas de la Tabla 9.
7. Presentación y demostración de 10 minutos.

## 5. Restricciones
- Aplicación web; lenguaje libre, justificado en el informe; arquitectura de al menos 3 capas.
- El diseño cubrirá las entidades mínimas de la Tabla 5: familia, norma, apartado, ítem, organización
  o proyecto, evaluación, respuesta, evidencia y usuario. Sus atributos y relaciones se detallarán en E07.
  Toda ampliación para soportar familias, roles o historial se justificará en el modelo ER.
- Contenido de normas en BD o JSON/YAML, editable sin recompilar.
- Paráfrasis propia y cita APA 7; solo enlaces a fuentes oficiales o institucionales.
- Gestión del proyecto mediante el Perfil Básico de ISO/IEC 29110 (§7). Para esta propuesta se adopta
  un ciclo de vida ágil incremental, con entregas por PR y revisión por hitos; el GP registrará la
  elección en E00/E02. No implica que se hayan realizado ceremonias ni aprobado todos los contratos.
- El uso de IA se declara en el informe, identificando las partes asistidas; registro continuo en
  `docs/informe/declaracion-ia.md` (§10 de la guía).
- Duración: dos semanas. El calendario de referencia ya está elaborado por el GP en E02 v0.2:
  D1 2026-11-30 a D10 2026-12-11, con H1 el D2 (2026-12-01), H2 el D4 (2026-12-03),
  H3 el D7 (2026-12-08) y H4 el D10 (2026-12-11). La Tabla 8 se comprime en dos semanas.
- E00 acuerdo 8 registra dedicación de 2–4 h por día hábil; E02 planifica con 3 h/día (30 h por persona)
  y estima 24,5 h para Ricardo. Se reconoce que el GP ya aportó calendario y estimaciones; las horas
  son una base de planificación, no horas reales ejecutadas ni una aprobación final del plan.
- Fecha exacta de entrega: pendiente de Moodle. El D10 es la fecha del plan y no una fecha oficial del
  docente; el GP ajustará el calendario si Moodle indica otra fecha.
- Stack propuesto, todavía sujeto al contrato de Fase 0: React + Vite, FastAPI, SQLAlchemy y SQLite;
  justificación en ADR 0001. Las herramientas no son una imposición de la guía.

## 6. Instrucciones de entrega
- Medio: Moodle, conforme a lo que habilite el docente; confirmar los campos de carga y la fecha.
- Preparar la entrega para el D10 del calendario E02 v0.2; comprobar la fecha Moodle antes de cerrar
  la entrega. La fecha de cierre interno no sustituye el plazo oficial.
- Adjuntar los enlaces al repositorio y al sistema o instalador, el informe técnico, las evidencias,
  los manuales y el reporte de ejemplo. Preparar la exposición de 10 minutos.
- Formato de documentos: APA 7, Times New Roman 12, interlineado 1,5, sangría 1,27 cm.

## 7. Criterios generales de aceptación
- M1–M5 funcionan integrados: navegar biblioteca y fichas, abrir fuente oficial, registrar una organización,
  responder C/P/NC/NA con evidencias y consultar porcentajes, estados y brechas.
- Las 14 partes de la Tabla 6 tienen ficha con los campos de M2, fuentes y enlace con tipo de acceso
  verificado. Cada parte tiene al menos cinco ítems; 29110-5-1-2 cubre todas las tareas GP e IS (§6).
- El cálculo respeta la fórmula de §4.5: cumplimiento (%) = (C + 0,5 × P) / (T − NA) × 100.
  M5 asigna automáticamente los cinco estados de la Tabla 4: No iniciado, En inicio, En progreso,
  Casi conforme y Conforme, y presenta indicadores y gráficos de avance por norma y organización.
  Los casos no definidos y los límites decimales requieren el
  acuerdo del CL y QA en ADR 0002; ese ADR sigue propuesto, no aprobado por este Enunciado.
- Se conservan las evaluaciones tras cerrar y abrir; la ficha y lista cargan en menos de dos segundos
  en el equipo de laboratorio; marcar un ítem desde la ficha requiere como máximo dos clics.
- El acceso utiliza usuario y contraseña almacenada mediante hash. Los permisos de administrador,
  evaluador y consultor se comprueban en el backend (M7 y RNF-03).
- M6 genera el reporte y M7 administra contenido y usuarios por rol. Se demuestra el alta de otra familia
  (por ejemplo ISO/IEC 25010) y su consulta sin modificar código, con datos de prueba identificados.
- El sistema se instala en otro equipo siguiendo el manual técnico y cuenta con usuario de prueba.
- RNF-05: código versionado en GitHub, README con instrucciones de instalación y uso, y comentarios
  en los módulos principales. RNF-07: contraste legible, texto alternativo en imágenes informativas
  y navegación básica con teclado; los resultados se documentarán en las pruebas correspondientes.
- Se entregan los siete productos de §4 y las evidencias de revisión, pruebas y participación individual.
- La aceptación al cierre se formaliza con E20, acta de aceptación firmada por Ricardo como
  CL (simulado), tras revisar los entregables y las pruebas. No se firma en esta etapa.

Estos son criterios propuestos para revisión. La especificación E05 detalla los escenarios; Andrés verifica
antes de la validación del CL en E06. Este documento no afirma que ya se ejecutaron o aprobaron pruebas.

## 7.1 Estado de las dependencias tras la revisión del GP
| Tema | Estado al 2026-12-01 | Responsable / siguiente evidencia |
| --- | --- | --- |
| Calendario, dedicación y estimaciones | Aportados en E00 acuerdo 8 y E02 v0.2; PR #4 fusionado en `develop` (`e157848`) e incorporado a esta rama | Cada integrante revisa sus estimaciones; sigue pendiente la aprobación final del plan |
| Fecha oficial Moodle | Pendiente; no debe confundirse con el D10 | Jordy registra fecha y ajuste si procede |
| Organización de ejemplo | Definida en §1 para la demostración | Jordy actualiza E00; Andrés carga la evaluación cuando exista el módulo |
| Observaciones O1–O12 | Respuestas y correcciones en §8 aceptadas por Ricardo como CL el 2026-12-01; E01 v1.0 [revisado] | GP comprueba las correcciones y aprueba el PR #2 |
| Esquema v1.0 | PR #4 integrado en `develop`, con aprobación de Julio como dueño del esquema; fichas y ejemplos de Julio migrados en PR #1 | Revisión cruzada e integración de PR #1; capturas/verificación de enlaces pendientes por HTTP 403 |
| ADR 0001/0002 y API | E00 acuerdos 3, 4 y 6 siguen pendientes | Equipo registra decisiones; Ricardo y Andrés concretan contrato |
| Canales y ciclo de vida | Canales pendientes en E00; ciclo propuesto en §5 | GP registra el acuerdo del equipo |

Los pendientes técnicos corresponden al cierre de Fase 0; no sustituyen la revisión específica de E01.

## 8. Registro de la revisión (GP + CL)
| Fecha | Observación del GP | Respuesta / acuerdo del CL |
| --- | --- | --- |
| 2026-11-30 (GP); respuesta 2026-12-01 | O1: explicitar GitHub, documentación y README de uso (A1). | Se acepta: agregado en §3 y RNF-05 en §7. |
| 2026-11-30 (GP); respuesta 2026-12-01 | O2: nombrar estados automáticos y gráficos M5 (A5, F4). | Se acepta: fórmula, cinco estados e indicadores/gráficos incorporados en §7. Los casos límite siguen en revisión de ADR 0002. |
| 2026-11-30 (GP); respuesta 2026-12-01 | O3: incorporar modelo mínimo y justificar ampliaciones (A6). | Se acepta: nueve entidades de Tabla 5 en §5; atributos y ampliaciones se detallarán en E07, sin afirmar que ya esté terminado. |
| 2026-11-30 (GP); respuesta 2026-12-01 | O4: definir organización de ejemplo (A7). | Se define SoftAndes S.A.S., 4 personas, perfil Básico (§1 y entregable 6). Es un escenario ficticio para posterior carga y evaluación. |
| 2026-11-30 (GP); respuesta 2026-12-01 | O5: nombrar administrador, evaluador y consultor (A9). | Se acepta: roles y comprobación de permisos en backend en §7. |
| 2026-11-30 (GP); respuesta 2026-12-01 | O6: cuatro grupos y criterio de ítems, coherente con tipo_lista v1.0 (N4, N5). | Se acepta: §3 distingue grupos y listas derivadas de tareas o de conocimiento/preparación; las extensiones del esquema se identifican como decisiones del equipo. |
| 2026-11-30 (GP); respuesta 2026-12-01 | O7: secciones del informe técnico (B4). | Se acepta: las seis secciones mínimas aparecen en §4, entregable 3. |
| 2026-11-30 (GP); respuesta 2026-12-01 | O8: declaración de IA en el informe (D5). | Se acepta: requisito explícito en §5 y registro D02 actualizado con esta asistencia. |
| 2026-11-30 (GP); respuesta 2026-12-01 | O9: incorporar E02 v0.2 y dar por aportados calendario y horas; Moodle pendiente (D7, E1). | Se acepta como base de planificación aportada por el GP: fechas e hitos en §5/§6, dedicación y estado en §7.1. El plan sigue en borrador, pendiente de revisión individual y aprobación; no se confunde el D10 con la fecha oficial ni las estimaciones con horas reales. |
| 2026-11-30 (GP); respuesta 2026-12-01 | O10: aplicar Perfil Básico y elegir ciclo de vida (D8). | Se explicita Perfil Básico y se propone ciclo ágil incremental en §5, para registro de conformidad por el GP en E00/E02. |
| 2026-11-30 (GP); respuesta 2026-12-01 | O11: completar RNF-05 y RNF-07 (F6). | Se acepta: README, instalación, comentarios, contraste, texto alternativo y teclado agregados en §7. |
| 2026-11-30 (GP); respuesta 2026-12-01 | O12: aceptación formal E20 firmada por CL (F7). | Se acepta: E20 y firma del CL al cierre expresos en §7. |
| 2026-11-30 (GP); respuesta 2026-12-01 | GP confirma M6 solo PDF y acepta RF-16 en T-R05 de E02. | Se incorpora PDF como formato elegido (§3/§4). RF-16 se mantiene. Aceptación del alcance no implica aprobación de la implementación, de ADR 0003 ni de las pruebas. |

Fuente de observaciones: [comentario del GP en PR #2](https://github.com/Vissjv12/ISO-GUIA29110-Grupo_5/pull/2#issuecomment-7313919278),
publicado en GitHub el 2026-12-01; las filas conservan la fecha de revisión 2026-11-30 consignada por el GP.
Las respuestas documentan la atención a las observaciones del GP desde el rol de CL (simulado).
Ricardo aceptó expresamente E01 el 2026-12-01 en el chat de trabajo: «si acepto el E01».
Con esta evidencia se publica la versión 1.0 [revisado]. Queda pendiente la conformidad del GP mediante
la aprobación del PR #2. Esta aceptación corresponde al Enunciado; la validación de E05, las decisiones
de los ADR y la aceptación final del sistema conservan sus procedimientos y evidencias propios.
El uso de IA se registra en D02. El cierre de H1 se documentará cuando se completen sus criterios.

## Firmas

| Rol | Nombre | Firma / aprobación (PR o comentario) | Fecha |
| --- | --- | --- | --- |
| CL (simulado) | Ricardo | Aceptación expresa en el chat de trabajo: «si acepto el E01». Evidencia transcrita en esta versión y vinculada al PR #2. | 2026-12-01 |
| GP | Jordy Viscaino | | |
