# Prueba del filtro de brechas (SC-01, CP-M5-17) · 2026-12-08

Registro de lo que se comprobó en el filtro de la lista de brechas por proceso (apartado) y por responsable. La
ejecutó Andrés, autor del cambio, así que **no sustituye la verificación de otra persona** que pide la SC-01.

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

`node --test` (`2026-12-08-sc01-frontend-node-test.txt`): 38 pruebas aprobadas, 5 de ellas nuevas (CP-M5-17):
opciones del filtro, filtro por proceso, filtro por responsable (con «Sin responsable» y espacios), combinación y
brecha de un ítem desconocido. Para comprobar que las pruebas sirven se rompió `filtrarBrechas` a propósito y se
restauró el archivo:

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

## Lo que no se comprobó

- Una revisión con lector de pantalla o solo con teclado: los filtros son selectores y un botón nativos con su etiqueta,
  pero no se probaron con esas herramientas.
- La vista en celular (375 px) y otros navegadores.
- El filtro con la norma 29110-5-1-2, que todavía no está en `develop` (su ficha está en otro PR).
- La verificación independiente que pide la SC-01.
