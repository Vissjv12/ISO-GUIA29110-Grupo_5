# Carpeta de evidencias del Perfil Básico — índice

Para la demostración, abre la [vista navegable de evidencias por fase PDCA](estado-pdca.html)
desde una copia local de `docs/`. Permite filtrar por fase, buscar evidencias y abrir sus fuentes.

Entregable 4 de la Tabla 9 («enunciado, plan, actas, solicitudes de cambio, informe de pruebas y acta de
aceptación»). Se entrega `docs/` exportada a PDF. Este índice relaciona cada ítem de la Tabla 7 con su archivo
y registra qué tan lista está cada evidencia.

**Actualizado:** 2026-12-06 por Jordy (GP), con la rama `develop` (commit `e2292db`, M1 a M5 y M7 integrados) y los PR
en revisión.
Las rutas son relativas a `docs/`.

**Estados:** *Lista* = completa y aprobada o aceptada · *Borrador* = con contenido, falta revisión o
aprobación · *Plantilla* = solo el formato, sin contenido · *Falta* = el archivo no existe.

## 1. Gestión del Proyecto (GP)

| Ítem de la Tabla 7 | Evidencia | Archivo | Estado | Qué falta | Responsable |
| --- | --- | --- | --- | --- | --- |
| Se revisó el Enunciado del trabajo y las instrucciones de entrega | Enunciado [revisado] | gestion/01-enunciado-trabajo.md | Lista (v1.0, aceptado por el CL) | Aprobar el PR como GP | Jordy |
| Plan con tareas, estimaciones, calendario, recursos, riesgos y control de versiones | Plan del proyecto | gestion/02-plan-proyecto.md | Borrador (v0.3) | Aprobación del equipo | Jordy |
| Reportes de avance y actas | Reportes; actas | gestion/reportes-avance/RA-01.md; gestion/actas/E00-acta-arranque.md | Borrador (RA-01 v0.1; E00 v0.3) | RA-02 con el cierre de AC-01 a AC-04; aprobar E00 | Jordy |
| Respaldo periódico del repositorio | Registro de respaldos | gestion/respaldos.md | Plantilla | Registrar al menos un respaldo con fecha, commit y ubicación | Jordy |
| Avance real vs. plan y acciones correctivas | Acciones correctivas (E11) | gestion/acciones-correctivas.md | Borrador (AC-01 a AC-03 en `develop`; AC-04 en el PR de M6) | Cerrar cada AC con su verificación en el RA-02 | Jordy |
| Solicitudes de cambio evaluadas con estado | SC y registro de cambios | gestion/cambios/SC-01.md, SC-02.md, registro-cambios.md | Plantilla (SC «por emitir») | Emitir SC-01 y SC-02 con la plantilla, evaluarlas y registrar su estado | Ricardo (CL) emite; Jordy registra |
| El cliente firma el acta de aceptación | Acta de aceptación (E20) | gestion/acta-aceptacion.md | Borrador (v0.2, sin decisión del CL) | Completar al cierre; decisión y firma del CL | Jordy; Ricardo (CL) |

## 2. Implementación de Software (IS)

| Ítem de la Tabla 7 | Evidencia | Archivo | Estado | Qué falta | Responsable |
| --- | --- | --- | --- | --- | --- |
| Revisión del plan al iniciar la implementación | Acta de reunión | gestion/actas/*-revision-plan-is.md | Falta | Acta de la revisión del plan antes de construir [PENDIENTE: confirmar si se trató en la reunión en clase del 2026-12-03] | Jordy |
| Especificación verificada y validada | Especificación; verificación; validación | requisitos/especificacion.md; requisitos/verificacion-e05.md; requisitos/validacion.md | Borrador (E05 v0.3 y registro de verificación en el PR de M6; E06 v0.2) | Dictamen de Andrés y sesión de validación con el CL | Andrés; Julio y Ricardo |
| Arquitectura y diseño detallado trazables | Diseño; contrato; matriz | diseno/arquitectura.md, diseno/modelo-er.md, api/openapi.yaml, pruebas/trazabilidad.md | Borrador (v0.2) | Aprobación del LT; exportar los diagramas como figuras | Ricardo |
| Componentes con pruebas unitarias | Código; resultados | `backend/`, `frontend/`; pruebas/resultados/ | Borrador (156 pruebas aprobadas en `develop`; 160 con el PR de M6) | Prueba manual final del sistema integrado | Cada dueño |
| Pruebas de integración documentadas | Plan, casos, informe de pruebas | pruebas/plan-pruebas.md, pruebas/casos.md, pruebas/informe-pruebas.md | Borrador (E09a y E09b, con CP-EVAL y CP-M5 automatizados); el informe E15 es Plantilla | Redactar el E15 con los resultados de Pytest y de la prueba manual | Andrés |
| Configuración entregada con guías | Configuración; manuales | entrega/configuracion-software.md; manuales/manual-usuario.md, manual-tecnico.md | Plantilla (el PR #38 agrega la parte de M7 a los manuales) | Versión entregada, instalación probada en otro equipo (RNF-06) y manuales completos | Ricardo y Jordy |

## 3. Otros entregables que se adjuntan

| Entregable | Archivo | Estado |
| --- | --- | --- |
| Informe técnico (entregable 3) | informe/informe-tecnico.md y informe/word/informe-tecnico.docx | Borrador (v0.2) |
| Declaración de uso de IA | informe/declaracion-ia.md | Al día |
| Fichas de las normas | fuentes/ y `contenido/normas/` | 8 de 14 |
| Decisiones de arquitectura | adr/ | ADR 0001 a 0003 |
| Reporte de evaluación de la organización de ejemplo (E19) | [PENDIENTE: evaluar SoftAndes S.A.S. en el sistema y generar el PDF con M6; M4 y M5 ya están integrados] | Falta |
| Presentación | presentacion/ | Plantilla |

## 4. Faltantes que más pesan

1. **Especificación verificada y validada** (IS): la verificación de Andrés destraba la validación del CL (E06).
2. **SC-01 y SC-02** (GP): la Tabla 7 pide solicitudes de cambio evaluadas y con estado.
3. **Acta de revisión del plan de IS** y **registro de respaldos** (GP/IS): son cortos, pero hoy no existen.
4. **Informe de pruebas (E15)** y **reporte de la organización de ejemplo (E19)**: M4 y M5 ya están integrados, así que
   ya se pueden hacer.
5. **Acta de aceptación firmada** (GP): va al final.

## 5. Cómo se arma la entrega

1. Fusionar en `develop` todos los PR de documentación y actualizar este índice.
2. Exportar cada documento de `docs/` a PDF, en el orden de las tablas anteriores.
3. Revisar que ningún PDF contenga texto copiado de las normas ISO ni documentos con licencia: solo paráfrasis
   propia y enlaces oficiales.
