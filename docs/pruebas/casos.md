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
| CP-M6-01 | RF-13 | Evaluación con C=5, P=2, NC=1, NA=2 (CP-CALC-03) | GET /evaluaciones/{id}/reporte | PDF descargable con organización, norma, fechas, responsable, 75 %, «En progreso», ítems y 3 brechas | Jordy |
| CP-M6-02 | RF-13 | Evaluación sin respuestas | Generar el reporte | PDF con 0 % y «No iniciado» | Jordy |
| CP-M6-03 | RF-13 | Sin sesión; luego con sesión y un ID inexistente | GET /evaluaciones/{id}/reporte | 401; luego 404 con `{"detail": ...}` | Jordy |
