# E09b · Casos y procedimientos de prueba

| Campo | Valor |
| --- | --- |
| ID | E09b |
| Versión | 0.1 |
| Elabora | Andrés (QA) |
| Revisa | Cada dueño escribe sus casos por PR |
| Aprueba | — |
| Estado | Borrador |
| Fecha | AAAA-MM-DD |
| Base en la guía | Tabla 7 (IS: casos y procedimientos de prueba) |

**Historial de versiones**

| Versión | Fecha | Autor | Cambio |
| --- | --- | --- | --- |
| 0.1 | AAAA-MM-DD | | Creación |

---


Convención: `CP-<módulo>-NN`. Cada caso referencia su requisito.

| ID | Requisito | Precondición | Pasos / datos | Resultado esperado | Autor |
| --- | --- | --- | --- | --- | --- |
| CP-M1-01 | RF-01 | Catálogo de la Tabla 6 | Abrir la biblioteca y una ficha desde el índice, buscar por código y palabra del título, probar sin coincidencias y limpiar el filtro | El índice muestra todas las partes agrupadas. La búsqueda filtra, informa si no encuentra resultados y restaura el listado al limpiar. | Julio |
| CP-M1-02 | RF-03 | Biblioteca con varias partes | Abrir el mapa y seleccionar una parte | El mapa agrupa las partes y abre la ficha con el código elegido. | Julio |
| CP-M2-01 | RF-02 | Fichas 29110-1-1 y 29110-4-1 disponibles | Abrir 29110-1-1, comprobar los campos y seguir el vínculo a 29110-4-1 | Se muestran los campos y fuentes de E05 y se abre la ficha vinculada. | Julio |
| CP-M3-01 | RF-04 | Fichas con los tipos de acceso disponibles | Comparar las etiquetas y activar los botones de las fichas | Cada destino corresponde a la norma y al tipo indicado. Se registran URL, fecha y resultado. | Julio |
| CP-M4-01 | RNF-01 | Usuario nuevo con permiso y evaluación disponible | Empezar en la ficha y contar los clics hasta marcar un ítem | El ítem queda marcado en uno o dos clics. | Julio |
| CP-M1-03 | RNF-07 | Flujo M1–M3 disponible | Recorrer y operar los controles con teclado. Comprobar foco, contraste y alternativas textuales. | Se completa el flujo con teclado, el foco es visible y las imágenes informativas tienen alternativa textual. | Julio |
| CP-CALC-01 | RF-09/10 | Lista de 10 ítems | Sin respuestas | 0 %, «No iniciado» | Andrés |
| CP-CALC-02 | RF-09/10 | 10 ítems | C=10 | 100 %, «Conforme» | Andrés |
| CP-CALC-03 | RF-09/10 | 10 ítems | C=5, P=2, NC=1, NA=2 | 75 %, «En progreso» | Andrés |
| CP-CALC-04 | RF-10 | 10 ítems | C=4, NC=6 | 40 %, «En progreso» | Andrés |
| CP-CALC-05 | RF-10 | 10 ítems | C=8, NC=2 | 80 %, «Casi conforme» | Andrés |
| CP-CALC-06 | RF-10 | 5 ítems | NA=5 | Sin %, «No aplica» (ADR 0002) | Andrés |
| CP-CALC-07 | RF-10 | 10 ítems | NC=10 | 0 %, «En inicio» (ADR 0002) | Andrés |
| CP-FAM-01 | RF-16 | Admin autenticado | Registrar ISO/IEC 25010 con 1 norma, 2 apartados, 5 ítems sin reiniciar | Aparece en selector, biblioteca y tablero | Ricardo |
| CP-SEG-01 | RNF-03 | Usuario consultor | POST /admin/familias | 403 | Ricardo |
| CP-M6-01 | RF-13 | Evaluación con C=5, P=2, NC=1, NA=2 (CP-CALC-03) | GET /evaluaciones/{id}/reporte | PDF descargable con organización, norma, fechas, responsable, 75 %, «En progreso», ítems y 3 brechas | Jordy |
| CP-M6-02 | RF-13 | Evaluación sin respuestas | Generar el reporte | PDF con 0 % y «No iniciado» | Jordy |
| CP-M6-03 | RF-13 | Sin sesión; luego con sesión y un ID inexistente | GET /evaluaciones/{id}/reporte | 401; luego 404 con `{"detail": ...}` | Jordy |
