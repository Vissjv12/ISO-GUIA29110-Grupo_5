# E09b · Casos y procedimientos de prueba

| Campo | Valor |
| --- | --- |
| ID | E09b |
| Versión | 0.2 |
| Elabora | Andrés (QA) |
| Revisa | Cada dueño escribe sus casos por PR |
| Aprueba | — |
| Estado | Borrador |
| Fecha | 2026-12-02 |
| Base en la guía | Tabla 7 (IS: casos y procedimientos de prueba) |

**Historial de versiones**

| Versión | Fecha | Autor | Cambio |
| --- | --- | --- | --- |
| 0.1 | 2026-11-28 | Equipo | Plantilla inicial del repositorio |
| 0.2 | 2026-12-02 | Andrés | Casos de evaluaciones (CP-EVAL), resumen y tablero (CP-M5), rendimiento, E2E y contenido |
| 0.3 | 2026-12-06 | Jordy | Casos del backend base (CP-BASE-01 a CP-BASE-19); CP-M6-04 con «—» según la decisión del CL |
| 0.4 | 2026-12-06 | Jordy | CP-M6-06 y CP-M6-07: descarga del reporte desde el frontend |
| 0.5 | 2026-12-07 | Andrés | CP-RNF-05 y CP-RNF-06 (hallazgo H-05 de la verificación de E05); CP-M5-11 habla del porcentaje de la organización, como E05 v0.4; CP-EVAL-09 agrega las reglas de enlace que ya probaba el código. Se incluyen también CP-EVAL-15 a CP-EVAL-18, CP-M5-14 y CP-M5-15 y la corrección de CP-EVAL-10 y CP-M5-04, del 2026-12-06 |
| 0.7 | 2026-12-08 | Andrés | CP-M5-16: la evaluación más reciente de una norma cuenta aunque esté vacía (decisión del CL del 2026-12-07); CP-M5-07 ya no está pendiente. La v0.6 es la de Jordy en el PR #50 |
| 0.6 | 2026-12-07 | Jordy | CP-BASE-18 (CORS) pasa de RNF-05 a RNF-06: comprueba la configuración necesaria para ejecutar el frontend y el backend en otro equipo (H-12 de la verificación de E05) |
| 0.8 | 2026-12-08 | Andrés | CP-M5-17: filtro de las brechas por proceso y por responsable, parte aceptada de la SC-01 (amplía RF-12). Tras la revisión de Julio en el PR #54, el caso agrega la secuencia en que una opción desaparece y reaparece tras «Actualizar» |
| 0.9 | 2026-12-09 | Andrés | CP-M5-13 deja de pedir un campo `c_sin_evidencia` en la API y pasa a un aviso en el detalle del tablero (opción B1, aprobada por el CL el 2026-12-08), calculado con el número de evidencias que el resumen ya trae; comprueba cero, uno y varios ítems «Cumple» sin evidencia y el mismo porcentaje antes y después |
| 0.10 | 2026-12-09 | Andrés | CP-EVAL-19: una evidencia sin descripción se rechaza si es un enlace y se guarda con el nombre del archivo si es un archivo (H-13 de la verificación de E05, RF-08). CP-EVAL-09 y CP-EVAL-16 ya cubrían una parte |

---


Convención: `CP-<módulo>-NN`. Cada caso referencia su requisito.

| ID | Requisito | Precondición | Pasos / datos | Resultado esperado | Autor |
| --- | --- | --- | --- | --- | --- |
| CP-M1-01 | RF-01 | Catálogo de la Tabla 6 | Abrir la biblioteca y una ficha desde el índice, buscar por código y palabra del título, probar sin coincidencias y limpiar el filtro | El índice muestra todas las partes agrupadas. La búsqueda filtra, informa si no encuentra resultados y restaura el listado al limpiar. | Julio |
| CP-M1-02 | RF-03 | Biblioteca con varias partes | Abrir el mapa y seleccionar una parte | El mapa agrupa las partes y abre la ficha con el código elegido. | Julio |
| CP-M2-01 | RF-02 | Fichas 29110-1-1 y 29110-4-1 disponibles | Abrir 29110-1-1, comprobar los campos y seguir el vínculo a 29110-4-1 | Se muestran los campos y fuentes de E05 y se abre la ficha vinculada. | Julio |
| CP-M3-01 | RF-04 | Fichas con los tipos de acceso disponibles | Comparar las etiquetas y activar los botones de las fichas | Cada destino corresponde a la norma y al tipo indicado. Se registran URL, fecha y resultado. | Julio |
| CP-M4-01 | RNF-01 | Usuario nuevo con permiso y evaluación disponible | Empezar en la ficha y contar los clics hasta marcar un ítem | El ítem queda marcado en uno o dos clics. | Julio |
| CP-M1-03 | RNF-07 | Flujo M1–M3 disponible en pantalla de escritorio y móvil | Recorrer índice, búsqueda (con y sin coincidencias), mapa y ficha con teclado. Medir el contraste del texto contra su fondo efectivo, incluidos marcador de posición, enlace y estados de foco y cursor. Aplicar el [procedimiento de contraste](resultados/2026-12-08-contraste-m1-m3.md). | Se completa el flujo con foco visible. El contraste es al menos 4,5:1 en texto normal y 3:1 en texto grande. Las imágenes informativas tienen alternativa textual. | Julio |
| CP-CALC-01 | RF-09/10 | Lista de 10 ítems | Sin respuestas | 0 %, «No iniciado» | Andrés |
| CP-CALC-02 | RF-09/10 | 10 ítems | C=10 | 100 %, «Conforme» | Andrés |
| CP-CALC-03 | RF-09/10 | 10 ítems | C=5, P=2, NC=1, NA=2 | 75 %, «En progreso» | Andrés |
| CP-CALC-04 | RF-10 | 10 ítems | C=4, NC=6 | 40 %, «En progreso» | Andrés |
| CP-CALC-05 | RF-10 | 10 ítems | C=8, NC=2 | 80 %, «Casi conforme» | Andrés |
| CP-CALC-06 | RF-10 | 5 ítems | NA=5 | Sin %, «No aplica» (ADR 0002) | Andrés |
| CP-CALC-07 | RF-10 | 10 ítems | NC=10 | 0 %, «En inicio» (ADR 0002) | Andrés |
| CP-CALC-08 | RF-10 | 1000 ítems | C=399, NC=601 | 39,9 %, «En inicio» (justo bajo el límite de 40) | Andrés |
| CP-CALC-09 | RF-10 | 1000 ítems | C=399, P=1, NC=600 (exacto 39,95) | Entrega 39,9 %, «En inicio»; nunca «40,0 %» (ADR 0002 §5) | Andrés |
| CP-CALC-10 | RF-10 | 1000 ítems | C=799, P=1, NC=200 (exacto 79,95) | 79,9 %, «En progreso» | Andrés |
| CP-CALC-11 | RF-10 | 1000 ítems | C=999, P=1 (exacto 99,95) | 99,9 %, «Casi conforme»; «Conforme» solo con 100 exacto | Andrés |
| CP-CALC-12 | RF-09 | 100 ítems | C=29, NC=71; luego C=57, NC=43 | 29,0 % y 57,0 % (sin error de coma flotante; ADR 0002 §5) | Andrés |
| CP-CALC-13 | RF-09/10 | 10 ítems | C=5 y 5 sin responder | 50 %, «En progreso» (sin responder equivale a NC) | Andrés |
| CP-CALC-14 | RF-10 | 10 ítems | NA=1 y 9 sin responder | 0 %, «En inicio» (ADR 0002 §3) | Andrés |
| CP-CALC-15 | RF-07 | 10 ítems | Un ítem con el valor «X» | Error de validación (`ValueError`) | Andrés |
| CP-CALC-16 | RF-09 | Norma A de 2 ítems con C=2; norma B de 100 ítems con C=50 y NC=50 | Cumplimiento de la organización | 75 %, «En progreso» (promedio simple de normas; ADR 0002 §4) | Andrés |
| CP-CALC-17 | RF-09 | Norma A de 10 ítems con C=10; norma B de 5 ítems con NA=5 | Cumplimiento de la organización | 100 %, «Conforme» (B «No aplica» queda excluida) | Andrés |
| CP-CALC-18 | RF-09/10 | Dos normas con todos sus ítems NA | Cumplimiento de la organización | Sin %, «No aplica» | Andrés |
| CP-CALC-19 | RF-09/10 | Organización sin normas evaluadas | Cumplimiento de la organización | 0 %, «No iniciado» | Andrés |
| CP-CALC-20 | RF-09 | Norma A de 10 ítems con C=10; norma B de 10 ítems sin responder | Cumplimiento de la organización | 50 %, «En progreso» (B «No iniciado» cuenta 0) | Andrés |
| CP-CALC-21 | RF-10 | Dos normas, ninguna con respuestas | Cumplimiento de la organización | 0 %, «No iniciado» | Andrés |
| CP-FAM-01 | RF-16 | Admin autenticado | Registrar ISO/IEC 25010 con 1 norma, 2 apartados, 5 ítems sin reiniciar | Aparece en selector, biblioteca y tablero | Ricardo |
| CP-SEG-01 | RNF-03 | Usuario consultor | POST /admin/familias | 403 | Ricardo |
| CP-M6-01 | RF-13 | Resumen coherente con la fórmula de 4.5. Datos simulados: C=2, P=1, NC=1 (62,5 %). Con la ruta: CP-CALC-03 (75 %) | Generar el reporte | PDF con organización, norma, fechas, responsable, porcentaje y estado iguales a M5, ítems y brechas (NC y P) | Jordy |
| CP-M6-02 | RF-13 | Evaluación sin respuestas | Generar el reporte | PDF con 0,0 % y «No iniciado» | Jordy |
| CP-M6-03 | RF-13 | Sin sesión; luego con sesión y un ID inexistente | GET /evaluaciones/{id}/reporte | 401; luego 404 con `{"detail": ...}` | Jordy |
| CP-M6-04 | RF-13 | Todos los ítems NA: porcentaje nulo y estado «No aplica» (propuesta de ADR 0002) | Generar el reporte | PDF generado; muestra «—» en lugar del porcentaje y el estado «No aplica» (ADR 0002 §6) | Jordy |
| CP-M6-05 | RF-13 | Porcentajes 39,96; 79,96; 99,96 y 100 | Generar el reporte | Se muestran 39,9 %; 79,9 %; 99,9 % y 100,0 % (truncado, coma decimal). Nunca se muestra un umbral de la Tabla 4 que el valor no alcanzó | Jordy |
| CP-M6-06 | RF-13 | Frontend con `VITE_API_URL`; sesión iniciada; evaluación existente | Pulsar «Descargar reporte PDF» en el tablero | Se pide `GET /evaluaciones/{id}/reporte` con el token y se descarga el PDF con el nombre de `Content-Disposition` (ADR 0003) | Jordy |
| CP-M6-07 | RF-13 | Frontend conectado; evaluación inexistente, sesión vencida o respuesta que no es PDF; luego modo demostración | Pulsar el botón | Se muestra el `detail` del backend y no se descarga nada; en modo demostración el botón queda deshabilitado con su aviso | Jordy |
| CP-BASE-01 | RF-01, RF-02 | Base vacía; fichas en `contenido/normas/` | Iniciar el backend y consultar `GET /salud` | Se publican todas las fichas válidas, sin errores de carga | Jordy |
| CP-BASE-02 | RF-16 | Contenido cargado | `GET /familias` sin sesión | 200 con id, nombre y descripción de cada familia | Jordy |
| CP-BASE-03 | RF-01 | Contenido cargado | `GET /familias/{id}/normas` | Una fila por norma con id y los seis campos acordados, agrupadas por tipo de documento | Jordy |
| CP-BASE-04 | RF-02, RF-04 | Contenido cargado | `GET /familias/{id}/normas/29110-5-4` | La ficha es idéntica al JSON del repositorio, con enlace oficial y tipo de acceso | Jordy |
| CP-BASE-05 | RF-01, RF-16 | Contenido cargado | Familia inexistente; código inexistente; código de otra familia | 404 con `detail` de texto | Jordy |
| CP-BASE-06 | RNF-05 | — | `GET /familias/0/normas` | 422 con `detail` de texto (error normalizado) | Jordy |
| CP-BASE-07 | RF-14 | Contenido cargado | Reiniciar el backend con la misma base | No se crean versiones nuevas: todas las fichas quedan «sin cambios» | Jordy |
| CP-BASE-08 | RNF-03 | Administrador inicial | `POST /auth/login` con el correo en mayúsculas | 200 con token, tipo bearer y usuario (id, nombre, correo, rol), sin hash | Jordy |
| CP-BASE-09 | RNF-03 | Usuario deshabilitado | Login con contraseña incorrecta, correo inexistente y usuario deshabilitado | 401 en los tres casos | Jordy |
| CP-BASE-10 | RNF-03 | Sesión iniciada | `GET /auth/yo` con token, sin token y con token inválido | 200; luego 401 y 401 | Jordy |
| CP-BASE-11 | RF-15, RNF-03 | Usuarios consultor y evaluador | `POST /admin/familias` sin sesión y con cada rol | 401 sin sesión; 403 para consultor y evaluador (cubre CP-SEG-01) | Jordy |
| CP-BASE-12 | RF-15, RF-16 | Administrador autenticado | Crear la familia ISO/IEC 25010, repetirla e importar una norma | 201; el nombre repetido da 422; la norma aparece en el índice de la nueva familia sin reiniciar (parte de CP-FAM-01) | Jordy |
| CP-BASE-13 | RF-15 | Administrador autenticado | Importar una ficha a la que le falta el enunciado de un ítem | 422 que nombra el campo; el índice no cambia (sin carga parcial) | Jordy |
| CP-BASE-14 | RF-15 | Administrador autenticado | Importar una ficha de otra familia; luego una con menos de 5 ítems | 422 en ambos casos (sección 6 de la guía) | Jordy |
| CP-BASE-15 | RF-14, RF-15 | Norma 29110-5-3 cargada | Importar la misma ficha; luego una versión editada en YAML | 409 sin cambios; luego 201 con la versión 2 vigente y la versión 1 conservada | Jordy |
| CP-BASE-16 | RF-09, RF-10, RF-12 | Evaluación de 29110-5-4 con C, P, NC y NA | Construir el resumen | Conteos, porcentaje y estado del motor (ADR 0002), brechas NC antes que P, evidencias por ítem | Jordy |
| CP-BASE-17 | RF-10 | Evaluación sin respuestas; evaluación con todo NA | Construir el resumen | 0 % y «No iniciado»; luego porcentaje nulo y «No aplica» | Jordy |
| CP-BASE-18 | RNF-06 | Frontend en `http://localhost:5173` | Petición CORS de verificación a `/familias` | El backend permite el origen del frontend | Jordy |
| CP-BASE-19 | RF-16 | — | Buscar «29110» en el código de `backend/app` | No aparece fuera del nombre del sistema (guía 4.1) | Jordy |
| CP-EVAL-01 | RF-05 | Evaluador autenticado | `POST /organizaciones` con nombre «SoftAndes S.A.S.», 4 personas y perfil «Básico»; luego `GET /organizaciones` | 201 con un `id`; la organización aparece en la lista con los mismos datos | Andrés |
| CP-EVAL-02 | RF-05 | Evaluador autenticado | `POST /organizaciones` sin nombre; luego con `numero_personas` = 0 | 422 en ambos; no se crea ninguna organización | Andrés |
| CP-EVAL-03 | RF-06 | Organización registrada y norma 29110-5-4 cargada | `POST /evaluaciones` con la organización y la norma; luego `GET /evaluaciones/{id}/resumen` | 201; el resumen lista los apartados en su orden y todos los ítems de la norma sin respuesta; `conteos.sin_responder` es el total de ítems; 0 %, «No iniciado» | Andrés |
| CP-EVAL-04 | RF-07 | Evaluación creada | `PUT /evaluaciones/{id}/respuestas/{item_id}` con valor C, luego P, NC, NA y por último `null` sobre el mismo ítem; `GET` del resumen tras cada paso | 200 en cada paso; el resumen muestra el valor enviado; con `null` el ítem vuelve a «sin responder» | Andrés |
| CP-EVAL-05 | RF-07 | Evaluación creada con un ítem en C | `PUT` con valor «X»; luego con «c» en minúscula | 422 en ambos; el ítem conserva C | Andrés |
| CP-EVAL-06 | RF-07 | Ítem ya respondido | `PUT` dos veces al mismo ítem con valores distintos | Queda una sola respuesta por ítem (mismo `id`) con el último valor | Andrés |
| CP-EVAL-07 | RF-08 | Evaluación creada | `PUT` con responsable, fecha y observación; luego otro ítem sin fecha; leer el resumen | El ítem muestra responsable, fecha y observación; sin fecha se usa la del día | Andrés |
| CP-EVAL-08 | RF-08 | Ítem respondido | `POST /respuestas/{id}/evidencias` con descripción y enlace; luego `GET` de las evidencias | 201; el `GET` la lista; el ítem muestra `evidencias` = 1 | Andrés |
| CP-EVAL-09 | RF-08 | Evaluador autenticado | `POST` de evidencia a una respuesta inexistente (`id` 999999); luego a una existente sin descripción, con la descripción en blanco, con un enlace `ftp://`, `javascript:`, sin dirección o que no es una dirección, y con tipo «archivo» y la ruta de un enlace | 404 y 422; no se crea ninguna evidencia | Andrés |
| CP-EVAL-10 | RF-06 | Evaluación de la norma A; ítem de la norma B | `PUT` de la respuesta de un ítem de la norma B; luego de un ítem con `id` inexistente | 422 con «no pertenece a la norma de esta evaluación» en el primero y 404 en el segundo (contrato); no se guarda ninguna respuesta | Andrés |
| CP-EVAL-11 | RNF-03 | Un consultor y una petición sin sesión | `POST /organizaciones`, `POST /evaluaciones`, `PUT` de respuesta y `POST` de evidencia; luego `GET` del resumen | Las escrituras dan 403 al consultor y 401 sin sesión; el `GET` da 200 al consultor y 401 sin sesión | Andrés |
| CP-EVAL-12 | RNF-02 | Evaluación con 3 respuestas y una evidencia | Cerrar y volver a abrir la aplicación; leer el resumen | Los mismos valores, la misma evidencia y el mismo porcentaje | Andrés |
| CP-EVAL-13 | RF-06, RF-07 | Evaluación abierta en la interfaz | Marcar un ítem como C desde la lista y recargar la página | El ítem sigue en C tras recargar y el avance sube sin recargar a mano | Andrés |
| CP-EVAL-14 | RF-06 | Norma 29110-5-1-2 cargada | Abrir su lista de verificación | La lista está organizada por proceso, actividad y tarea, en el orden de los apartados de la ficha | Andrés |
| CP-EVAL-15 | RF-07, RF-08 | Evaluación creada | `PUT` sin `valor`; con un campo que el contrato no tiene; con `fecha` nula o mal escrita; con un responsable de más de 200 caracteres; luego un `PUT` que solo cambia el valor de un ítem que ya tenía responsable, fecha y observación | 422 en los cuatro primeros; en el último el valor cambia y el responsable, la fecha y la observación se conservan | Andrés |
| CP-EVAL-16 | RF-08 | Respuesta existente | `POST /respuestas/{id}/archivos` con un PDF cuyo nombre trae carpetas; con exactamente 10 MiB; con 10 MiB y un byte; con un archivo vacío; sin archivo; a una respuesta inexistente | 201 con `tipo` «archivo» y un nombre interno de 32 caracteres hexadecimales, sin la ruta del disco; 201 con 10 MiB; 413 con 10 MiB y un byte, sin dejar archivo ni evidencia; 422 si está vacío o falta; 404 | Andrés |
| CP-EVAL-17 | RF-06 | Evaluador autenticado | `POST /evaluaciones` con una organización o una norma inexistente y con `evaluador_id` o `fecha` en el cuerpo; `GET` del resumen de una evaluación y de una organización inexistentes | 404 en los inexistentes y 422 si se envían campos de más; el evaluador y la fecha salen de la sesión y del servidor | Andrés |
| CP-EVAL-18 | RF-08 | Respuesta con una evidencia y un ítem sin responder; un consultor autenticado | `GET /evaluaciones/{id}/resumen` y luego `GET /respuestas/{id}/evidencias` con el `respuesta_id` del ítem | Cada ítem trae `respuesta_id` (nulo si no se respondió); el consultor puede listar las evidencias aunque no pueda escribir | Andrés |
| CP-EVAL-19 | RF-08 | Evaluación con un ítem respondido (C) y un evaluador autenticado | **Enlace:** `POST /respuestas/{id}/evidencias` sin el campo `descripcion`, con la descripción vacía y con solo espacios; luego con «  Acta  ». **Archivo:** `POST /respuestas/{id}/archivos` sin el campo `descripcion` (archivo `carpeta/informe.pdf`), con solo espacios (archivo `otro.txt`) y con un nombre que queda vacío al quitar las carpetas (`/`) | **Enlace:** 422 las tres primeras veces y no se crea ninguna evidencia; con «  Acta  » 201 y la descripción queda «Acta». **Archivo:** 201 las tres veces, con la descripción «informe.pdf», «otro.txt» y «Archivo adjunto»; el ítem muestra `evidencias` = 3 | Andrés |
| CP-M5-01 | RF-09, RF-10 | Evaluación de 10 ítems con C=5, P=2, NC=1, NA=2 (CP-CALC-03) | `GET /evaluaciones/{id}/resumen` | `porcentaje` 75.0, estado «En progreso» y conteos 5, 2, 1, 2 y 0 | Andrés |
| CP-M5-02 | RF-09 | Apartado A de 2 ítems con C=2; apartado B de 4 ítems con C=1 y NC=3 | `GET` del resumen | A 100.0; B 25.0; global 50.0, «En progreso». El global se calcula sobre todos los ítems: si fuera el promedio de apartados daría 62,5 | Andrés |
| CP-M5-03 | RF-10 | Evaluación con todos los ítems en NA | `GET` del resumen | `porcentaje` null y estado «No aplica»; respuesta 200, sin error | Andrés |
| CP-M5-04 | RF-12 | Evaluación con ítems C, P, NC, NA y 2 sin responder | `GET` del resumen | `brechas` trae solo los ítems P y NC, cada uno con el código del ítem, su valor y su acción de mejora (el enunciado, el responsable y el apartado se leen en `apartados`); las no conformes van primero; C, NA y los pendientes no aparecen; `sin_responder` = 2 | Andrés |
| CP-M5-05 | RF-12 | Evaluación sin ítems P ni NC | `GET` del resumen | `brechas` es una lista vacía, sin error | Andrés |
| CP-M5-06 | RF-09, RF-11 | Organización con dos normas evaluadas: A al 100 % y B al 50 % (ruta propuesta en el contrato) | `GET /organizaciones/{id}/resumen` | Organización 75.0, «En progreso»; las dos normas con su porcentaje y estado | Andrés |
| CP-M5-07 | RF-09 | Norma con dos evaluaciones: 2026-12-01 al 40 % y 2026-12-08 al 80 % (regla de «evaluación más reciente», aprobada por el CL el 2026-12-07) | `GET /organizaciones/{id}/resumen` | La norma cuenta con 80 %; si dos evaluaciones tienen la misma fecha, cuenta la de mayor `id` | Andrés |
| CP-M5-08 | RF-09, RF-10 | Organización sin evaluaciones | `GET /organizaciones/{id}/resumen` | 0.0, «No iniciado» y `normas` vacío | Andrés |
| CP-M5-09 | RF-14 | Misma organización y norma con tres evaluaciones en fechas distintas (ruta propuesta en el contrato) | `GET /evaluaciones?organizacion_id=…&norma_id=…`; crear una cuarta evaluación | Las tres, de la más reciente a la más antigua, cada una con su porcentaje y estado; las respuestas de las anteriores no cambian al crear la nueva; con la misma fecha va primero la de mayor `id` | Andrés |
| CP-M5-10 | RF-14 | Dos organizaciones con evaluaciones | `GET /evaluaciones?organizacion_id=` de la A; luego con un id inexistente | Solo las evaluaciones de A; 404 con el id inexistente | Andrés |
| CP-M5-11 | RF-11 | Evaluación con respuestas | Abrir el tablero en el navegador | Muestra el porcentaje de la organización y por norma, el estado escrito (no solo color), el gráfico de avance y la lista de brechas; coinciden con el resumen de la API | Andrés |
| CP-M5-12 | RF-10 | Evaluación de 10 ítems sin respuestas | Marcar ítems como C de a uno hasta llegar a 3, 4, 8 y 10 | «En inicio» con 3 (30 %), «En progreso» con 4 (40 %), «Casi conforme» con 8 (80 %) y «Conforme» con 10 (100 %), sin ninguna acción manual | Andrés |
| CP-M5-13 | RF-09 | Evaluación con 3 ítems en C y ninguna evidencia (aviso «Cumple sin evidencia», opción B1, aprobada por el CL el 2026-12-08) | `GET` del resumen; abrir el detalle de la norma en el tablero; adjuntar evidencia a un ítem y pulsar «Actualizar»; repetir hasta que quede un ítem sin evidencia y luego ninguno | El resumen trae `evidencias` por ítem, y el porcentaje, el estado y los conteos son los mismos con o sin evidencia; con 3 ítems el detalle avisa «3 ítems en «Cumple» no tienen evidencia adjunta», con 1 avisa «1 ítem en «Cumple» no tiene evidencia adjunta. El porcentaje lo cuenta como cumplido», y «Ver cuáles» lista solo los que no tienen evidencia; con ninguno el aviso no aparece; el porcentaje no cambia en ningún paso; la API, el contrato y el PDF no cambian | Andrés (ejecuta); verifica otro integrante |
| CP-M5-14 | RF-09, RF-10 | Organizaciones con normas evaluadas | Una norma al 100 % y otra con todos sus ítems en NA; otra organización con todas sus normas en NA; una organización con una norma al 100 % y otra sin respuestas | 100.0 «Conforme», porque la norma NA no entra al promedio; porcentaje nulo y «No aplica»; 50.0 «En progreso», porque la norma sin respuestas cuenta 0 (ADR 0002 §4) | Andrés |
| CP-M5-15 | RF-09, RF-11 | Organización con una norma de ISO/IEC 29110 y otra familia registrada | `GET /organizaciones/{id}/resumen?familia_id=…` con cada familia, con una inexistente y con 0 | Con la familia de la norma: 100.0 y una norma; con la otra: 0.0, «No iniciado» y `normas` vacía; 404 y 422 | Andrés |
| CP-M5-16 | RF-09 | Norma con dos evaluaciones: la de 2026-12-01 al 80 % y la de 2026-12-08 sin una sola respuesta (regla aprobada por el CL el 2026-12-07) | `GET /organizaciones/{id}/resumen`; luego `GET /evaluaciones?organizacion_id=` | El resumen cuenta la evaluación vacía: 0.0 y «No iniciado», con una sola fila para la norma; el historial lista las dos, la más reciente primero, con 0.0 y 80.0 | Andrés |
| CP-M5-17 | RF-12 (SC-01) | Detalle de una evaluación con brechas de varios apartados y responsables, algunas sin responsable | En «Brechas» elegir un proceso, luego un responsable, luego los dos a la vez, «Sin responsable» y por último «Quitar filtros». Con «Sin responsable» elegido, pasar esos ítems a «Cumple» desde otra sesión y pulsar «Actualizar»; devolverlos a su valor anterior y pulsar «Actualizar» otra vez | Las opciones solo incluyen apartados y responsables con al menos una brecha, con su cantidad, los apartados en el orden de la norma y «Sin responsable» al final; la lista muestra solo las brechas que cumplen el filtro, con las no conformes primero; el título pasa a «Brechas (n de N)» con «Mostrando n de N brechas.»; una combinación sin brechas muestra «Ninguna brecha coincide con los filtros elegidos. Quita alguno para ver más.»; «Quitar filtros» vuelve a las N; si tras «Actualizar» una opción ya no tiene brechas, ese filtro vuelve a «Todos» y no se reactiva solo si la brecha reaparece en otra «Actualizar» (revisión del #54); el porcentaje y las respuestas no cambian | Andrés |
| CP-RNF-04 | RNF-04 | Equipo de laboratorio; norma 29110-5-1-2 con la evaluación completa | Medir 10 cargas de la ficha, de la lista (resumen) y del tablero con las herramientas del navegador | Cada carga tarda menos de 2 s; se registran la mediana y el máximo de las 10 | Andrés |
| CP-RNF-05 | RNF-05 | Rama `develop` actualizada | Abrir `backend`, `frontend` y `scripts` y buscar su README; abrir cada módulo principal (`backend/app/api`, `backend/app/services`, `frontend/src/modules/*`) y buscar su docstring o comentario inicial; ver la última ejecución de la CI sobre `develop` | Los tres README explican la instalación; cada módulo principal tiene su docstring o comentario inicial; la CI está en verde. Se lista cada archivo que falte | Andrés (con cada dueño) |
| CP-RNF-06 | RNF-06 | Un equipo distinto al de desarrollo y una persona que no escribió el código; solo el manual técnico | Seguir el manual técnico para instalar y ejecutar el sistema; iniciar sesión; abrir la biblioteca y el tablero. Anotar cada paso que falle o no se entienda y el tiempo total | El sistema queda en marcha sin ayuda del equipo; los fallos y los pasos confusos quedan registrados en `docs/pruebas/resultados/` | Jordy y Ricardo |
| CP-E2E-01 | RF-05 a RF-12, RF-14 | Evaluador autenticado; norma 29110-5-4 cargada | Registrar SoftAndes S.A.S. (4 personas, perfil Básico); abrir la ficha; crear la evaluación; marcar ítems C, P, NC y NA; adjuntar una evidencia; abrir el tablero y sus brechas; recargar la página | El tablero muestra el porcentaje y el estado según el ADR 0002, el gráfico y las brechas; todo persiste al recargar | Andrés |
| CP-E2E-02 | RF-16 | Administrador autenticado | Registrar ISO/IEC 25010 con una norma desde la administración (como CP-FAM-01); seleccionarla; crear una organización y una evaluación de esa norma; abrir el tablero | La familia nueva funciona de punta a punta, sin recompilar ni reiniciar | Andrés |
| CP-E2E-03 | RNF-03 | Consultor autenticado | Abrir biblioteca, checklist y tablero; intentar editar desde la interfaz y por petición directa a la API | Puede consultar todo; los controles de edición no aparecen o están deshabilitados; la API responde 403 | Andrés |
| CP-CONT-01 | RF-02, RF-06 | Las 14 fichas JSON en `contenido/normas/` | Ejecutar `python scripts/fichas/ficha_md_a_json.py --validar`; luego comprobar a mano la lista de 29110-5-1-2 contra la Tabla 7 de la guía | `--validar` sin errores y con al menos 5 ítems por norma; 29110-5-1-2 incluye todas las tareas de GP.1 a GP.4 e IS.1 a IS.6 | Andrés |


## M7 · Gestión de usuarios (Ricardo, 2026-12-06)

| ID | Requisito | Precondición | Procedimiento | Resultado esperado | Dueño |
| --- | --- | --- | --- | --- | --- |
| CP-SEG-02 | RF-15, RNF-03 | Administrador y BD temporal | Crear cuenta, iniciar sesión, editar rol, deshabilitar y reactivar | Sin hash en salida; mismo token refleja rol; deshabilitada devuelve 401; identidad conservada | Ricardo |
| CP-SEG-03 | RF-15, RNF-03 | Consultor, evaluador y sin sesión | GET/POST/PUT/DELETE de usuarios | 403 para roles no admin y 401 sin sesión | Ricardo |
| CP-SEG-04 | RF-15, RNF-03 | Administrador | Contraseña corta, mayor a 72 bytes, rol inválido, correo repetido | 422 por datos; 409 por duplicado normalizado | Ricardo |
| CP-SEG-05 | RF-15, RNF-03 | Administrador actual | Retirar rol propio, deshabilitarse y operar sobre id inexistente | 409 protege acceso propio; 404 para inexistente | Ricardo |

Automatización: `backend/tests/test_admin_usuarios.py` (6 pruebas con parametrización).


## M7 contenido · Ricardo, 2026-12-07

| ID | Requisito | Precondición | Procedimiento | Resultado esperado | Dueño |
| --- | --- | --- | --- | --- | --- |
| CP-ADM-01 | RF-15 | Admin, familia y ficha temporal | Renombrar familia y eliminarla sin evaluaciones | Ficha vigente con nombre nuevo; familia eliminada | Ricardo |
| CP-ADM-02 | RF-14, RF-15 | Norma evaluada | Intentar borrar norma/familia y luego renombrar | 409 al borrar; renombrar conserva versión evaluada | Ricardo |
| CP-ADM-03 | RF-15 | Norma no evaluada | Retirar un ítem; consultar apartado inexistente; borrar norma | Nueva versión válida; 404; eliminación sin historial | Ricardo |
| CP-ADM-04 | RNF-03 | Consultor y sin sesión | Intentar borrar familia, norma y apartado | 403 o 401, sin cambios | Ricardo |

Pruebas en backend/tests/test_admin_contenido.py. La revisión de la pantalla y de los casos completos
sigue siendo necesaria para cerrar RF-15; los casos anteriores no acreditan despliegue ni E06.

## Instalador y recarga M7 · Ricardo, 2026-12-08

| ID | Requisito | Precondición | Procedimiento | Resultado esperado | Dueño |
| --- | --- | --- | --- | --- | --- |
| CP-ADM-05 | RF-15 | API real, administrador, familias A y B | Crear y seleccionar B; importar ficha; abrir editor; eliminar B sin evaluaciones | Muestra B sin datos de A; importar actualiza lista; el editor permanece visible al abrir; tras borrar selecciona A sin consulta de B inexistente ni error 404 | Ricardo |
| CP-INST-01 | RNF-02, RNF-05 | Docker Desktop; copia sin .env ni acceso-local.txt | Iniciar, acceder con docente, registrar datos; detener/iniciar y comprobar datos y credenciales | Genera claves, rol evaluador sin Administración, salud y SPA reales; conserva volumen y JWT | Ricardo |

CP-INST-01 es una comprobación local del paquete. CP-RNF-06 sigue exigiendo instalación en otro equipo por alguien ajeno a la implementación.
