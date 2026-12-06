# Prueba manual de las pantallas de M4 y M5 (2026-12-06)

Registro de lo que se comprobó a mano en el navegador. Las pantallas no tienen pruebas automáticas de interfaz (solo la
lógica pura y el cliente, en `2026-12-06-m4-m5-frontend-node-test.txt`), así que esto es la evidencia de los casos de pantalla.

## Entorno

| Dato | Valor |
| --- | --- |
| Equipo | Windows 11, equipo personal de Andrés |
| Navegador | Navegador integrado de la aplicación de Claude (basado en Chromium; versión no registrada) |
| Pantalla | 1024 × 768 (escritorio) y una revisión rápida a 375 × 812 (celular) |
| Backend | `uvicorn` local con base de datos y carpeta de evidencias temporales; Python 3.14.6 |
| Frontend | `vite` en modo desarrollo con `VITE_API_URL` apuntando al backend local; Node v26.13.1 |
| Cuentas | Un administrador, un evaluador y un consultor de prueba, creados solo en esa base temporal |

## Lo que se hizo y lo que se vio

| Caso | Qué se hizo | Resultado |
| --- | --- | --- |
| CP-EVAL-01 | Registrar «SoftAndes S.A.S.» con 4 personas y perfil Básico | Aparece elegida en la lista, con sus datos debajo |
| CP-EVAL-02 (parcial) | Guardar el formulario sin nombre | Avisa «Escribe el nombre de la organización.» y no crea nada. **No se probó** con 0 personas en la pantalla (sí en Pytest) |
| CP-EVAL-03 | Crear una evaluación de 29110-5-4 | Aparece en la tabla con 0,0 % y «No iniciado», y se abre la lista con los 17 ítems sin responder |
| CP-EVAL-04 (parcial) | Marcar un ítem en Cumple, otro en Parcial y otro en No cumple | Con 3 de 17 respondidos muestra 8,8 % y «En inicio»; los conteos cambian sin recargar. **No se probó** No aplica ni Quitar respuesta en la pantalla |
| CP-EVAL-07 (parcial) | Guardar responsable, observación y acción de mejora de un ítem | Muestra «Detalle guardado.» y el responsable sigue ahí al volver a abrirlo y tras recargar. No se probó cambiar la fecha |
| CP-EVAL-08 | Agregar un enlace https con descripción a una respuesta | Se lista como enlace y el ítem pasa a «1 evidencia» |
| CP-EVAL-09 (parcial) | Agregar un enlace vacío y otro que empieza con `ftp://` | Avisa «Escribe el enlace.» y «El enlace debe empezar con http:// o https://.», sin crear nada |
| CP-EVAL-13 | Marcar ítems, recargar la página e iniciar sesión otra vez | Las respuestas, el detalle y la evidencia siguen guardados; al recargar hay que iniciar sesión de nuevo (la sesión vive en memoria) |
| CP-M5-06, CP-M5-11 | Abrir el tablero de la organización con dos normas evaluadas | 76,4 % «En progreso» con los conteos, el gráfico y la tabla por norma; coinciden con el resumen de la API |
| CP-M5-03 | Norma con todos los ítems en No aplica | Se muestra «—» y «No aplica», sin error, con una barra mínima rotulada «—» en el gráfico |
| CP-M5-04, CP-M5-11 | Abrir el detalle de 29110-5-4 | Gráfico por apartado (E1 a E5 en 100,0 %, E6 en 33,3 %, E7 en 0,0 %) y cinco brechas, las no conformes primero, con su acción de mejora |
| CP-M5-09 | Ver el historial de 29110-5-4 con dos evaluaciones | Gráfico y tabla de 50,0 % a 76,4 %, de la más antigua a la más reciente |
| CP-E2E-03 (parcial) | Entrar como consultor, abrir una lista con respuestas | No aparecen «Registrar organización» ni «Nueva evaluación»; los 68 ítems están deshabilitados y un clic no cambia nada; ve el responsable y el enlace de evidencia, sin formularios ni «Guardar detalle». La respuesta 403 de la API está en Pytest (CP-EVAL-11) |

Capturas: `2026-12-06-m4-lista-verificacion.jpg`, `2026-12-06-m5-tablero-organizacion.jpg`,
`2026-12-06-m5-tablero-apartados-brechas.jpg` y `2026-12-06-m5-tablero-historial.jpg`.

## Cómo se prepararon los datos

Las primeras respuestas y la primera evaluación se hicieron con las pantallas. Para tener cifras variadas en el tablero,
un script desechable (fuera del repositorio) completó respuestas de esa evaluación y creó otras dos evaluaciones
llamando a la API. Por eso el historial, el promedio de la organización y las brechas se vieron con datos sembrados,
no escritos a mano en la lista.

## Lo que no se comprobó

- **Subir un archivo desde la pantalla.** El navegador de la prueba no permite elegir archivos. La ruta se probó en Pytest
  (CP-EVAL-16) y el envío del formulario, en una prueba de Node del cliente.
- **Teclado, lector de pantalla, contraste y herramientas como Lighthouse o axe** (RNF-07). Solo se cuidó que el estado no
  dependa del color, que los gráficos tengan una tabla equivalente y que el foco sea visible.
- **Tiempos de carga** (CP-RNF-04), **otros navegadores** y **CP-E2E-01 a CP-E2E-02 completos**.
- **Los umbrales 40, 80 y 100 en la pantalla** (CP-M5-12): solo se vio 8,8 % «En inicio». Los umbrales están en Pytest.
- **29110-5-1-2** (CP-EVAL-14): esa norma todavía no está en el repositorio.
- **Celular:** a 375 px la lista de verificación se usa bien, pero las tablas de evaluaciones se desplazan en horizontal.
