# Prueba del aviso «Cumple sin evidencia» (CP-M5-13, opción B1) · 2026-12-09

Registro de lo que se comprobó en el aviso del detalle del tablero. El CL aprobó la opción B1 el 2026-12-08
([decisiones-cl-2026-12-08.md](../../requisitos/decisiones-cl-2026-12-08.md)): un aviso en el tablero, sin cambiar la
fórmula, la API ni el PDF, que debe poder desaparecer al adjuntar una evidencia y actualizar. La ejecutó Andrés, autor
del cambio, así que **no sustituye la verificación de otro integrante** que pide la decisión del CL.

## Qué hace

En el detalle de una norma, si hay ítems en «Cumple» sin ninguna evidencia adjunta, el tablero muestra el aviso
«n ítems en «Cumple» no tienen evidencia adjunta. El porcentaje los cuenta como cumplidos; este aviso no lo cambia.»
(en singular con un solo ítem: «1 ítem … no tiene … lo cuenta como cumplido») y un desplegable «Ver cuáles» con el
código, el enunciado y el apartado de cada uno.

- **No cambia** la fórmula de la guía (§4.5), el ADR 0002, el porcentaje, el estado, la API, el contrato ni el reporte PDF.
- Se calcula en el frontend con el número de evidencias de cada ítem (`evidencias`), que el resumen ya entrega.
- No aparece en el PDF ni en el resumen de la organización.

## Pruebas automáticas

| Prueba | Qué comprueba |
| --- | --- |
| `formato.test.mjs` (2 pruebas de CP-M5-13) | Solo cuenta ítems en C con 0 evidencias; ignora C con evidencia, P, NC, NA y sin responder; un ítem sin el dato `evidencias` cuenta como sin evidencia; sin ítems no hay aviso |
| `test_cp_m5_13_…` en `test_evaluaciones.py` | Con dos ítems en C y una sola evidencia, el resumen trae `evidencias` = 1 y 0, y el porcentaje, el estado y los conteos son idénticos antes y después de adjuntarla |

Para comprobar que sirven se rompió el código a propósito el 2026-12-08 y se restauraron los archivos (la lógica de
`cumpleSinEvidencia` no cambió desde entonces):

| Cambio hecho a propósito | Resultado |
| --- | --- |
| El aviso cuenta también los ítems en C con evidencia | Fallaron las 2 pruebas del frontend |
| El resumen siempre devuelve `evidencias` = 0 | Fallaron CP-M5-13 y CP-EVAL-08 en Pytest |

## Prueba en pantalla: cero, uno y varios

Entorno: backend local (`uvicorn`) con base de datos y carpeta de evidencias temporales, frontend compilado con
`VITE_API_URL=/` a partir de la rama ya fusionada con `develop` (incluye SC-01 y SC-03), navegador integrado de la
aplicación de Claude, datos sembrados por un script desechable fuera del repositorio. Un administrador de prueba creado
solo en esa base. La evaluación es de 29110-5-4 con tres ítems en C y ninguna evidencia. Las evidencias se adjuntaron
por la API (un enlace por ítem), como lo haría otra persona desde otra sesión, y después se pulsó «Actualizar».

| Ítems en C sin evidencia | Qué se vio en el tablero | Cumplimiento |
| --- | --- | --- |
| 3 (inicio) | «3 ítems en «Cumple» no tienen evidencia adjunta…»; «Ver cuáles» lista TE.PM.1.2, TE.PM.2.1 y TE.SI.3.4 (captura: `2026-12-09-cp-m5-13-aviso-sin-evidencia.png`) | 34,3 % «En inicio» |
| 2 (evidencia en TE.PM.1.2) | «2 ítems …»; la lista ya no incluye TE.PM.1.2 | 34,3 % «En inicio» |
| 1 (evidencia en TE.PM.2.1) | «1 ítem en «Cumple» no tiene evidencia adjunta. El porcentaje lo cuenta como cumplido…»; solo TE.SI.3.4 | 34,3 % «En inicio» |
| 0 (evidencia en TE.SI.3.4) | El aviso desaparece; queda solo la nota «Quedan 4 ítems sin responder.» | 34,3 % «En inicio» |

El resumen por la API coincidió en cada paso: 34,3 %, «En inicio» y la lista de ítems en C sin evidencia que
predice la pantalla.

**Un defecto encontrado y corregido en esta prueba.** Con un solo ítem el aviso decía «1 ítem … no tiene evidencia»
y a continuación «El porcentaje **los** cuenta como cumplidos» (plural). Se corrigió en `Tablero.jsx` (singular:
«lo cuenta como cumplido»), se recompiló, se volvió a iniciar sesión y se comprobó el paso de «1 ítem» con el texto
corregido. El texto de los pasos de 3 y 2 ítems no cambió con la corrección.

## Lo que no se comprobó

- La redacción singular/plural del aviso no tiene prueba automática: el proyecto prueba solo la lógica de `formato.mjs`
  con `node --test` y no tiene pruebas de componentes. Se comprobó solo en pantalla.
- Adjuntar la evidencia desde la propia pantalla de la lista de verificación (se hizo por la API).
- Lector de pantalla o solo teclado (el desplegable es un `<details>` nativo), la vista en celular y otros navegadores.
- El aviso con la norma 29110-5-1-2 (la prueba usó 29110-5-4).
- La captura se tomó con el zoom del navegador al 62 % para que cupiera el diseño de escritorio (1024 px) en el panel
  de 800 × 600 px del entorno de prueba.

## Suites completas en el equipo de Andrés

| Suite | Resultado |
| --- | --- |
| `npm test` (frontend) | 42 aprobadas (40 de `develop`, que ya incluyen SC-01, y 2 de este aviso) |
| `npm run build` | Compila |
| Pytest (`test_evaluaciones.py`, incluye CP-M5-13) | 66 aprobadas, 1 advertencia (Python 3.14.6; la CI usa 3.12). No se corrió la suite completa del backend: este cambio no toca código del backend y la CI la ejecutará en el PR |
