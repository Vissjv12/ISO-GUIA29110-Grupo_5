# Decisiones · Ricardo, CL simulado y LT

Fecha: 2026-12-07. Fuente: aprobación expresa en el chat de trabajo.

- Apruebo 422 para ítem existente de otra norma/versión; 404 cuando no existe. No cambia el código actual.
- Apruebo usar la evaluación más reciente de cada norma, aunque esté vacía: fecha descendente y luego id.
  Una evaluación nueva sin respuestas aporta 0/No iniciado; las anteriores se conservan para el historial.
- Apruebo respuesta_id nullable en ItemResumen para consultar evidencias: no expone permisos nuevos.
- Acepto SC-01 solo para filtrar brechas por proceso/responsable; difiero Excel. Andrés implementa el filtro.
- Rechazo SC-02 (Google) para esta entrega por plazo y alcance; se conserva login con contraseña y roles.

La aprobación fue expresa en este chat el 2026-12-07. Las solicitudes deben conservar evaluación, decisión,
implementación por otro integrante, verificación y cierre; no marco el filtro implementado ni verificado.
C sin evidencia sigue pendiente como decisión adicional: no agregué c_sin_evidencia ni modifiqué fórmula.

## E05/E06

Revisé el dictamen del PR #43 (E05 v0.4, 3769eff) y la preparación del #44. Julio cambió después introducción
y RNF-07; Andrés debe confirmar esa versión consolidada. Propongo explicitar importación en el título RF-15
y comprobar RNF-03 con CP-BASE-08 a 11 y CP-SEG-02 a 05; RNF-02 requiere evidencia de reinicio, no basta
recargar una pantalla. No firmo E06 sin revisar la versión efectivamente presentada.

Estoy disponible hoy 2026-12-07 desde las 20:00 (Ecuador, UTC-5). Falta confirmación de Julio y referencia
a la versión consolidada; no registro asistencia ni una reunión ya celebrada.

## Seguimiento del 2026-12-08

Confirmo mi disponibilidad para E06 hoy de 20:00 a 21:00 (Ecuador), según la propuesta de Jordy.
Revisé el caso y la prueba CP-M5-16 del PR #51: reflejan la decisión que aprobé el 7-dic. Una nueva
evaluación vacía sustituye en el resumen a la anterior del 80 %, aporta 0 % y «No iniciado», y conserva
la anterior en el historial. Esta confirmación del criterio no sustituye la ejecución y el dictamen de QA.

Andrés confirmó con observaciones E05 v0.5 en el PR #51, tomando #46 en el commit `700328a`.
Antes de la sesión debemos integrar la documentación correspondiente y fijar la versión presentada;
los cambios posteriores requieren comprobar si afectan esa confirmación. C sin evidencia sigue pendiente.
No registro la sesión como realizada ni firmo E06 o E20 por anticipado.
