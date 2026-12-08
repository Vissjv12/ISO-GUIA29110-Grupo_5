# Prueba del filtro de brechas (SC-01, CP-M5-17) · 2026-12-08

Registro de lo que se comprobó en el filtro de la lista de brechas por proceso (apartado) y por responsable. La
ejecutó Andrés, autor del cambio, así que **no sustituye la verificación de otra persona** que pide la SC-01. La
revisión de Julio en el PR #54 sí es independiente y encontró un defecto; su corrección está en la sección «Corrección
tras la revisión del PR #54».

## Entorno

| Dato | Valor |
| --- | --- |
| Equipo | Windows 11, equipo personal de Andrés |
| Navegador | Navegador integrado de la aplicación de Claude (basado en Chromium; versión no registrada), 1024 × 768 |
| Backend | `uvicorn` local con base de datos y carpeta de evidencias temporales; Python 3.14.6 |
| Frontend | Compilación de producción (`VITE_API_URL=/`) servida por el propio backend; Node v26.13.1 |
| Datos | Una organización de prueba con una evaluación de 29110-5-4 sembrada por un script desechable (fuera del repositorio): 9 brechas, de las cuales 2 sin responsable. La base se descarta al detener el servidor |
| Cuentas | Un administrador de prueba creado solo en esa base temporal |

## Pruebas automáticas

`node --test`: 38 pruebas aprobadas en la primera ejecución, 5 de ellas nuevas (CP-M5-17): opciones del filtro, filtro
por proceso, filtro por responsable (con «Sin responsable» y espacios), combinación y brecha de un ítem desconocido (el
archivo `2026-12-08-sc01-frontend-node-test.txt` tiene la ejecución más reciente, con 40; ver «Corrección tras la
revisión del PR #54»). Para comprobar que las pruebas sirven se rompió `filtrarBrechas` a propósito y se restauró el archivo:

| Cambio hecho a propósito | Pruebas que fallaron |
| --- | --- |
| Combinar los dos filtros con «o» en lugar de «y» | 4 |
| No recortar los espacios del responsable | 3 |

## Lo que se hizo y lo que se vio en la pantalla

Brechas sembradas: E1 (2), E2 (1), E3 (1), E4 (2), E6 (2) y E7 (1); responsables Ana (2), Luis (3), Marta (2) y dos sin responsable.

| Qué se hizo | Resultado |
| --- | --- |
| Abrir el detalle de la norma | «Brechas (9)». Proceso: E1, E2, E3, E4, E6 y E7 con su cantidad (E5 no aparece porque no tiene brechas). Responsable: Ana (2), Luis (3), Marta (2) y «Sin responsable (2)» al final |
| Responsable = Luis | «Brechas (3 de 9)» y «Mostrando 3 de 9 brechas.»; TE.SI.4.3 (No cumple) primero, luego TE.PM.1.4 y TE.PM.7.4 (Parcial) |
| Además, proceso = E1 | «Brechas (1 de 9)»: solo TE.PM.1.4 |
| Proceso = E2 con Luis | «Brechas (0 de 9)» y «Ninguna brecha coincide con los filtros elegidos. Quita alguno para ver más.» |
| «Quitar filtros» | Vuelve a «Brechas (9)», los dos filtros en «Todos» y el botón desactivado |
| Responsable = «Sin responsable» | «Brechas (2 de 9)»: TE.PM.2.3 y TE.PM.6.3 (captura: `2026-12-08-sc01-filtro-brechas.png`) |
| Pasar esas dos brechas a «Cumple» por la API y pulsar «Actualizar» | «Brechas (7)»; la opción «Sin responsable» ya no existe y los dos filtros vuelven a «Todos». Cumplimiento 43,7 % |

## Corrección tras la revisión del PR #54 (2026-12-08)

Julio ejecutó CP-M5-17 por su cuenta y encontró un defecto que mi prueba no cubría: cuando una opción desaparece tras
«Actualizar», la pantalla mostraba «Todos» pero el estado interno conservaba la selección anterior, y el filtro se
reactivaba solo si la brecha volvía a aparecer en otra actualización. Jordy lo señaló también en su revisión. Mi
comprobación anterior (fila «Pasar esas dos brechas a “Cumple”…») solo miraba el primer paso y por eso no lo vio.

**Qué se cambió.** `filtrosVigentes` (`formato.mjs`) devuelve los filtros que siguen ofrecidos, y `Tablero.jsx` guarda
ese resultado en el estado con un `useEffect`, en vez de solo ocultar el valor viejo. Con una sola brecha los filtros
tampoco se guardan, porque en ese caso los controles no se muestran.

**Pruebas automáticas** (`2026-12-08-sc01-frontend-node-test.txt`): 40 aprobadas, 7 de ellas de CP-M5-17 (2 nuevas: la
secuencia de la revisión modelada paso a paso y los casos límite de `filtrosVigentes`). Comprobación de que sirven: se
hizo que `filtrosVigentes` devolviera los filtros sin quitar nada y fallaron las 2 pruebas nuevas; se restauró el archivo
y se verificó que quedó idéntico.

**Prueba en pantalla** (mismo entorno de arriba; compilación nueva con el cambio), secuencia de la revisión del #54:

| Qué se hizo | Resultado |
| --- | --- |
| Responsable = «Sin responsable» | «Brechas (2 de 9)»: TE.PM.2.3 y TE.PM.6.3 |
| Por la API, pasar esas dos a «Cumple» (otra sesión) y pulsar «Actualizar» | «Brechas (7)»; el selector de responsable en «Todos los responsables» |
| Por la API, restaurarlas (No cumple y Parcial, sin responsable) y pulsar «Actualizar» otra vez | «Brechas (9)», selector en «Todos los responsables», sin «Mostrando…» y «Quitar filtros» desactivado; la opción «Sin responsable (2)» vuelve a ofrecerse pero **no** queda elegida |
| Responsable = Luis y pulsar «Actualizar» sin cambios en los datos | Se conserva: «Brechas (3 de 9)» y «Mostrando 3 de 9 brechas.» (la opción sigue existiendo) |

No se repitió la secuencia con el código anterior: el defecto antes del cambio es el que Julio reprodujo.

## Lo que no se comprobó

- Una revisión con lector de pantalla o solo con teclado: los filtros son selectores y un botón nativos con su etiqueta,
  pero no se probaron con esas herramientas.
- La vista en celular (375 px) y otros navegadores.
- El filtro con la norma 29110-5-1-2, que todavía no está en `develop` (su ficha está en otro PR).
- La verificación independiente que pide la SC-01: Julio debe repetir su secuencia con esta corrección.
- La conexión del `useEffect` con el estado no tiene prueba automática: el proyecto prueba solo la lógica de
  `formato.mjs` con `node --test` y no tiene pruebas de componentes. Por eso la secuencia se repitió en la pantalla.
