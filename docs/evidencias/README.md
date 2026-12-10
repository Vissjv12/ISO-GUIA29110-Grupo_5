# Carpeta de evidencias del Perfil Básico — índice

Para la demostración, abre la [vista navegable de evidencias por fase PDCA](estado-pdca.html)
desde una copia local de `docs/`. Permite filtrar por fase, buscar evidencias y abrir sus fuentes.

Entregable 4 de la Tabla 9 («enunciado, plan, actas, solicitudes de cambio, informe de pruebas y acta de
aceptación»). Se entrega `docs/` exportada a PDF. Este índice relaciona cada ítem de la Tabla 7 con su archivo
y registra qué tan lista está cada evidencia.

**Actualizado:** 2026-12-09 por Jordy (GP), con la rama `develop` (commit `6df56d4`, PR #1 a #65 integrados: M1 a M7,
**14 de 14 fichas**, **179 pruebas automatizadas**, E05 v0.6 y E06 v0.6 consolidadas, **SC-01, SC-02 y SC-03 cerradas**,
`B1` y `RF-08` verificados, `RNF-04`/`05`/`06` ejecutados, reporte PDF definitivo **E19** de SoftAndes S.A.S., 2.º respaldo
**E13**, `RA-03`, instalador Docker + Railway Free, E16 v0.5, E17 Quarto con 59 capturas y E18 v0.2).
Las rutas son relativas a `docs/`.

**Estados:** *Lista* = completa y aprobada o aceptada · *Borrador* = con contenido, falta revisión o
aprobación · *Plantilla* = solo el formato, sin contenido · *Falta* = el archivo no existe.

## 1. Gestión del Proyecto (GP)

| Ítem de la Tabla 7 | Evidencia | Archivo | Estado | Qué falta | Responsable |
| --- | --- | --- | --- | --- | --- |
| Se revisó el Enunciado del trabajo y las instrucciones de entrega | Enunciado [revisado] | gestion/01-enunciado-trabajo.md | **Lista** (v1.0, revisado por GP y aprobado por CL en PR #2) | — | Jordy; Ricardo (CL) |
| Plan con tareas, estimaciones, calendario, recursos, riesgos y control de versiones | Plan del proyecto | gestion/02-plan-proyecto.md | Borrador (v0.3 + §9 de Ricardo) | Horas reales de Andrés y firmas de cierre (E02 v1.0) | Jordy; equipo |
| Reportes de avance y actas | Reportes; actas | gestion/reportes-avance/RA-01.md, RA-02.md, RA-03.md; gestion/actas/E00-acta-arranque.md | **Lista** (RA-01, RA-02 y RA-03 emitidos; E00 v0.4 consolidada con acuerdos) | Firmas restantes en E00 | Jordy |
| Respaldo periódico del repositorio | Registro de respaldos | gestion/respaldos.md | **Lista** (v0.3: **2 respaldos `git bundle` verificados** el 06-dic y 09-dic con SHA-256) | — | Jordy; Ricardo |
| Avance real vs. plan y acciones correctivas | Acciones correctivas (E11) | gestion/acciones-correctivas.md | Avanzado (v0.4: **AC-02, AC-03 y AC-05 cerradas**; AC-01 y AC-04 abiertas) | Cerrar AC-01 (horas Andrés) y AC-04 (E15) | Jordy; Andrés |
| Solicitudes de cambio evaluadas con estado | SC y registro de cambios | gestion/cambios/SC-01.md, SC-02.md, SC-03.md, SC-03-decision-cl.md, registro-cambios.md | **Lista** (**3 de 3 cerradas**: **SC-01** implementada y verificada en PR #54; **SC-02** rechazada; **SC-03** implementada en PR #58 y verificada independientemente) | — | Ricardo (CL); Julio; Andrés; Jordy |
| El cliente firma el acta de aceptación | Acta de aceptación (E20) | gestion/acta-aceptacion.md | Preparada para firma (v0.5, corte `6df56d4` con E19, B1 y RNF-01 a 07) | Decisión y firma del CL tras cerrar E15 | Jordy; Ricardo (CL) |

## 2. Implementación de Software (IS)

| Ítem de la Tabla 7 | Evidencia | Archivo | Estado | Qué falta | Responsable |
| --- | --- | --- | --- | --- | --- |
| Revisión del plan al iniciar la implementación | Acta de reunión | gestion/actas/2026-12-01-01-revision-plan-is.md | Borrador (v0.1, reconstruida) | Conformidad de los cuatro asistentes | Jordy; equipo |
| Especificación verificada y validada | Especificación; verificación; validación | requisitos/especificacion.md; requisitos/verificacion-e05.md; requisitos/validacion.md | **Lista** (E05 v0.5 validada en **E06 v0.6**; **E05 v0.6** con `RF-08` y `RF-09` consolidada y verificada en PR #64/#65) | — | Julio; Andrés; Ricardo (CL) |
| Arquitectura y diseño detallado trazables | Diseño; contrato; matriz | diseno/arquitectura.md, diseno/modelo-er.md, api/openapi.yaml, pruebas/trazabilidad.md | **Lista** (v0.2 + figuras SVG/PNG + **E08 v0.13** con los 23 requisitos actualizados: `SC-01`, `SC-03`, `B1`, `RF-08`, `CP-EVAL-14`, `E19` y `RNF-04`/`05`/`06`) | — | Ricardo; Andrés; Julio; Jordy |
| Componentes con pruebas unitarias | Código; resultados | `backend/`, `frontend/`; pruebas/resultados/ | **Lista** (**179 pruebas automatizadas** en verde: 137 backend + 42 frontend, más resultados de `SC-01`, `SC-03`, `B1`, `RF-08`, `RNF-04`, `RNF-05`, `RNF-06` y `E19`) | — | Cada dueño |
| Pruebas de integración documentadas | Plan, casos, informe de pruebas | pruebas/plan-pruebas.md, pruebas/casos.md, pruebas/informe-pruebas.md | En curso (E09a y E09b v0.10 al día); **E15 pendiente de consolidación** | Redactar **E15** consolidando pruebas, RNF y cambios | Andrés |
| Configuración entregada con guías | Configuración; manuales | entrega/configuracion-software.md, despliegue.md, hosting-gratuito.md; manuales/usuario/ (E17); manuales/manual-tecnico.md (E18) | **Lista en contenido** (E16 v0.5, prueba independiente `RNF-06` + Railway Free, E17 Quarto con **59 capturas**, E18 v0.2 y README §8) | Exportar E17 y E18 a **PDF** y fijar tag `v1.0` | Ricardo; Jordy |

## 3. Otros entregables que se adjuntan

| Entregable | Archivo | Estado | Qué falta |
| --- | --- | --- | --- |
| Informe técnico (entregable 3) | informe/informe-tecnico.md y informe/word/informe-tecnico.docx | **Consolidado (v1.0)** | Exportar a **PDF en APA 7** tras incorporar enlace final de E15 |
| Declaración de uso de IA | informe/declaracion-ia.md | **Al día** (50 filas en orden cronológico) | Confirmación final de filas propias de cada autor |
| Fichas de las normas | fuentes/ y `contenido/normas/` | **Lista (14 de 14 integradas, validadas y verificadas en `T-J08`)** | — |
| Decisiones de arquitectura | adr/ | **ADR 0002 y ADR 0003 aceptados**; ADR 0001 implementado en código | — |
| Reporte de evaluación de la organización de ejemplo (E19) | entrega/reporte-softandes-29110-5-1-2.pdf | **Lista** (SoftAndes S.A.S. evaluada sobre `29110-5-1-2`, 72 ítems: `59 C`, `8 P`, `3 NC`, `2 NA` → `90,0 %`, `Casi conforme`) | — |
| Presentación (D04) | presentacion/presentacion.html, guion-demo.md | **Lista** (PR #61: 6 diapositivas + guion 10 min + `estado-pdca.html`) | Ensayo final de 10 min |

## 4. Faltantes finales para el cierre (2026-12-10)

1. **Andrés (QA):** publicar el **Informe de pruebas (`E15`)** y completar `equipo/andres/bitacora.md`.
2. **Exportación final a PDF:** compilar **E17** (`quarto render --to pdf`), **E18**, **D01** (APA 7) y carpeta `docs/`.
3. **Firma y etiquetado (`H4`):** firma de Ricardo (CL) y Jordy (GP) en **E20** (`acta-aceptacion.md`) y merge `develop → main` con tag `v1.0`.

## 5. Cómo se arma la entrega

1. Fusionar en `develop` los últimos PR y actualizar este índice.
2. Exportar cada documento de `docs/` a PDF, en el orden de las tablas anteriores.
3. Revisar que ningún PDF ni el paquete entregable contengan texto copiado de las normas ISO ni documentos con licencia: solo paráfrasis propia y enlaces oficiales.
