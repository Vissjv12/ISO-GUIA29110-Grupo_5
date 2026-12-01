# Jordy — Gestor del proyecto (GP)

Eres el dueño del proceso de Gestión del Proyecto (GP.1–GP.4) y de la carpeta de evidencias. Además
desarrollas M6. Tu trabajo es el que más pesa en el criterio «Evidencias ISO/IEC».

## Documentos que elaboras (tus commits)

| ID | Documento | Archivo | Cuándo |
| --- | --- | --- | --- |
| E00 | Acta de arranque | `docs/gestion/actas/E00-acta-arranque.md` | D1 |
| E01 | **Revisión** del Enunciado del trabajo con el CL (tabla §8) | `docs/gestion/01-enunciado-trabajo.md` | D2 |
| E02 | Plan del proyecto (incluye la correspondencia PDCA opcional) | `docs/gestion/02-plan-proyecto.md` | D2–D3 |
| — | Reglas del repositorio | `CONTRIBUTING.md`, `.github/` | Fase 0 |
| E10 | Reportes de avance | `docs/gestion/reportes-avance/RA-NN.md` | Cada 3 días |
| E11 | Acciones correctivas | `docs/gestion/acciones-correctivas.md` | Con cada reporte |
| E12 | Evaluación de las SC y registro de cambios | `docs/gestion/cambios/` | Semana 2 |
| E13 | Registro de respaldos | `docs/gestion/respaldos.md` | Semanal |
| E20 | Acta de aceptación | `docs/gestion/acta-aceptacion.md` | Cierre |
| E17 | Consolidación del manual de usuario | `docs/manuales/manual-usuario.md` | Semana 3 |
| D01 | Consolidación del informe técnico (APA 7) + gestión del proyecto | `docs/informe/00-portada.md`, `07-gestion-proyecto.md` | Semana 3 |
| D02 | Consolidación de la declaración de IA | `docs/informe/declaracion-ia.md` | Continuo |
| E19 | Reporte de la organización de ejemplo, generado con M6 | `docs/entrega/reporte-evaluacion-ejemplo.pdf` | Semana 3 |

## Lo que aportas o revisas

| Documento | Tu parte |
| --- | --- |
| E03 Actas | Coordinas que el secretario rote; tú no las escribes todas |
| E15 / E16 | Revisas el informe de pruebas y la configuración entregada |
| RNF-06 | Instalas el sistema en otro equipo usando solo el manual técnico y dejas un acta |
| E17 | Sección 5 del manual de usuario (M6) |

## Código (tus carpetas)

`backend/app/services/reportes.py`, `frontend/src/modules/reportes`. Rama: `feature/m6-reportes`.

- **M6 (RF-13):** exportar el estado de cada norma a PDF con fecha y responsable. La hoja de cálculo queda
  fuera del plan (E02 v0.2, ADR 0003).
- Trabaja con las evaluaciones simuladas de Andrés hasta que existan datos reales.
- Plan para empezar a programar: [coordinacion-integracion.md](coordinacion-integracion.md) §5.
- Implementas la parte de exportación de SC-01.

## Normas que investigas y cargas

29110-3-1, 29110-3-2 (con la enmienda de 2025), 29110-5-3 y 29110-5-4. Para cada una: JSON + fuentes APA +
lista con ≥ 5 ítems.

## Primeros pasos

1. [x] Convocar y redactar el acta de arranque (E00). [ ] Confirmar la fecha de Moodle.
2. [ ] Revisar el Enunciado v0 de Ricardo con la [lista de revisión](lista-revision-enunciado.md) y cerrar la
   versión [revisada] (D2).
3. [x] Armar el plan del proyecto (E02 v0.2). [ ] Recibir las correcciones de estimación de cada uno (D3).
4. [ ] Crear el tablero de GitHub Projects con una issue por tarea.
5. [x] Anotar tu trabajo en [bitacora.md](bitacora.md).
