# Declaración de uso de inteligencia artificial (D02)

Sección 10 de la guía: declarar si se usaron herramientas de IA e indicar en qué partes.

| Fecha | Integrante | Herramienta | Parte del trabajo | Uso | Revisión humana |
| --- | --- | --- | --- | --- | --- |
| 2026-11-28 | Equipo | Claude (Anthropic) | Planificación, estructura del repositorio y plantillas | Propuesta de organización y plantillas de documentos | Revisado y adaptado por el equipo |
| 2026-11-28 | Julio | Codex (OpenAI) | E05, casos y trazabilidad, fuentes y mock de biblioteca | Borrador de criterios y casos, consulta de fuentes públicas, fichas de ejemplo y código del mock | Pendiente de revisión humana |
| 2026-11-28 | Julio | Codex (OpenAI) | Contenido de 29110-1-1, 29110-1-2, 29110-2-1 y 29110-4-1 | Paráfrasis de la información pública, propuesta de ítems con evidencias y roles, y validación de los JSON | Pendiente de revisión cruzada |
| 2026-11-28 | Jordy | Claude (Anthropic) | E00 acta de arranque, lista de revisión del E01, borrador del E02 (secciones del GP), fichas de fuentes de 29110-3-1/3-2/5-3/5-4, ADR 0003 | Borradores de estructura, propuestas y estimaciones iniciales; búsqueda de las fichas oficiales en iso.org | [PENDIENTE: revisión y ajuste por Jordy y aprobación del equipo en la reunión] |
| 2026-11-29 | Jordy | Claude (Anthropic) | Fichas de 29110-3-1, 3-2, 5-3 y 5-4 (docs/fuentes/) | Análisis de las fichas oficiales de ISO, de las vistas previas públicas de 3-1, 3-2 y 5-3 y de los textos gratuitos de 29110-1-1 y 29110-5-4; borrador de introducciones con paráfrasis y citas APA, y de las listas de verificación | [PENDIENTE: revisión de Jordy y revisión cruzada de otro integrante] |
| 2026-11-30 | Jordy | Claude (Anthropic) | Esquema JSON v1.0, plantilla de ficha, conversor `scripts/fichas/`, JSON de 3-1/3-2/5-3/5-4, E02 v0.2 (calendario y estimaciones), acuerdos del E00, ADR 0003, RF-13 y CP-M6, `equipo/jordy/coordinacion-integracion.md` | Propuesta del esquema y del script; reparto de horas según la guía y lo acordado en la reunión; comparación de las ramas de Ricardo y Julio y ajustes de concordancia | [PENDIENTE: revisión de Jordy; cada integrante confirma sus estimaciones antes del D3] |
feature/m1-m3-biblioteca
| 2026-11-30 | Julio | Gemini (Google) | Migración a esquema v1.0 de las 4 fichas, ejemplos, mock y bitácora | Adaptación de `docs/fuentes/*.md`, conversión en copia temporal, validación v1.0, ajuste de `biblioteca.mjs` y registro de bloqueo HTTP 403 | Revisado con validación automática; pendiente de revisión cruzada |
docs/andres-plan-pruebas
docs/andres-plan-pruebas
| 2026-12-02 | Andrés | Claude (Anthropic) | Plan de pruebas (E09a), casos CP-EVAL, CP-M5, CP-RNF-04, CP-E2E y CP-CONT-01 (E09b) y filas de la trazabilidad | Análisis del repositorio y de las ramas del equipo; borrador del plan, de los casos y de la comprobación de coherencia de identificadores | [PENDIENTE: revisión de Andrés y de los dueños de cada módulo] |
docs/andres-estimaciones
| 2026-12-03 | Andrés | Claude (Anthropic) | Estimaciones de Andrés en el E02 (§5.3 y §5.5): tareas T-A01 a T-A16 | Revisión de la matriz de documentos del README frente a las tareas del plan v0.2, borrador de las horas, de las fechas y de las tareas que faltaban, y comprobación de las sumas | [PENDIENTE: Andrés confirma cada hora y su disponibilidad; Jordy decide cómo cubrir la carga] |
develop
| 2026-11-30 | Ricardo | Codex (OpenAI) | E01 v0, ADR 0001, criterios RF-15/RF-16, bitácora y coordinación personal | Contraste de la guía y ramas del repositorio; redacción de borradores y preparación del primer PR documental | E01 aceptado expresamente por Ricardo el 2026-12-01; revisión cruzada del GP pendiente. Los demás productos conservan su revisión específica pendiente |
| 2026-12-01 | Ricardo | Codex (OpenAI) | E01 v0.3, respuestas O1–O12 y revisión de avances del equipo | Lectura de PR y observaciones del GP; correcciones documentales y comprobaciones del conversor, esquema y servicio PDF en copias temporales | Ricardo acepta E01 y sus respuestas O1–O12 el 2026-12-01; se publica v1.0 [revisado]. Conformidad GP pendiente; no equivale a aprobación de H1, ADR ni código ajeno |
| 2026-12-01 | Ricardo | Codex (OpenAI) | Integración de develop, resolución D02, actualización E01 §7.1, revisión posterior del equipo y redacción documental | Conservación de filas de IA; comprobación de fichas/mocks de Julio y cálculo de Andrés; ajuste de autoría por rol y registro de horas comunicadas por Ricardo | Ricardo confirma 2 h el 30-nov y 2 h el 01-dic y posteriormente acepta E01 en este chat. Se registra su aprobación del Enunciado; las comprobaciones técnicas y demás documentos conservan sus revisiones propias |
develop
develop
