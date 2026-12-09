# Resultado local · Instalador y recarga de M7

Fecha: 2026-12-08. Responsable: Ricardo (LT). Base integrada: develop `fdaa351` (#43, #44 y #45).
Rama de cambios: `feature/ricardo-instalador-d7`. Ejecución asistida declarada en D02.

## Cambios comprobados

Corregí `cargar()` para que actualice usuarios y familias sin consultar el catálogo de la familia
anterior. La lista de normas se obtiene desde un único efecto, con cancelación lógica de respuestas
anteriores y una revisión explícita tras las operaciones. Abrir una ficha conserva su editor;
cambiar de familia limpia el editor. Esto evita consultas de una familia eliminada y datos antiguos.

Preparé Compose e inicio/detención para Windows con secretos aleatorios, cuenta docente evaluador,
comprobación de salud y volumen persistente. Registré la modalidad instalador de la Tabla 9 en E16/E18.

## Resultados ejecutados

| Comprobación | Resultado |
| --- | --- |
| `npm test` | 33 pruebas aprobadas |
| `npm run build` | Compilación aprobada |
| `docker compose config --quiet` | Configuración válida |
| Primera ejecución de `instalador/iniciar.ps1` | Generó .env, construyó imagen, inició servicio saludable y creó cuenta docente |
| CP-ADM-05, Edge sin interfaz y API real | Crear familia B, seleccionarla vacía, importar ficha sintética, abrir editor y eliminar B: correcto; volvió a A sin errores 404 ni errores JavaScript |
| Cuenta docente | Login real; rol evaluador; no ve Administración y API de usuarios responde 403 |
| Catálogo | 12 fichas cargadas; no se declara catálogo completo |
| PDF | Evaluación sintética creada por docente; respuesta 200 y firma binaria %PDF |
| `docker compose exec -T app python -m pytest backend/tests -q -p no:cacheprovider` | 133 aprobadas en 112,35 s; un aviso de deprecación de Starlette/httpx |
| CP-INST-01, detener y ejecutar iniciar.bat nuevamente | Mismo JWT válido, respuesta P y registro de evidencia conservados; .env y acceso-local.txt sin cambios |
| Archivo adjunto tras reiniciar | Contenido sintético verificado dentro de /data/evidencias |
| Respaldo con el servicio detenido | docker compose cp copió /data; SQLite integrity_check = ok; archivo sintético copiado íntegro |
| ZIP extraído en carpeta con espacios | iniciar.bat generó configuración nueva y levantó API/interfaz con 12 fichas; login docente evaluador correcto; detener.bat detuvo solo el proyecto de prueba |
| Matriz E08 | 23 requisitos únicos, sin duplicados; RF-15 conserva el aporte de Ricardo y RF-16 el de Julio |
| Secretos | .env y acceso-local.txt ignorados por Git y excluidos del contexto Docker |

La prueba de navegador utilizó datos sintéticos y tomó la [captura](2026-12-08-m7-recarga.png).
Las 133 pruebas del backend se cuentan una sola vez; no se suman a ejecuciones anteriores del mismo conjunto.
La compilación Docker avisa de un fragmento JavaScript mayor a 500 kB; el inicio y la navegación comprobados funcionaron.

## Reproducción y límites

Seguir E18: primera instalación, login docente, crear organización/evaluación, registrar una respuesta y
adjuntar evidencia; detener/iniciar y comprobar resumen, evidencias y descarga PDF. No publicar claves
ni tokens en la evidencia. Los archivos temporales de comprobación y el respaldo privado quedan fuera de Git.

La instalación y el respaldo se comprobaron en este equipo Windows con Docker Desktop y Compose v5.5.1,
contenedor Python 3.12 y frontend compilado con Node 22. La restauración completa en otro equipo,
RNF-06, revisión cruzada, aceptación E20 y validación E06 continúan pendientes.
Confirmé el horario E06 de 20:00 a 21:00 del 8-dic; no se registra la sesión como realizada.

## Paquete candidato

Generé `ISO-GUIA29110-instalador-candidato.zip` con `git archive` de esta rama, sin `.env`,
`acceso-local.txt`, bases SQLite, node_modules ni material local con licencia. La prueba de extracción
usó puerto 8089 y un proyecto Docker separado, con volumen nuevo. La instalación principal quedó
activa en 127.0.0.1:8080. El ZIP es candidato para revisión; no constituye la entrega final aceptada.
