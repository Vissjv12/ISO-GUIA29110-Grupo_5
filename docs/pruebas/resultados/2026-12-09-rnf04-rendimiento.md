# Medición de rendimiento · CP-RNF-04 (RNF-04) · 2026-12-09

Resultado de ejecutar CP-RNF-04: la ficha, la lista de verificación y el tablero cargan en **menos de 2 s** con la
evaluación completa de 29110-5-1-2 (criterio de E01 §7 y de RNF-04). El máximo observado fue de 237 ms. La ejecutó Andrés
(QA), que no escribió el código de M1–M3, pero sí el de M4 y M5; **la cifra es indicativa porque no se midió en el
«equipo de laboratorio»** que pide el caso (ver «Límites»).

## Qué se midió

| Pantalla | Desde | Hasta |
| --- | --- | --- |
| Ficha | Clic en 29110-5-1-2 en la Biblioteca | La ficha (apartado «Propósito») está pintada |
| Lista de verificación | Clic en «Abrir lista de 29110-5-1-2…» | Los 72 ítems (288 opciones de respuesta) están pintados |
| Tablero | Clic en «Tablero» | El resumen de la organización, el detalle de la norma y sus 11 brechas están pintados |

«Pintado» significa que pasaron dos cuadros de animación después de que el contenido apareció en la página, y se cronometró
con `performance.now()`. Cada corrida vuelve a pedir los datos al backend; la aplicación no guarda datos entre pantallas.

## Resultados (10 corridas por pantalla, en milisegundos)

| Pantalla | Corridas | Mediana | Mínimo | Máximo | Límite |
| --- | --- | --- | --- | --- | --- |
| Ficha | 44, 42, 38, 33, 34, 47, 63, 47, 36, 38 | **40** | 33 | **63** | 2000 |
| Lista de verificación | 123, 120, 157, 114, 120, 130, 125, 140, 122, 171 | **124** | 114 | **171** | 2000 |
| Tablero | 158, 156, 188, 176, 155, 160, 165, 166, 237, 164 | **164,5** | 155 | **237** | 2000 |

Las llamadas a la API que hace cada pantalla son 2 en la ficha, 2 en la lista y de 5 a 6 en el tablero. En la serie de 396 px
(la única en que se registraron, según el Resource Timing del navegador) tardaron entre 9 y 80 ms cada una; casi todas, menos
de 45 ms. El máximo de las tres pantallas (237 ms) es el 12 % del límite.

**Carga inicial de la aplicación** (medida aparte, 10 veces en un marco dentro de la página, con la caché del navegador):
mediana 57 ms y máximo 120 ms para descargar y mostrar el formulario de acceso; el paquete son 715 kB de JavaScript y CSS.

## Entorno y datos

| Dato | Valor |
| --- | --- |
| Equipo | Equipo personal de Andrés: Windows 11 Home 10.0.26300, AMD Ryzen 5 5600H (6 núcleos, 12 hilos), 27,9 GB de RAM |
| Navegador | Navegador integrado de la aplicación de Claude (Chromium 156), ventana emulada de 1024 × 768, factor de píxeles 1,25 |
| Backend | `uvicorn` local con SQLite y carpeta de evidencias temporales; Python 3.14.6 |
| Frontend | Compilación de producción (`VITE_API_URL=/`) servida por el propio backend; Node v26.13.1 |
| Datos | Organización «SoftAndes S.A.S.», perfil Básico, con una evaluación **completa** de 29110-5-1-2 sembrada por la API con un script desechable (fuera del repositorio): 72 ítems, 59 C, 8 P, 3 NC y 2 NA, que dan 90,0 % «Casi conforme», igual que el reporte E19; 30 evidencias (enlaces) y 11 brechas |
| Cuentas | Un administrador de prueba creado solo en esa base temporal |

## Cómo se obtuvo y lo que se descartó

- La primera serie dio unos 1,3–1,6 s «pintado» frente a 0,2–0,3 s de contenido. Se **descartó**: el panel del navegador estaba
  oculto y el navegador frena las animaciones en ese estado (unos 1 cuadro por segundo, medido). Se repitió con el panel
  visible, a unos 125 cuadros por segundo.
- Una segunda serie salió con la ventana a 396 px de ancho (mediana de 37, 119 y 176,5 ms; máximos de 45, 130 y 364 ms, este
  último en la primera corrida del tablero, en frío). Se repitió a 1024 × 768, que es la que figura en la tabla. Ambas
  series están muy por debajo del límite.

## Límites (lo que esta medición no prueba)

- **No es el equipo de laboratorio** que pide CP-RNF-04. La prueba debe repetirse allí, o en el equipo de la prueba de RNF-06,
  y el valor de este registro sirve de referencia.
- El backend corre en la misma máquina, así que no hay latencia de red. En una red real se suma el tiempo de ida y vuelta
  de las 2 a 6 llamadas de cada pantalla.
- Se midió la navegación dentro de la aplicación, no una recarga completa de cada pantalla: la sesión vive en memoria y una
  recarga pide volver a entrar. La carga inicial se midió aparte.
- Un solo tamaño de datos (72 ítems, una organización, una evaluación). No se probó con muchas organizaciones ni evaluaciones.
- No se midió el despliegue en Docker ni en un servidor remoto.
- Se usó el cronómetro de la propia página y no el panel de rendimiento de las herramientas de desarrollo.

## Cómo repetirlo

1. Compilar el frontend con `VITE_API_URL=/` y arrancar el backend con una base temporal y esa compilación (`FRONTEND_DIST`).
2. Crear una organización y una evaluación de 29110-5-1-2 y responder los 72 ítems por la API con el reparto de arriba.
3. Iniciar sesión, **mostrar el panel del navegador** y fijar 1024 × 768.
4. En la consola de la página, repetir 10 veces cada recorrido y cronometrar desde el clic hasta que aparece el contenido y
   pasan dos cuadros de animación, volviendo a la pantalla anterior entre corridas:

```js
const esperar = (cond) => new Promise((ok) => { const tick = () => (cond() ? ok() : requestAnimationFrame(tick)); tick(); });
const pintar = () => new Promise((ok) => requestAnimationFrame(() => requestAnimationFrame(ok)));
const t0 = performance.now();
/* clic en el botón de la pantalla */
await esperar(() => /* el contenido ya está en la página */ true);
await pintar();
console.log(Math.round(performance.now() - t0)); // milisegundos
```
