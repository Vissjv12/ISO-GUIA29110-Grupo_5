# Ricardo: revisión del avance del equipo y dependencias

Fecha: 2026-12-01. Revisión asistida por Codex, pendiente de conformidad humana.
No es una aprobación de PR, acta ni resultado de pruebas de integración del sistema.

**Actualización posterior del mismo día:** las secciones 1–7 conservan la revisión inicial.
El estado tras integrar PR #4 y revisar la migración de Julio y el cálculo de Andrés está en §8.

## 1. Evidencia consultada

| Fuente | Estado observado |
| --- | --- |
| `origin/main`, `origin/develop` | Siguen en `af27e00`; los avances no están integrados |
| [PR #1 de Julio](https://github.com/Vissjv12/ISO-GUIA29110-Grupo_5/pull/1), rama `feature/m1-m3-biblioteca` | Abierto; `7f595e4`, sin avance nuevo desde la revisión anterior |
| [PR #2 de Ricardo](https://github.com/Vissjv12/ISO-GUIA29110-Grupo_5/pull/2), rama `docs/ricardo-arranque` | Borrador; recibió las observaciones O1–O12 del GP |
| [PR #4 de Jordy](https://github.com/Vissjv12/ISO-GUIA29110-Grupo_5/pull/4), rama `docs/jordy-arranque` | Abierto; `59bdc83`, incluye E00, E02, esquema v1.0, conversor y cuatro fichas |
| Rama `feature/m6-reportes` de Jordy | `0c0952b`, servicio PDF y dos pruebas; no se encontró PR de esta rama en la consulta |
| Aporte remoto de Andrés | No se encontró rama ni PR propio entre las referencias y PR consultados; esto no descarta trabajo local sin publicar |

El comentario del GP se verificó directamente en GitHub:
[observaciones de E01](https://github.com/Vissjv12/ISO-GUIA29110-Grupo_5/pull/2#issuecomment-7313919278).
Se revisaron comentarios generales, revisiones y comentarios de código de los PR existentes. No hay una
aprobación humana de E05 que permita dar por realizada la verificación de QA.

## 2. Dependencias atendidas y parciales

| Dependencia del primer aporte | Resultado actual | Qué falta |
| --- | --- | --- |
| Observaciones GP sobre E01 | Atendida: O1–O12 y confirmación de M6 PDF/RF-16 | Ricardo responde; GP comprueba la corrección y se aprueba la versión final |
| Calendario y horas para E02 | Aportados en E02 v0.2 y acuerdo 8 de E00 | Revisar estimaciones personales; aprobación del plan y fecha Moodle |
| Esquema obligatorio de fichas M2/Tabla 5 | Publicado v1.0 por el GP, con plantilla y conversor | Revisión cruzada, integrar PR #4 y adaptar fichas/mocks de Julio |
| Tipo de acceso y fuentes de las normas de Jordy | Cuatro fichas y registros de fuentes presentes | Revisión semántica/cruzada; esta comprobación no reabre los enlaces de ISO ni certifica su vigencia |
| Reporte M6 independiente | Servicio Python que genera PDF con datos simulados | Corregir casos indicados en §4; API, autenticación y datos reales aún pendientes |
| Resumen de evaluaciones y cálculo de Andrés | Sin entrega remota propia localizable | Publicar propuesta de contrato, ADR 0002 y casos antes de integrar M4/M5/M6 |
| Acuerdo técnico Fase 0 | Parcial: esquema y planificación tienen contenido | E00 mantiene pendientes ADR 0001, ADR 0002 y API; no dar H1 por cerrado |

## 3. Comprobación del esquema y conversor

Se usaron copias temporales de las ramas, fuera del checkout del repositorio; no se sobrescribieron
archivos de otros integrantes. Dependencia de comprobación: jsonschema 4.26.0 con comprobación de formatos.

- Las cuatro fichas JSON de Jordy pasan el esquema v1.0 y las reglas adicionales del conversor.
- Cantidades: 29110-3-1: 6 ítems; 3-2: 6; 5-3: 6; 5-4: 17.
- Convertir los cuatro Markdown de fuentes reproduce exactamente los JSON publicados.
- Corrección `59bdc83`: se simuló una conversión con `proposito` demasiado corto y un JSON existente.
  El conversor devuelve error y conserva el contenido anterior. Comprobación satisfactoria.
- Las cuatro fichas de Julio fallan con v1.0: 10, 9, 11 y 10 errores respectivamente para
  1-1, 1-2, 2-1 y 4-1. Esto indica migración pendiente, no pérdida del trabajo previo.

**Impacto en nuestro contrato anterior:** el índice debe acordar `titulo` frente a `titulo_resumido`.
`fuentes` pasa de textos a objetos con `referencia_apa` y `url`; `normas_vinculadas` pasa a objetos con
`codigo` y `relacion`. Se añaden `version_esquema`, `codigo_oficial`, `tipo_lista`, `autor` y verificación
del enlace, entre otros requisitos. Julio debe adaptar fichas, mock y presentación conjuntamente.

Además, el nuevo esquema define `codigo` único **dentro de la familia**. La propuesta inicial de Ricardo
suponía unicidad global para `GET /normas/{codigo}`. Antes del backend hay que decidir con Julio y Andrés
si se añade contexto de familia a esa consulta (por ejemplo `/familias/{id}/normas/{codigo}`) o se acuerda
otra identificación inequívoca. La misma decisión afecta a los vínculos entre normas y al ER.
No se cambia unilateralmente el OpenAPI ni se presenta esa ruta de ejemplo como aprobada.

## 4. Revisión técnica de M6 y ADR 0003

Código examinado:
[servicio PDF](https://github.com/Vissjv12/ISO-GUIA29110-Grupo_5/blob/0c0952b/backend/app/services/reportes.py),
[datos simulados](https://github.com/Vissjv12/ISO-GUIA29110-Grupo_5/blob/0c0952b/backend/tests/datos/evaluacion_ejemplo.json),
[pruebas](https://github.com/Vissjv12/ISO-GUIA29110-Grupo_5/blob/0c0952b/backend/tests/test_reportes.py).

Se ejecutaron CP-M6-01 y CP-M6-02 con Pytest sobre la copia de la rama: **2 pruebas pasan**.
Entorno de comprobación: Python 3.12, Pytest 8.4.2, ReportLab 4.4.9 y pypdf 5.9.0;
los tres paquetes de M6 están dentro de los rangos declarados. No se ejecutó CP-M6-03 porque no hay
router de descarga ni autenticación en esa rama. No se afirma haber aprobado el diseño visual del PDF.

**Recomendación LT sobre ADR 0003:** ReportLab es viable para continuar este prototipo; el servicio ya
genera un PDF legible por el extractor. Mantener M6 solo PDF es coherente con el alcance confirmado por
el GP. Falta la prueba de instalación en otro equipo de RNF-06; no se da por aprobada con este resultado.

Pendientes concretos para Jordy, en coordinación con Andrés:

| Hallazgo reproducido | Impacto | Corrección solicitada |
| --- | --- | --- |
| `porcentaje = None`, `estado = "No aplica"` produce `TypeError: unsupported format string passed to NoneType.__format__` en el resumen del PDF | Si el CL aprueba el caso todos NA del ADR 0002, M6 no podrá exportarlo | Admitir porcentaje nulo y representarlo sin porcentaje, con prueba específica; acordar el valor con Andrés |
| `porcentaje = 39.96`, `estado = "En inicio"` imprime `40.0 %` | Contradicción visible con el límite de 40 si se adopta la clasificación sin redondear | Acordar formato de presentación con ADR 0002; la propuesta de E00 es truncar a un decimal. Incorporar prueba del límite |
| El fixture contiene 2 C, 1 P y 1 NC, pero declara 75 %; su segundo apartado P+NC declara 50 % | El ejemplo y CP-M6-01 aceptan un porcentaje inconsistente; no prueban el cálculo real | Corregir ejemplo a 62,5 % global y 25 % en el segundo apartado, o cambiar las respuestas para justificar los valores. M6 debe seguir sin recalcular |

Estos hallazgos no modifican código ajeno. Las dos pruebas existentes pasando solo acreditan sus escenarios,
no la integración del reporte con evaluaciones reales.

## 5. Avance de Ricardo realizado y próximo paso

- E01 v0.3 responde las doce observaciones en §8: GitHub/README, estados y gráficos, entidades mínimas,
  organización de ejemplo, roles, grupos e ítems, secciones del informe, IA, calendario, ciclo, RNF y E20.
- Se define como escenario ficticio SoftAndes S.A.S., 4 personas, perfil Básico. El GP registra la
  decisión en E00 y Andrés usará estos datos cuando cargue la evaluación. No se inventan resultados.
- Se incorpora el calendario y la dedicación documentados por el GP, distinguiendo estimaciones de horas
  reales y el D10 de la fecha Moodle. E02 sigue siendo borrador, sin aprobación final.
- Se propone ciclo ágil incremental para conformidad del GP; no se registran ceremonias inexistentes.
- Se mantienen pendientes la conformidad del GP sobre la corrección y la aprobación humana final del CL.
  No se marca E01 [revisado] ni H1 cerrado automáticamente.

**Siguiente tarea propia que puede avanzar:** E07 (arquitectura y ER) y aporte a E02 §9, usando el esquema
v1.0 como base revisable. Se pueden investigar las cuatro normas de Ricardo con la nueva plantilla.
Este PR se limita a corregir E01 y documentar la revisión. Antes de implementar BD/login/M7 hay que
cerrar identidad de norma por familia, reglas del cálculo, permisos y contratos API con sus dueños.

## 6. Pedidos por integrante para seguir

| Persona | Pedido inmediato | Qué desbloquea |
| --- | --- | --- |
| Jordy | Comprobar respuestas O1–O12 de E01 v0.3, registrar escenario/ciclo, confirmar fecha Moodle y coordinar integración del PR #4 | Publicar E01 [revisado], E02 coherente y base común |
| Julio | Revisar esquema v1.0, migrar cuatro fichas y mocks, acordar índice/ficha y contexto de familia con Ricardo | Contrato M1–M3 y carga de contenido sin incompatibilidades |
| Andrés | Publicar su avance, revisar RF-05 a RF-12/RF-14 y RF-15/RF-16, concretar cálculo/NA/decimales y resumen de evaluaciones para M6 | Verificación E05, ADR 0002, relaciones del ER y contrato de evaluaciones |
| Jordy (M6) | Atender porcentaje nulo, formato de límites y coherencia del fixture; publicar PR de código y documentar pruebas | Integrar reporte con M5 al existir backend |
| Ricardo | Revisar esta corrección, después desarrollar E07/API con los responsables y aportar §9/estimaciones de E02 | Base técnica para el backend |

## 7. Integración

La simulación `git merge-tree --write-tree --messages origin/docs/jordy-arranque HEAD` contra el commit
publicado de Ricardo (`3d422d7`) confirma conflicto en `docs/informe/declaracion-ia.md`; la especificación
se combina automáticamente. No se efectuó merge en una rama ni se alteró el checkout con esa comprobación.
Al integrar PR #4 y #2 hay que conservar todas las filas de IA y revisar de nuevo los conflictos con los
commits finales. No copiar la E01 plantilla que aún existe en la rama del GP sobre la E01 corregida de Ricardo.

Orden propuesto por el GP: PR #4, PR #2 y luego PR #1 migrado. Las revisiones de cada dueño siguen siendo
necesarias; esta revisión no las reemplaza. La versión v0.3 de E01 remite al plan de la rama del GP mientras
espera integración, por lo que no deben eliminarse esas referencias solo porque el checkout actual use la plantilla.

## 8. Actualización tras los nuevos aportes del equipo

### 8.1 Base e integración de Ricardo

- PR #4 se fusionó en `develop` el 2026-12-01; commit de integración `e157848`.
- Julio aprobó el esquema y la corrección del conversor como dueño del archivo en
  [su revisión del PR #4](https://github.com/Vissjv12/ISO-GUIA29110-Grupo_5/pull/4#pullrequestreview-6135429366).
- Ricardo incorporó `origin/develop` a `docs/ricardo-arranque` y resolvió el conflicto de D02 conservando
  las seis filas existentes en orden de fecha: Equipo, Jordy y Ricardo. No se cambian las revisiones
  humanas de los compañeros ni se borran sus aportes.
- E01 §7.1 ya refleja PR #4 integrado y la migración de Julio. La versión v0.3 se conserva mientras
  falta la confirmación humana de Ricardo; no se registra una firma ni revisión inexistente.

### 8.2 Julio: migración comprobada

Rama revisada `origin/feature/m1-m3-biblioteca`, commit `b8276ca`, que incorpora `develop` y la
migración `800fded`. [PR #1](https://github.com/Vissjv12/ISO-GUIA29110-Grupo_5/pull/1) continúa abierto.

- Sus cuatro fichas y los dos ejemplos pasan esquema v1.0 y reglas adicionales del conversor con
  **0 errores**. Cada uno conserva un aviso por contenido `[PENDIENTE]` relacionado con la verificación
  manual de acceso/enlace. Las cuatro fichas de Jordy incluidas en esa rama también pasan sin errores.
- El mock entrega los seis campos acordados de índice: `codigo`, `codigo_oficial`, `titulo`,
  `titulo_resumido`, `grupo`, `edicion`. Se comprobaron las dos fichas de ejemplo, objetos de fuentes
  y el comportamiento actual para familia o código desconocidos. La consulta no sustituye pruebas de UI.
- Julio manifiesta conformidad con `GET /familias/{id}/normas/{codigo}` en el mensaje recibido por
  Ricardo. Se registra como acuerdo de coordinación aportado por el usuario, no como cambio ya hecho.
- La ruta canónica aún dice `GET /normas/{codigo}` y el mock conserva `obtenerNorma(codigo)`.
  Para cerrar el contrato faltan actualizar OpenAPI por Ricardo y adaptar mock/consumidores por Julio
  para recibir familia y código. Debe quedar definida la diferencia entre lista vacía, familia inexistente
  y norma inexistente; un acuerdo de ruta no implementa automáticamente estas respuestas.
- Ya no es necesario pedirle que migre las fichas: ese trabajo está atendido. Sí siguen pendientes las
  capturas/verificación manual por HTTP 403, la revisión cruzada y la adaptación final del contrato.

### 8.3 Andrés: nueva entrega y comprobación

Se localizaron [PR #5](https://github.com/Vissjv12/ISO-GUIA29110-Grupo_5/pull/5), ADR 0002 y casos
CP-CALC-08 a 21 (`d6fb784`), y [PR #6](https://github.com/Vissjv12/ISO-GUIA29110-Grupo_5/pull/6),
implementación del cálculo (`ec340da`). Por tanto, el pedido anterior de publicar avance ya está atendido.

- Se ejecutó `backend/tests/test_cumplimiento.py` en copia temporal del PR #6, con Pytest 8.4.2:
  **22 pruebas pasan**, incluidos los casos parametrizados.
- Contempla cálculo por ítem, límites exactos, truncado a un decimal, todos NA con `None`, respuestas
  pendientes y agregación por organización. La propuesta de organización es promedio simple de los
  porcentajes exactos de las normas, excluyendo No aplica y contando No iniciado como cero.
- ADR 0002 sigue propuesto y pide decisión del CL sobre agregación y truncado. Pasar las pruebas
  acredita la implementación de esa propuesta, no su aprobación por el cliente ni la conformidad con
  evidencias de una evaluación real.
- Falta concretar con Ricardo el esquema HTTP completo de evaluaciones/resumen y con Julio el
  recorrido ficha–checklist. Los PR no incorporan todavía M4/M5 completos ni verificación integral de E05.
- La rama M6 sigue en `0c0952b`: los hallazgos de §4 sobre porcentaje nulo y fixture siguen pendientes.
  El cálculo de Andrés ya trunca; M6 debe consumirlo y admitir el valor nulo.

### 8.4 Pedidos actuales de Jordy antes de fusionar PR #2

| Pedido | Estado |
| --- | --- |
| Actualizar con develop y resolver D02 conservando filas | Hecho en la rama de Ricardo |
| Cerrar revisión humana de las filas propias de D02 | Requiere que Ricardo confirme que revisó los aportes; no se sustituye por una comprobación del agente |
| Registrar horas reales | Atendido: Ricardo confirmó 2 h el 2026-11-30 y 2 h el 2026-12-01; bitácora consolidada por día, total 4 h |
| E01 v1.0 [revisado] y aprobación del CL | Se actualizará al recibir confirmación del CL; las correcciones O1–O12 ya están preparadas |
| Corregir §7.1 sobre integración de PR #4 | Hecho |
| Pasar PR #2 de Draft a Ready for review | Pendiente de completar el cierre humano solicitado; no se afirma listo para fusión |

Ricardo confirmó las horas en este chat e indicó que aún no ha leído E01; su revisión del contenido y
aprobación final siguen pendientes. La documentación identifica la autoría y responsabilidad según el rol:
Ricardo como CL o LT/DIS, y el equipo para las decisiones conjuntas. La asistencia de IA permanece declarada
en D02 y no sustituye la revisión humana.

Al cerrar PR #2, Jordy registra en E00/E02 SoftAndes S.A.S., ciclo ágil incremental y fecha Moodle cuando
la confirme. Ese compromiso está en la observación del GP aportada por Ricardo.

## 9. Aprobación posterior de E01 por Ricardo

El 2026-12-01 Ricardo confirmó en el chat de trabajo: «si acepto el E01».
Esta confirmación actualiza los pendientes de E01 de las secciones anteriores: se publica v1.0 [revisado],
se registra la aprobación como CL (simulado) en su tabla de firmas y se actualiza D02 respecto del Enunciado.
Las horas personales siguen siendo 2 h por día (4 h en total); no se agregan horas por esta actualización.

PR #2 se presenta para revisión formal del GP. La aprobación de Jordy y la fusión quedan pendientes.
La aceptación de E01 no aprueba automáticamente otros documentos, ADR, requisitos o resultados de pruebas,
ni declara cerrado H1. El siguiente trabajo propio es E07 y la concreción del contrato API con sus dueños.
