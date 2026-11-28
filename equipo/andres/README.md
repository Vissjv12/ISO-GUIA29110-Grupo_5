# Andrés — Programador + Responsable de pruebas (PR + QA)

Eres el corazón funcional y de calidad: evaluación, cálculo, tablero y todo el sistema de pruebas.
Es justo el enfoque de la asignatura.

## Documentos que elaboras (tus commits)

| ID | Documento | Archivo | Cuándo |
| --- | --- | --- | --- |
| — | ADR 0002 Reglas del cálculo | `docs/adr/0002-reglas-calculo.md` | Fase 0 |
| — | Contrato de API (junto con Ricardo) | `docs/api/openapi.yaml` | Fase 0 |
| E09 | Plan de pruebas + casos y procedimientos | `docs/pruebas/plan-pruebas.md`, `casos.md` | Semanas 1–2 |
| E08 | Matriz de trazabilidad (dueño) | `docs/pruebas/trazabilidad.md` | Semanas 1–3 |
| E14 | Resultados de pruebas unitarias (consolidado) | `docs/pruebas/resultados/` | Semanas 2–3 |
| E15 | Informe de pruebas | `docs/pruebas/informe-pruebas.md` | Semana 3 |
| E19 | Evaluación de la organización de ejemplo, cargada en el sistema | Datos en el sistema; el PDF lo genera Jordy | Semana 3 |
| D01 | Informe: sección de pruebas | `docs/informe/06-pruebas.md` | Semana 3 |

## Lo que aportas o revisas

| Documento | Tu parte |
| --- | --- |
| E05 | **Verificas** la especificación (checklist §7) y redactas los RF de M4/M5 |
| E07 | Revisas el diseño de Ricardo |
| E12 | Evalúas el impacto de SC-01 en M5, la implementas y verificas las pruebas de cada SC |
| E17 | Secciones 3 y 4 del manual de usuario (M4, M5) |
| CI | Configuras GitHub Actions: linter, Pytest, Vitest y cobertura |

## Código (tus carpetas)

`backend/app/services/cumplimiento.py`, `backend/app/api/evaluaciones.py`, `frontend/src/modules/checklist`,
`frontend/src/modules/tablero`. Ramas: `feature/m4-checklist`, `feature/m5-tablero`, `change/SC-01-*`.

- **Pruebas primero:** escribe CP-CALC-01…07 como pruebas de Pytest antes de programar el cálculo.
- **M4 (RF-05–RF-08):** organizaciones, lista con C/P/NC/NA, evidencias, responsable, fecha, observación.
- **M5 (RF-09–RF-12, RF-14):** porcentajes, estados, gráficos, brechas e historial.
- E2E con Playwright y RNF-04 (< 2 s).

## Normas que investigas y cargas

29110-5-1-1 (Entrada) y **29110-5-1-2 (Básico), con todas las tareas de GP.1–GP.4 e IS.1–IS.6**.
Es la más pesada.

## Primeros pasos

1. [ ] Arranque (E00): presentar el ADR 0002 para que el CL lo apruebe.
2. [ ] Escribir las pruebas unitarias del cálculo (rojas) y la firma de la función.
3. [ ] Crear el borrador del plan de pruebas y las evaluaciones simuladas para Jordy.
4. [ ] Anotar tu trabajo en [bitacora.md](bitacora.md).
