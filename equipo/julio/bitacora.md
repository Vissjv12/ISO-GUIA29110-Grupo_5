# Bitácora de trabajo

Registro personal para los reportes de avance (E10) y para evidenciar el aporte individual.

| Fecha | Tarea / documento | Horas | Commit o PR | Notas |
| --- | --- | --- | --- | --- |
| 2026-11-28 | Arranque M1–M3, criterios E05, fuentes y simulación de biblioteca | Por registrar por Julio | `feature/m1-m3-biblioteca` · `feat(biblioteca): prepara datos y requisitos de arranque` | Avance preparado con Codex. Pendientes la aprobación del contrato y las pruebas de interfaz. |
| 2026-11-28 | Carga de las cuatro fichas de Julio en `contenido/normas/` | Por registrar por Julio | `docs(contenido): completa las cuatro fichas de julio` | Cuatro JSON válidos y 20 ítems con evidencia esperada y rol. Las consultas directas al catálogo devolvieron HTTP 403 en el entorno. Queda pendiente la revisión cruzada. |

**Comprobación del avance.** Los dos ejemplos pasan JSON Schema 2020-12 y
contienen cinco ítems distintos cada uno. Con Node.js 22 se comprobó el recorrido
familia → índice → ficha, los vínculos, los dos tipos de acceso del ejemplo y las
consultas con identificadores desconocidos. Los seis requisitos de Julio tienen
criterio y caso trazado. Los casos de interfaz de E09 siguen pendientes.

## Puntos para coordinar en Fase 0

- **Ricardo (LT):** revisar las respuestas del mock y confirmar los campos de la ficha. El esquema permite omitir campos que M2 espera mostrar, como propósito y contenido principal.
- **Andrés (QA):** revisar los criterios y casos de M1–M3, y acordar el paso de la ficha al checklist para probar RNF-01.
- **Jordy (GP):** registrar la revisión del esquema y del mock en el acta de arranque E00.
- **Ricardo (CL simulado):** validar E05 después de la verificación y dejar constancia en E06 con Julio.
