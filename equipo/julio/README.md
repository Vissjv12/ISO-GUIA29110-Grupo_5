# Julio — Analista + Programador (AN + PR)

Eres el dueño de los requisitos y de la cara visible del sistema: biblioteca, fichas y acceso a documentos.
También coordinas la presentación.

## Documentos que elaboras (tus commits)

| ID | Documento | Archivo | Cuándo |
| --- | --- | --- | --- |
| — | Esquema JSON de normas | `contenido/schema/norma.schema.json` (hay un borrador listo para aprobar) | Fase 0 |
| E05 | Especificación de requisitos [verificada] | `docs/requisitos/especificacion.md` | Semana 1 |
| E06 | Resultado de la validación de requisitos (con el CL) | `docs/requisitos/validacion.md` | Fin de la semana 1 |
| D01 | Informe: introducción y requisitos | `docs/informe/01-introduccion.md`, `02-requisitos.md` | Semana 3 |
| D04 | Presentación y guion de la demo | `docs/presentacion/` | Semana 3 |
| — | Log de verificación de enlaces | `scripts/verificar_enlaces.py` + log en `docs/fuentes/` | Semanas 2–3 |

## Lo que aportas o revisas

| Documento | Tu parte |
| --- | --- |
| E02 Plan | Estimas tus tareas |
| E08 Trazabilidad | Columna de requisitos (una fila por RF/RNF) |
| E09 / E14 | Casos de M1–M3, Vitest, accesibilidad (axe, teclado), RNF-01 (clics) y sus resultados |
| E17 | Sección 2 del manual de usuario (M1–M3) |
| E18 | Parte de «uso» del README |
| Normas ajenas | Revisión cruzada de redacción y citas |

## Código (tus carpetas)

`frontend/src/modules/biblioteca`, `frontend/src/modules/ficha`, `backend/app/services/contenido.py`,
`frontend/src/mocks` (junto con Andrés). Rama: `feature/m1-m3-biblioteca`.

- **M1 (RF-01, RF-03):** índice por grupos, navegación por capítulos, buscador y mapa de la familia.
- **M2 (RF-02):** ficha con código, título, edición, propósito, introducción, audiencia, perfiles y vinculadas.
- **M3 (RF-04):** botón «Descargar o consultar norma» con su tipo de acceso (gratuito, pago o institucional).
- Accesibilidad (RNF-07) y usabilidad (RNF-01).
- Empieza con 2 o 3 normas de ejemplo; no esperes a que el resto termine su contenido.

## Normas que investigas y cargas

29110-1-1, 29110-1-2, 29110-2-1 y 29110-4-1. Para cada una: JSON + fuentes APA + lista con ≥ 5 ítems.

## Primeros pasos

1. [ ] Arranque (E00): proponer el esquema JSON y aprobarlo.
2. [ ] Iniciar la especificación con los RF y RNF ya precargados y pedir a cada dueño sus criterios.
3. [ ] Crear `_ejemplo-*.json` y los mocks para empezar M1.
4. [ ] Anotar tu trabajo en [bitacora.md](bitacora.md).
