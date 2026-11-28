# Ricardo — Líder técnico + Diseñador (LT + DIS) · Cliente simulado (CL)

Tienes dos sombreros, y es importante no mezclarlos:

- **Como LT/DIS** construyes la base técnica: arquitectura, BD, login, M7 y gestión de familias.
- **Como CL simulado** emites el Enunciado del trabajo, validas requisitos, pides los cambios y firmas la
  aceptación. Firma siempre como «CL (simulado)» y **nunca implementes un cambio que tú pediste**.

## Documentos que elaboras (tus commits)

| ID | Documento | Archivo | Cuándo |
| --- | --- | --- | --- |
| E01 | Enunciado del trabajo v0 (como CL) | `docs/gestion/01-enunciado-trabajo.md` | **D1, el primer documento del proyecto** |
| — | ADR 0001 Stack | `docs/adr/0001-stack.md` | Fase 0 |
| — | Contrato de API (junto con Andrés) | `docs/api/openapi.yaml` | Fase 0 |
| E07 | Diseño de software y modelo ER | `docs/diseno/arquitectura.md`, `docs/diseno/modelo-er.md` | Semana 1 |
| E04 | Acta de revisión del plan al iniciar la implementación | `docs/gestion/actas/AAAA-MM-DD-NN-revision-plan-is.md` | Inicio de la semana 2 |
| E12 | SC-01 y SC-02, sección «Propuesta» (como CL) | `docs/gestion/cambios/SC-01.md`, `SC-02.md` | Semana 2 |
| E16 | Configuración de software entregada | `docs/entrega/configuracion-software.md` | Semana 3 |
| E18 | Manual técnico de instalación y mantenimiento + instalación del README | `docs/manuales/manual-tecnico.md`, `README.md` §8 | Semanas 2–3 |
| D01 | Informe: arquitectura, modelo de datos, justificación tecnológica | `docs/informe/03-*.md`, `04-*.md`, `05-*.md` | Semana 3 |

## Lo que aportas o apruebas

| Documento | Tu parte |
| --- | --- |
| E01 revisado | Respondes a las observaciones de Jordy y apruebas la versión [revisada] (CL) |
| E02 Plan | Escribes §9 (control de versiones) y estimas tus tareas; apruebas el plan (CL) |
| E05 / E06 | Validas la especificación de Julio y firmas el resultado de validación (CL) |
| E08 | Agregas la columna de diseño en la trazabilidad |
| E09 / E14 | Casos de prueba de seguridad (CP-SEG), familias (CP-FAM) y resultados de tus pruebas |
| E13 | Ejecutas el respaldo semanal (tag + zip) |
| E17 | Secciones 1 (ingreso y roles) y 6 (administración y familias) del manual de usuario |
| E20 | Firmas el acta de aceptación (CL) |

## Código (tus carpetas)

`backend/app/models`, `backend/app/repositories`, `backend/app/auth`, `backend/app/admin`,
`frontend/src/modules/admin`. Ramas: `feature/core-db`, `feature/m7-admin`.

- Arquitectura de 3 capas, BD con SQLAlchemy y carga de JSON a la BD (en coordinación con Julio).
- Login con contraseña cifrada (bcrypt) y roles admin, evaluador y consultor.
- **M7 + gestión de familias (RF-15, RF-16):** CRUD de familia, grupo, norma, apartado, ítem y usuario;
  importación JSON/YAML; selector de familia. Criterio: registrar ISO/IEC 25010 sin tocar el código.
- Despliegue con usuario de prueba para el docente.

## Normas que investigas y cargas

29110-5-1-3 (Intermedio), 29110-5-1-4 (Avanzado), 29110-5-6-1 y 29110-5-6-2 (Ingeniería de sistemas).
Para cada una: JSON en `contenido/normas/` + fuentes APA en `docs/fuentes/` + lista con ≥ 5 ítems.

## Primeros pasos

1. [ ] Asistir al arranque (E00) y escribir el Enunciado v0 (E01) el mismo día.
2. [ ] Redactar el ADR 0001 y el borrador del modelo ER.
3. [ ] Acordar con Andrés el `openapi.yaml`.
4. [ ] Configurar la protección de `main` y `develop` en GitHub.
5. [ ] Anotar tu trabajo en [bitacora.md](bitacora.md).
