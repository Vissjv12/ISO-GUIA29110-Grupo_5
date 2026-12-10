# Ricardo: primer aporte y coordinación de Fase 0

Fecha: 2026-11-30. Estado: propuestas para revisión; no es un acta ni una aprobación.

**Actualización 2026-12-01:** este archivo conserva la propuesta inicial. El estado posterior de las
dependencias y la revisión de los aportes del GP están en [revision-equipo-2026-12-01.md](revision-equipo-2026-12-01.md).
El esquema v1.0 cambia campos y formas de datos; no implementar usando §3 sin revisar esa actualización.

## 1. Punto de partida verificado

- `origin/develop` y `origin/main`: esqueleto `af27e00` al consultar el remoto.
- Julio avanzó en `origin/feature/m1-m3-biblioteca`, commit `7f595e4`: cuatro fichas,
  criterios M1–M3 y un mock. Ese avance aún no está en `develop` al preparar este documento.
- No se copia ni integra su rama en esta tarea. Sus archivos se consultaron con `git show`.
- Este primer aporte cubre E01 v0, justificación de ADR 0001 y criterios RF-15/RF-16.
  Falta revisión cruzada. No hay código de login, BD, administración o despliegue en este PR.

## 2. Qué pide la guía y qué propone el equipo

| Tema | Base | Consecuencia |
| --- | --- | --- |
| Duración | Portada: dos semanas; Tabla 8: tres fases semanales | Usar dos semanas como referencia provisional, confirmar fecha Moodle y ajustar E02 con Jordy |
| Prioridad | Nota Tabla 1: M1–M5 indispensables; M6/M7 completan la máxima calificación | Priorizar la integración M1–M5; conservar M6/M7 en el alcance |
| Familias sin cambiar código | §4.1 | Requisito real de extensibilidad; RF-16 es el identificador añadido por el equipo |
| Perfil Básico | Tabla 7 y §6 | Documentar trabajo real; no rellenar actas, revisiones, pruebas ni firmas inexistentes |
| Stack, JSON/YAML e intercambio por API | README y propuestas Fase 0 | Revisar con el equipo; no presentarlos como acuerdos ya aprobados |
| M6 inicialmente PDF | Propuesta de coordinación; RF-13 y Tabla 9 permiten PDF u hoja de cálculo | Confirmar con Jordy; no exigir ambos formatos |

## 3. Respuesta propuesta a Julio: lectura de biblioteca

La propuesta conserva las funciones y formas del mock actual. Falta la revisión de Julio y Andrés
y su incorporación conjunta al contrato canónico `docs/api/openapi.yaml`, que sigue siendo un esqueleto.
Este documento no sustituye ese contrato ni autoriza programar contra un acuerdo supuesto.

| Operación | Respuesta HTTP propuesta | Error / vacío |
| --- | --- | --- |
| `GET /familias` | 200: arreglo de `{id: integer, nombre: string}` | Sin familias: `[]` |
| `GET /familias/{id}/normas` | 200: arreglo de `{codigo, titulo, grupo, edicion}`, todos string | Familia existente sin normas: `[]`; ID inexistente: 404; ID de formato inválido: 422 |
| `GET /normas/{codigo}` | 200: ficha completa con la forma del JSON de contenido | Código inexistente: 404 |

Errores propuestos: `{ "detail": "mensaje" }`. Los ID numéricos positivos identifican familias;
`codigo` identifica una norma y se propone único en el catálogo para conservar la ruta actual.
Si el equipo necesita códigos repetidos entre familias, debe cambiar conjuntamente ruta y mock antes
de implementar. Las búsquedas por código o palabra del título se pueden resolver en el cliente sobre
el índice recibido; no se añade aquí un parámetro de búsqueda a la API.

Campos de ficha a exigir al acordar el esquema: `familia`, `codigo`, `titulo`, `grupo`, `edicion`,
`proposito`, `introduccion`, `audiencia`, `perfiles_relacionados`, `contenido_principal`,
`normas_vinculadas`, `enlace_oficial`, `tipo_acceso`, `fuentes`, `apartados`.
Los tipos siguen el esquema actual: textos, arreglos de textos y apartados con ítems.
La propuesta es exigir presencia de los campos de M2; arreglos sin relación aplicable pueden quedar
vacíos, y los campos con contenido necesario deben validar texto no vacío. Cada ítem debe incluir
`producto_esperado` y `rol_responsable` (Tabla 5). Julio revisa y cambia el esquema por su propio PR.

`grupo` mantiene las etiquetas de contenido de Julio; revisar su correspondencia con los cuatro tipos
de RF-01, sin codificar un enum que impida añadir familias. No se cambian unilateralmente sus etiquetas.

**Diferencias respecto al mock:** actualmente `listarNormas(id)` devuelve `[]` para ID desconocido
y `obtenerNorma(codigo)` devuelve `null`. Son funciones locales, no respuestas HTTP. Tras acordarlo,
Julio puede adaptar el mock o documentar la conversión a errores 404 en el adaptador de API.

**Familia activa propuesta:** el contenedor React conserva `familiaActivaId` y lo entrega como entrada
a biblioteca y mapa. Al seleccionar otra familia consulta `/familias/{id}/normas`, limpia ficha y
búsqueda previas y evita pintar respuestas tardías de la selección anterior. No usar una bandera global
de BD `Familia.activa` para la elección de todos los usuarios. Se debe revisar esa ambigüedad del
borrador ER en E07. El servidor filtra por el ID solicitado y comprueba la pertenencia de los datos.
Para este primer contrato no se exige recordar la selección entre sesiones.

El paso ficha → M4 se acuerda entre Julio y Andrés; Ricardo necesita que confirmen cómo identificar
la evaluación, organización y norma, y que el recorrido conserve el máximo de dos clics de RNF-01.

## 4. Propuesta del CL para ADR 0002

No cambia el ADR de Andrés ni equivale a su aprobación. Solicitar revisión en E00 de:

- Sin respuestas: 0 % y «No iniciado»; con respuestas NC y resultado 0 %: «En inicio».
- Todos NA: porcentaje nulo y «No aplica», fuera de promedios; es una extensión que debe quedar explícita.
- Sin responder: incluir en T como propone el borrador, y mostrar progreso de revisión por separado.
- Clasificar con el valor sin redondear: [0,40), [40,80), [80,100), 100. Redondear solo al presentar.
  QA debe probar 0 con respuestas, 39,95; 40; 79,95; 80; 99,95 y 100, y evitar que un valor menor a
  100 se muestre ambiguamente como 100,0 «Conforme» por redondeo.
- La Tabla 4 describe «Conforme» con evidencia. Acordar con QA cómo tratar C sin evidencia antes de
  cerrar las reglas y automatizar pruebas; el borrador actual solo especifica porcentaje.

## 5. Dependencias: qué pedir y qué entregar

| Persona | Necesito recibir | Le entrego ahora | Qué desbloquea |
| --- | --- | --- | --- |
| Jordy (GP) | Observaciones de E01 §8; convocatoria E00; fecha Moodle, calendario y horas del equipo | E01 v0 y pendientes explícitos | E01 [revisado], planificación E02 y aprobación conjunta de Fase 0 |
| Julio (AN/PR) | Revisión de RF-15/RF-16; acuerdo de campos, grupos, ID, errores y familia activa; ajuste del esquema de su propiedad | Criterios en E05 y propuesta de §3 | API/mocks coherentes y carga de contenido |
| Andrés (QA/PR) | Revisión de límites, evidencia, historial, datos de evaluación y relación ficha–checklist; casos de seguridad/familias | Propuesta CL §4 y criterios verificables | ADR 0002 acordado, ER y contrato API antes de implementar |
| Cada integrante | Horas disponibles, estimaciones y revisión cruzada de fichas | Ricardo completará su aporte E02 al confirmar su capacidad | Plan realizable y contenido verificable |

No hace falta esperar al código de los demás para investigar las cuatro normas de Ricardo, redactar
fuentes y bosquejar E07. La carga definitiva espera el esquema acordado; la implementación compartida
espera el contrato Fase 0. No afirmar que E05 está validada antes de la verificación de Andrés.

## 6. Secuencia personal después de este PR

1. Jordy revisa E01; Ricardo responde como CL (simulado) y se registra la versión [revisada] con evidencia.
2. Revisar E00 con el equipo: stack, cálculo, JSON, API, horarios, calendario y responsabilidades.
3. Aportar estimaciones y §9 de control de versiones a E02 por PR; no inventar horas ni fechas.
4. Redactar E07: ER con atributos de Tabla 5 y justificación de ampliaciones, tres capas y seguridad.
   Andrés revisa. Concretar `openapi.yaml` con los otros dueños antes del código.
5. Investigar 29110-5-1-3, 29110-5-1-4, 29110-5-6-1 y 29110-5-6-2: cuatro fichas,
   cuatro fuentes APA, al menos cinco ítems por norma y verificación fechada del acceso.
6. Tras acordar Fase 0: rama `feature/core-db`, modelos/repositorios, carga coordinada con Julio,
   autenticación y permisos con sus casos, trazabilidad y documentación. Luego `feature/m7-admin`.
7. En sus hitos: validación E06, acta E04, cambios como CL, respaldos, manuales, despliegue y cierre.
   No simular resultados ni implementar un cambio solicitado por Ricardo como CL, conforme a su guía.

El enlace de vocabulario aportado corresponde a 29110-1-2:2024, asignada a Julio, no a Ricardo.
El catálogo oficial consultado el 2026-11-30 indica CHF 0 para esa edición:
https://www.iso.org/standard/85338.html?browse=tc. Julio conserva la responsabilidad del JSON y su fuente.

## 7. Mensaje sugerido para copiar al grupo (no enviado)

> Preparé E01 v0 en `docs/ricardo-arranque`, aún sin firmas ni aprobación. Jordy, necesito tu revisión
> de alcance y entregables en §8 y confirmar E00, fecha Moodle y calendario de dos semanas.
> Julio, dejé mis criterios RF-15/RF-16 y una propuesta compatible con tus campos del mock; revisemos
> ID numéricos, casos 404, campos obligatorios y cómo pasar `familiaActivaId`.
> Andrés, necesito revisar contigo ADR 0002, límites decimales, evidencia y relación con evaluaciones.
> Todavía no implemento BD/login/M7. Confirmemos también horas disponibles y revisores de las fichas.
