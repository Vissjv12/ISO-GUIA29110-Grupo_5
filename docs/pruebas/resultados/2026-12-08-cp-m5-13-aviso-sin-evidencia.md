# Prueba del aviso «Cumple sin evidencia» (CP-M5-13, opción B1) · 2026-12-08

Registro de lo que se comprobó en el aviso del detalle del tablero. **Es una propuesta pendiente de la decisión del CL**
sobre «C sin evidencia» (sesión E06 del 2026-12-08): si el CL elige no cambiar nada, este trabajo no se integra.
La ejecutó Andrés, autor del cambio.

## Qué hace

En el detalle de una norma, si hay ítems en «Cumple» sin ninguna evidencia adjunta, el tablero muestra el aviso
«n ítems en «Cumple» no tienen evidencia adjunta. El porcentaje los cuenta como cumplidos; este aviso no lo cambia.»
y un desplegable «Ver cuáles» con el código, el enunciado y el apartado de cada uno.

- **No cambia** la fórmula de la guía (§4.5), el ADR 0002, el porcentaje, el estado, la API, el contrato ni el reporte PDF.
- Se calcula en el frontend con el número de evidencias de cada ítem (`evidencias`), que el resumen ya entrega.
- No aparece en el PDF ni en el resumen de la organización.

## Pruebas automáticas

| Prueba | Qué comprueba |
| --- | --- |
| `formato.test.mjs` (2 pruebas nuevas, suite de 40) | Solo cuenta ítems en C con 0 evidencias; ignora C con evidencia, P, NC, NA y sin responder; un ítem sin el dato `evidencias` cuenta como sin evidencia; sin ítems no hay aviso |
| `test_cp_m5_13_…` en `test_evaluaciones.py` | Con dos ítems en C y una sola evidencia, el resumen trae `evidencias` = 1 y 0, y el porcentaje, el estado y los conteos son idénticos antes y después de adjuntarla |

Para comprobar que sirven se rompió el código a propósito y se restauraron los archivos:

| Cambio hecho a propósito | Resultado |
| --- | --- |
| El aviso cuenta también los ítems en C con evidencia | Fallaron las 2 pruebas del frontend |
| El resumen siempre devuelve `evidencias` = 0 | Fallaron CP-M5-13 y CP-EVAL-08 en Pytest |

## Prueba manual

Entorno: igual que `2026-12-08-sc01-filtro-brechas.md` (backend local con base temporal, frontend compilado con
`VITE_API_URL=/`, navegador integrado a 1024 × 768, datos sembrados por un script desechable fuera del repositorio).
Evaluación de 29110-5-4 con tres ítems en C: uno con evidencia y dos sin ella.

| Qué se hizo | Resultado |
| --- | --- |
| Abrir el detalle de la norma | Aviso «2 ítems en «Cumple» no tienen evidencia adjunta…»; «Ver cuáles» lista TE.PM.2.1 y TE.SI.3.4 y no el que tiene evidencia (captura: `2026-12-08-cp-m5-13-aviso-sin-evidencia.png`). Cumplimiento 34,3 % «En inicio» |
| Adjuntar evidencia a esos dos ítems por la API y pulsar «Actualizar» | El aviso desaparece; el cumplimiento sigue en 34,3 %, igual que antes de adjuntar |

## Si el CL elige esta opción, falta

- Actualizar los textos que dicen «C sin evidencia pendiente»: `openapi.yaml` (descripción del resumen y nota final),
  `arquitectura.md`, `modelo-er.md`, `informe-tecnico.md`, `validacion.md`, `verificacion-e05.md` (H-07) y
  `decisiones-cl-2026-12-07.md`; la matriz (RF-09) y el manual (`06-tablero.qmd`).
- Si el CL prefiere que el dato esté en la API y en el PDF (opción B2), este aviso sirve de base, pero falta el campo
  `c_sin_evidencia` en `resumen.py`, el contrato y el reporte.

## Lo que no se comprobó

- Lector de pantalla o solo teclado (el desplegable es un `<details>` nativo), la vista en celular y otros navegadores.
- El aviso con la norma 29110-5-1-2 (su ficha está en otro PR).
- La CI de GitHub con este cambio: la suite completa se corrió solo en el equipo de Andrés (Python 3.14.6, la CI usa 3.12).

## Suites completas en el equipo de Andrés

| Suite | Resultado |
| --- | --- |
| `npm test` (frontend) | 40 aprobadas (38 con el filtro de SC-01 y 2 de este aviso) |
| `npm run build` | Compila |
| Pytest (backend) | 135 aprobadas, con la prueba nueva de CP-M5-13 |
