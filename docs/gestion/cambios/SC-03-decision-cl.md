# SC-03 · Decisión de alcance del CL

Fecha: 2026-12-08. Cliente simulado: Ricardo. Propuesta: [PR #56](https://github.com/Vissjv12/ISO-GUIA29110-Grupo_5/pull/56), commit `5bf3b37`.
Estado: alcance aprobado por el CL; pendiente de evaluación/registro GP, implementación y verificación.

Apruebo el alcance propuesto de acceso directo y unificación visual acotada. La aprobación expresa
consta en el chat de trabajo; no es aprobación del código de un prototipo aún no publicado.

| Elemento | Alcance aprobado / comprobación requerida |
| --- | --- |
| RNF-01 | Ficha → lista → marcar en dos clics con organización y evaluación identificadas. Verificar CP-M4-01 en el commit final |
| Casos ambiguos | Guiar elección/creación sin seleccionar una evaluación arbitraria; mostrar error y reintento |
| Roles | Admin y evaluador pueden marcar; consultor solo consulta; permisos también se conservan en servidor |
| Diseño | Ancho, encabezados, tarjetas, formularios y jerarquía de acciones coherentes; conservar nombres y confirmaciones de E17 |
| Accesibilidad | Repetir teclado, foco, contraste y ancho móvil en cada módulo afectado; mediciones anteriores M1–M3 no cubren M4–M7 |
| Regresión | Pruebas frontend, build, navegación Biblioteca/Administración y flujos afectados sin cambios de API ni cálculo |
| Evidencia | Capturas E17 actualizadas y resultados independientes; no cerrar con la captura del prototipo |

Julio publica el código en un PR separado. Andrés o Ricardo verifican; Jordy evalúa impacto y registra
estado/cierre en E12. SC-03 no cierra SC-01 ni añade funcionalidades de backend.
La vista PDCA del #56 es una ayuda documental para mostrar trazabilidad; no sustituye el trabajo registrado.
Al integrar la ficha SC-03 del #56, enlazar esta decisión y conservar su propuesta e historial.

**CL (simulado), Ricardo:** apruebo el alcance anterior mediante confirmación expresa en el chat del 8-dic.
