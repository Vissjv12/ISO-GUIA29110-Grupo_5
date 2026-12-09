# CP-M1-03 · Contraste y foco de la biblioteca

| Campo | Valor |
| --- | --- |
| Fecha | 2026-12-08 |
| Requisito | RNF-07, accesibilidad de M1–M3 |
| Versión probada | `develop` en `16799fcec69c8a5a4cc15c1487ad2e29dc98a79a` |
| Entorno | Chrome 158.0.8127.108 en Windows, esquema claro, áreas de visualización de 1366 × 900 y 390 × 844 píxeles CSS |
| Datos | Modo demostración con dos fichas, 29110-1-1 y 29110-4-1 |
| Resultado | Cumple el contraste mínimo en los estados medidos. Se verificó el foco visible en el recorrido de teclado descrito abajo. |

## Procedimiento

1. En la versión indicada, iniciar el frontend con `npm ci` y `npm run dev` desde `frontend/`, sin configurar `VITE_API_URL`. Iniciar sesión de demostración.
2. En Chrome, comprobar el índice, escribir «vision general» en el buscador y repetir con «no hay» para mostrar el estado sin coincidencias. Limpiar la búsqueda y abrir **Mapa** con Intro. Pasar el cursor sobre la parte 29110-1-1 y, desde el botón Mapa, pulsar Tab e Intro para abrir esa ficha.
3. Comprobar el foco en el título de la ficha. Pulsar Tab para enfocar **Descargar o consultar norma**. Medir el enlace con foco y al pasar el cursor. Abrir la ficha vinculada 29110-4-1 para incorporar la etiqueta de pago. Repetir en ambos tamaños de pantalla.
4. Leer el color del texto y los fondos efectivos mediante `getComputedStyle` en Chrome. Componer los fondos transparentes sobre los de sus antecesores y sobre el lienzo blanco. Incluir el texto de marcador de posición mediante `::placeholder`, el texto del campo de búsqueda y la opción seleccionada. No se aplicó el criterio del texto a controles deshabilitados.
5. Linealizar cada canal sRGB con el corte 0,04045. Calcular la luminancia relativa con los pesos R = 0,2126, G = 0,7152 y B = 0,0722. Dividir `(L clara + 0,05)` entre `(L oscura + 0,05)`. Comparar sin redondeo con 4,5:1 para texto normal y 3:1 desde 24 píxeles CSS o desde aproximadamente 18,67 píxeles CSS en negrita. [WCAG 2.2, criterio 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)

Para reproducir el par con menor contraste, abre las herramientas de desarrollo en el índice con el buscador vacío y consulta `getComputedStyle(document.querySelector("#busqueda"), "::placeholder").color` y `getComputedStyle(document.querySelector("#busqueda")).backgroundColor`. Se obtuvieron `rgb(117, 117, 117)` y `rgb(255, 255, 255)`, respectivamente.

## Resultados

| Estado | Muestras por tamaño | Relación mínima | Fallos |
| --- | ---: | ---: | ---: |
| Índice | 22 | 4,6075:1 | 0 |
| Búsqueda por título | 19 | 7,1465:1 | 0 |
| Búsqueda sin coincidencias | 16 | 7,1465:1 | 0 |
| Mapa seleccionado | 23 | 4,6075:1 | 0 |
| Mapa con el cursor sobre una norma | 23 | 4,6075:1 | 0 |
| Ficha gratuita | 33 | 7,2565:1 | 0 |
| Enlace oficial con foco | 33 | 7,2565:1 | 0 |
| Enlace oficial con el cursor encima | 33 | 7,2565:1 | 0 |
| Ficha de pago | 33 | 7,2565:1 | 0 |

Se obtuvieron 235 muestras por tamaño. El mínimo fue el marcador de posición «Código o título» (`#757575` sobre `#FFFFFF`). El texto blanco del botón oficial midió 8,4993:1 sobre `#174D8B` y 11,6347:1 sobre `#113967` al pasar el cursor. El título de la ficha midió 12,7367:1 sobre `#E5EEF9` en ambos tamaños.

Chrome mostró `:focus-visible` y un contorno sólido de 3 píxeles `#B54A09` en el buscador, el botón Mapa, la norma del mapa, el título de la ficha y el enlace oficial. El título recibió el foco al abrir la ficha. Las pantallas medidas no contienen imágenes informativas. El mapa se presenta como texto y botones nativos.

El resultado cubre los estados, datos y tamaños de pantalla de esta comprobación en Chrome. El contraste no textual, otros navegadores, los estados de error de red y los demás módulos quedan fuera de esta ejecución.
