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
| CP-FAM-01 | RF-16 | Admin autenticado | Registrar ISO/IEC 25010 con 1 norma, 2 apartados, 5 ítems sin reiniciar | Aparece en selector, biblioteca y tablero | Ricardo |
| CP-SEG-01 | RNF-03 | Usuario consultor | POST /admin/familias | 403 | Ricardo |
