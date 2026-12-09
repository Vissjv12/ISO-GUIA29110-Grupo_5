# E05 · Especificación de requisitos de software

| Campo | Valor |
| --- | --- |
| ID | E05 |
| Versión | 0.6 (propuesta) |
| Elabora | Julio (AN) |
| Revisa | Cada dueño redacta los RF de su módulo; Andrés verifica |
| Aprueba | Ricardo (CL) valida en E06 |
| Estado | Ajustes consolidados para revisión de QA. El CL validó la línea base v0.5 con observaciones en E06. |
| Fecha | 2026-12-09 |
| Base en la guía | Tabla 7 (IS: especificación verificada y validada); Tablas 2 y 3; Tabla 8 |

**Historial de versiones**

| Versión | Fecha | Autor | Cambio |
| --- | --- | --- | --- |
| 0.1 | Sin fecha registrada | Equipo | Plantilla inicial |
| 0.2 | 2026-11-28 | Julio (AN) | Borrador de criterios de M1–M3, usabilidad y accesibilidad |
| 0.3 | 2026-12-06 | Jordy (GP) | Criterios propuestos de RF-05 a RF-12 y RF-14 tomados de los casos de Andrés; título de RF-13 sin hoja de cálculo (ADR 0003). Pendiente de confirmación de Andrés |
| 0.4 | 2026-12-07 | Andrés (QA) | Confirma los criterios de RF-05 a RF-12 y RF-14 con cuatro ajustes (RF-06: 422 para un ítem de otra norma; RF-08: acción de mejora, enlaces y archivos; RF-09 y RF-11: porcentaje de la organización según ADR 0002 §4). RNF-04, RNF-05 y RNF-06 se vuelven medibles con casos propios |
| 0.5 | 2026-12-07 | Julio (AN) | Consolida la introducción y la medición de RNF-07 del PR #44 y la regla de la evaluación más reciente aprobada en el PR #45. Conserva el dictamen de QA para v0.4. |
| 0.6 (propuesta) | 2026-12-08 | Julio (AN) | Repone en RF-09 el cálculo por todos los ítems de la norma según ADR 0002 §4 y CP-M5-02. La versión usada para E06 se conserva en `develop` (`16799fc`, E05 v0.5 confirmada por QA). |
| 0.6 (propuesta) | 2026-12-09 | Julio (AN) | Incorpora a RF-08 el criterio de QA y CP-EVAL-19. Registra B1 en el detalle del tablero, el filtro de SC-01 en RF-12 y la evidencia de CP-M1-03 para RNF-07. |

---


## 1. Introducción
ISO-Guía 29110 organiza la familia ISO/IEC 29110 en una biblioteca web y permite a una entidad muy pequeña evaluar su aplicación. Según el [Enunciado del trabajo E01 v1.0](../gestion/01-enunciado-trabajo.md), el alcance cubre M1–M7, las partes de la Tabla 6 de la guía y la incorporación de otras familias mediante administración. El resultado de una evaluación es de uso académico.

Una **VSE** es una entidad muy pequeña. Un **perfil** reúne prácticas de ciclo de vida adecuadas a un contexto. Un **ítem** es una comprobación individual, una **evidencia** respalda su respuesta y una **brecha** corresponde a un ítem marcado como no conforme o parcialmente conforme.

## 2. Usuarios y roles del sistema
| Rol | Puede |
| --- | --- |
| Administrador | Gestionar familias, normas, apartados, ítems y usuarios |
| Evaluador | Registrar organizaciones, evaluar, adjuntar evidencias, exportar |
| Consultor | Consultar biblioteca, fichas, tableros y reportes |

## 3. Requisitos funcionales
*(Cada dueño completa el criterio de aceptación de sus RF por PR.)*

| ID | Requisito | Prioridad | Módulo | Responsable | Criterio de aceptación |
| --- | --- | --- | --- | --- | --- |
| RF-01 | Listar las partes de ISO/IEC 29110 agrupadas por tipo de documento | Alta | M1 | Julio | El índice de ISO/IEC 29110 muestra todas las partes de la Tabla 6, agrupadas por tipo. Desde cada capítulo se abre la ficha. El buscador filtra por código o palabra del título, informa si no hay coincidencias y permite limpiar el filtro. |
| RF-02 | Mostrar en cada parte una introducción propia con sus fuentes | Alta | M2 | Julio (+ autores) | La ficha muestra código, título, edición, propósito, introducción redactada por el equipo, audiencia, perfiles relacionados, contenido principal, normas vinculadas y fuentes. Un vínculo a otra parte del catálogo abre su ficha. |
| RF-03 | Mapa gráfico de la familia con navegación a cada ficha | Media | M1 | Julio | El mapa muestra las partes agrupadas por tipo. Al activar una parte, se abre la ficha con el código seleccionado. |
| RF-04 | Botón de descarga o consulta del documento oficial con tipo de acceso | Alta | M3 | Julio | Cada ficha muestra «Descargar o consultar norma» con el tipo gratuito, de pago o institucional. El botón dirige a una fuente oficial o institucional autorizada. La verificación registra URL, fecha y resultado. Para documentos de pago se enlaza a la ficha oficial o al acceso institucional autorizado. |
| RF-05 | Registrar organizaciones o proyectos (nombre, tamaño, perfil objetivo) | Alta | M4 | Andrés | Un evaluador o administrador registra una organización con nombre, número de personas (mayor que 0) y perfil objetivo, y la ve en la lista con los mismos datos. Sin nombre o con 0 personas se rechaza (422) y no se crea nada. |
| RF-06 | Lista de verificación por parte, organizada por proceso, actividad y tarea | Alta | M4 | Andrés | Al crear una evaluación de una organización y una norma, la lista muestra todos los ítems de esa norma organizados por proceso, actividad y tarea, en el orden de la ficha, todos sin responder, con 0 % y «No iniciado». Un ítem de otra norma se rechaza (422) y uno que no existe, 404. |
| RF-07 | Marcar cada ítem como C, P, NC o NA | Alta | M4 | Andrés | Cada ítem se marca como C, P, NC o NA, se cambia o se deja sin responder. Queda una sola respuesta por ítem con el último valor. Cualquier otro valor se rechaza (422) y conserva el anterior. El valor marcado persiste al recargar. |
| RF-08 | Adjuntar evidencias por ítem y registrar observación, responsable y fecha | Media | M4 | Andrés | Cada respuesta registra responsable, fecha (por defecto la del día), observación y acción de mejora, y admite evidencias por enlace o archivo. Un enlace debe usar HTTP o HTTPS y llevar una descripción con texto. Si la descripción se omite o queda en blanco, el enlace se rechaza con 422 y no se guarda. Un archivo no puede estar vacío ni superar 10 MiB. Si su descripción se omite o queda en blanco, se guarda con el nombre del archivo sin carpetas, o con «Archivo adjunto» si ese nombre queda vacío. Las evidencias inválidas o de respuestas inexistentes se rechazan y no se guardan. |
| RF-09 | Calcular el % de cumplimiento por norma, proceso y organización | Alta | M5 | Andrés | El porcentaje es (C + 0,5·P) / (T − NA) × 100 por norma o apartado. El de una norma se calcula sobre todos sus ítems, sin promediar apartados (ADR 0002 §4, CP-M5-02). El de la organización promedia por igual sus normas evaluadas y excluye las que no aplican (ADR 0002 §4). Por norma se usa su evaluación más reciente por fecha y, en empate, por ID mayor, aunque esté vacía. Una evaluación vacía aporta 0 % y «No iniciado». Si todo es NA, el porcentaje es nulo. |
| RF-10 | Asignar el estado de aplicación según la Tabla 4 y el ADR 0002 | Alta | M5 | Andrés | El estado se asigna sin intervención manual según la Tabla 4 y ADR 0002 §2, §3, §5 y §6 (truncado a un decimal; «No aplica» si todo es NA) y se actualiza al cambiar una respuesta. |
| RF-11 | Tablero con indicadores y gráficos de avance | Alta | M5 | Andrés | El tablero muestra el porcentaje de la organización y por norma, el estado escrito (no solo el color), un gráfico de avance y la lista de brechas, con los mismos valores que el resumen de la API. |
| RF-12 | Listar brechas (NC y P) con su acción de mejora | Media | M5 | Andrés | La lista de brechas incluye solo los ítems P y NC, cada uno con enunciado, apartado, responsable y acción de mejora. Sin brechas, la lista queda vacía sin error. El tablero permite filtrar las brechas por proceso y responsable según SC-01 (CP-M5-17). |
| RF-13 | Exportar el reporte de una evaluación a PDF con fecha y responsable | Media | M6 | Jordy | Desde el tablero de una evaluación, un usuario autenticado descarga un PDF con: organización, norma, fecha de la evaluación y del reporte, responsable, porcentaje y estado iguales a los que muestra M5, ítems con su respuesta y brechas con su acción de mejora. Una evaluación sin respuestas genera el reporte con 0 % y «No iniciado». Una evaluación inexistente devuelve 404 y sin sesión, 401. La hoja de cálculo no se incluye en esta versión (E02 v0.2; ADR 0003). |
| RF-14 | Guardar el historial de evaluaciones para comparar en el tiempo | Media | M5 | Andrés | Cada evaluación se conserva con su fecha. Para una organización y una norma se listan sus evaluaciones de la más reciente a la más antigua, con su porcentaje y estado, y crear una nueva no cambia las anteriores. |
| RF-15 | Administrar familias, normas, apartados, ítems y usuarios por rol | Media | M7 | Ricardo | Un administrador autenticado crea, consulta, modifica y elimina familias, grupos, normas, apartados, ítems y usuarios; importa contenido JSON/YAML validado contra el esquema acordado. Un archivo inválido no deja una carga parcial y muestra el error. Las relaciones pertenecen a la misma familia; eliminar contenido referenciado por evaluaciones se rechaza para conservar el historial. Un evaluador o consultor recibe 403 al intentar administrar; una petición sin autenticación recibe 401. El control se verifica también por petición directa a la API. |
| RF-16 | Seleccionar y cambiar la familia de normas activa (confirmado por el docente) | Alta | M1/M7 | Ricardo | Con dos familias registradas, seleccionar una actualiza índice, buscador y mapa para mostrar solo sus normas; al abrir una ficha corresponde a esa familia. Cambiar de familia limpia la ficha y filtros anteriores sin modificar evaluaciones guardadas. Una familia existente sin normas muestra un estado vacío; un ID inexistente muestra un error y no cambia la selección válida. Tras registrar una familia de ejemplo ISO/IEC 25010 desde administración, aparece en el selector sin editar código ni recompilar. |

**Aporte Ricardo, 2026-11-30 (propuesto).** Los criterios RF-15/RF-16 requieren revisión de Julio (AN)
y verificación de Andrés (QA); no implican validación de E05/E06. RF-16 operacionaliza §4.1 de la guía
y el acuerdo docente registrado en el README; la Tabla 2 termina en RF-15. Los grupos e importación
JSON/YAML corresponden al alcance técnico del equipo. Casos y trazabilidad se incorporarán con QA antes
de la implementación. No se modifican los criterios de otros responsables en este aporte.

**Criterios de RF-05 a RF-12 y RF-14 (propuestos, 2026-12-06).** Los redactó Jordy (GP) a partir de los casos de
prueba de Andrés en E09b (CP-EVAL, CP-M5 y CP-CALC) y del ADR 0002, sin agregar comportamiento nuevo. Andrés los
confirma o ajusta como responsable de esos requisitos y luego verifica la especificación completa
(`docs/requisitos/verificacion-e05.md`). No implican verificación ni validación de E05.

**Aviso B1 en el detalle del tablero (RF-09 y RF-11).** Si hay ítems en «Cumple» sin evidencia, el detalle muestra cuántos hay y permite identificar cuáles son. Tras adjuntar evidencia y actualizar, el aviso refleja los ítems restantes y desaparece cuando no queda ninguno. La fórmula, el porcentaje, el estado, la API y el PDF conservan su comportamiento. [Decisión del CL](decisiones-cl-2026-12-08.md) · [CP-M5-13](../pruebas/resultados/2026-12-09-verificacion-julio-b1-rf08.md).

**Seguimiento de RF-08.** La propuesta E05 v0.6 incorpora el criterio de QA para H-13, documentado en el [PR #64](https://github.com/Vissjv12/ISO-GUIA29110-Grupo_5/pull/64) y cubierto por CP-EVAL-19. Queda pendiente la revisión de QA de la versión consolidada. [Verificación independiente](../pruebas/resultados/2026-12-09-verificacion-julio-b1-rf08.md).

## 4. Requisitos no funcionales
| ID | Atributo | Criterio de aceptación | Responsable |
| --- | --- | --- | --- |
| RNF-01 | Usabilidad | Un usuario nuevo con permiso y una evaluación disponible marca un ítem en un máximo de dos clics desde la ficha. El conteo incluye el clic que marca el ítem. | Julio |
| RNF-02 | Persistencia | Las evaluaciones se conservan al cerrar y reabrir | Ricardo |
| RNF-03 | Seguridad | Contraseña cifrada (hash); roles limitan edición | Ricardo |
| RNF-04 | Rendimiento | La ficha, la lista de verificación (resumen) y el tablero cargan en menos de 2 s en un equipo de laboratorio. Se miden 10 cargas de cada una con la norma 29110-5-1-2 con la evaluación completa, y cada carga cumple (CP-RNF-04) | Andrés |
| RNF-05 | Mantenibilidad | El código está en Git. Cada carpeta de primer nivel con código (`backend`, `frontend`, `scripts`) tiene un README con la instalación y cada módulo principal tiene un docstring o comentario inicial. La CI del repositorio está en verde (CP-RNF-05) | Todos |
| RNF-06 | Portabilidad | Una persona que no escribió el código instala y ejecuta el sistema en otro equipo siguiendo solo el manual técnico, sin ayuda del equipo, y registra el resultado (CP-RNF-06) | Ricardo / Jordy |
| RNF-07 | Accesibilidad | Se puede recorrer y operar el índice, el buscador, el mapa, la ficha y el enlace oficial con teclado y foco visible. El texto mantiene contraste legible y las imágenes informativas tienen alternativa textual. | Julio |

**Coordinación para revisión.** Andrés completa RF-05 a RF-12 y RF-14, Jordy RF-13 y Ricardo RF-15 y RF-16. Cada responsable confirma sus RNF. Julio consolida la especificación y solicita la verificación a Andrés antes de la validación con Ricardo (CL).

**Medición de RNF-07.** El contraste mínimo del texto es 4,5:1 para texto normal y 3:1 para texto grande, conforme al [criterio 1.4.3 de WCAG 2.2 AA](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html). [CP-M1-03](../pruebas/resultados/2026-12-08-contraste-m1-m3.md) documenta los estados medidos en Biblioteca. La [prueba de SC-03](../pruebas/resultados/2026-12-08-sc03-rnf01.md) registra controles puntuales de Administración y el recorrido por teclado. Los demás estados y controles afectados quedan por medir.

## 5. Reglas de negocio
- Cumplimiento (%) = (C + 0,5·P) / (T − NA) × 100. Casos límite y redondeo: `docs/adr/0002-reglas-calculo.md`.
- Estados: No iniciado, En inicio, En progreso, Casi conforme, Conforme (Tabla 4).

## 6. Restricciones de diseño
Aplicación web, 3 capas, contenido en BD/JSON, solo enlaces a documentos oficiales.

## 7. Verificación (Andrés)
- [x] Cada requisito es verificable y tiene criterio de aceptación
- [x] Sin ambigüedades ni contradicciones
- [x] Cada requisito tiene fila en la matriz de trazabilidad

**Verificada con observaciones el 2026-12-07 (Andrés, QA)** contra la v0.4. El detalle, los hallazgos abiertos y el
dictamen están en `docs/requisitos/verificacion-e05.md`. Andrés [confirmó con observaciones la v0.5](https://github.com/Vissjv12/ISO-GUIA29110-Grupo_5/pull/46#issuecomment-7518372358) para presentarla en E06. La revisión de esta propuesta v0.6 y la decisión del cliente se registran por separado.


**Avance RF-15 (Ricardo, 2026-12-06).** Implementé gestión de cuentas y pantalla de alta de familias e importación de fichas. Mantengo pendiente el resto del CRUD de contenido; el criterio completo no se marca cumplido por esta entrega. Evidencia en docs/pruebas/resultados/2026-12-06-m7.md.
