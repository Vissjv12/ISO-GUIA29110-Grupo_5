# Propuesta de cambio · Vista de evidencias

**Fecha:** 2026-12-08. **Estado:** propuesta para revisión. **Solicita:** equipo de trabajo (Jordy plantea revisar la documentación y su uso en la simulación). La decisión del cliente y el cierre deben registrarse expresamente.

## Solicitud

Permitir que el equipo y el docente consulten las evidencias del Perfil Básico en una vista navegable para la exposición. Agrupar por Planificar, Hacer, Verificar y Actuar, mostrar el estado documentado y enlazar cada fuente. La clasificación sigue [E02 §14](../02-plan-proyecto.md).

## Impacto

Se agrega una página HTML al paquete de evidencias. Funciona desde un clon o una copia completa de `docs/`, con los documentos del repositorio como fuente. El sistema de evaluación conserva su alcance y sus módulos. El equipo debe actualizar los estados del índice cuando cambien las evidencias.

## Prototipo y comprobación propuesta

Abre la [vista de evidencias](../../evidencias/estado-pdca.html). Filtra por «Verificar» y busca E06. Luego quita los filtros y recorre E02, el PR de implementación de SC-01, el caso CP-M5-17 y el registro de SC-01. Comprueba que el estado mostrado se corresponda con la evidencia y que cada enlace abra su documento.

## Decisión y cierre

Pendiente de decisión del CL, revisión del GP, validación con el equipo y registro de la versión aceptada. La vista ya sirve como propuesta para la simulación; una demostración no acredita el cierre de los cambios que aparecen en ella.

El alcance del acceso directo a Evaluaciones y la unificación visual se presenta en [SC-03](SC-03.md).
