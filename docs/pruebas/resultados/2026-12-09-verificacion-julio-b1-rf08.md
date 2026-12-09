# Verificación independiente de B1 y RF-08 · 2026-12-09

Ejecución de Julio (AN/PR) sobre el [PR #62](https://github.com/Vissjv12/ISO-GUIA29110-Grupo_5/pull/62), commit `7b06ab8`. Chrome en Windows, frontend compilado y API real en localhost, con SQLite y evidencias temporales. Se usó una evaluación de prueba sobre 29110-5-4 con tres ítems en C.

## CP-M5-13 · Aviso «Cumple sin evidencia»

Se abrió el detalle de la norma en el tablero. Se adjuntaron evidencias mediante la API y se pulsó «Actualizar» después de cada ítem. «Ver cuáles» mostró los códigos correspondientes en cada paso.

| Ítems en C sin evidencia | Resultado en Chrome | Cumplimiento |
| ---: | --- | --- |
| 3 | Aviso en plural y lista de tres ítems | 17,6 %, En inicio |
| 2 | Aviso actualizado y lista de dos ítems | 17,6 %, En inicio |
| 1 | Aviso singular «1 ítem en “Cumple” no tiene evidencia adjunta» y lista de un ítem | 17,6 %, En inicio |
| 0 | Se retiró el aviso | 17,6 %, En inicio |

**Resultado: aprobado en el commit probado.** Los campos del resumen, el porcentaje, el estado y los conteos se conservaron en cada paso. El texto extraído del PDF generado antes y después coincidió, mostró 17,6 % («En inicio») y quedó libre del aviso B1.

## RF-08 · Archivo y enlace sin descripción

| Prueba | Resultado por API |
| --- | --- |
| CP-EVAL-09 · enlace HTTPS con descripción omitida o compuesta por espacios | HTTP 422 en ambos casos. La lista de evidencias siguió vacía. |
| CP-EVAL-16 · archivo válido con descripción omitida o compuesta por espacios | HTTP 201 en ambos casos. La descripción guardada fue el nombre `acta.txt`. |

También se ejecutó CP-EVAL-19 en el [PR #64](https://github.com/Vissjv12/ISO-GUIA29110-Grupo_5/pull/64), commit `5b92b5e`: las dos pruebas pasaron. Su criterio se incorporó a E05 v0.6 (propuesta), pendiente de revisión de QA de la versión consolidada.
