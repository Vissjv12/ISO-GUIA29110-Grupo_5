# Carpeta de evidencias del Perfil Básico — índice

Para la demostración, abre la [vista navegable de evidencias por fase PDCA](estado-pdca.html)
desde una copia local del repositorio. Permite filtrar por fase, buscar evidencias y abrir sus fuentes.

Entregable 4 de la Tabla 9 («enunciado, plan, actas, solicitudes de cambio, informe de pruebas y acta de
aceptación»). Se entrega `docs/` exportada a PDF. Este índice relaciona cada ítem de la Tabla 7 con su archivo
y registra qué tan lista está cada evidencia.

**Actualizado:** 2026-12-09, con `develop` en `6df56d4` (PR #60–#65 integrados). M1–M7 integrados, 14 fichas, E06 v0.6 y E19 disponible. Las rutas son relativas a `docs/`.

**Estados:** *Lista* = completa y aprobada o aceptada · *Borrador* = con contenido, falta revisión o
aprobación · *Plantilla* = solo el formato, sin contenido · *Falta* = el archivo no existe.

## 1. Gestión del Proyecto (GP)

| Ítem de la Tabla 7 | Evidencia | Archivo | Estado | Qué falta | Responsable |
| --- | --- | --- | --- | --- | --- |
| Se revisó el Enunciado del trabajo y las instrucciones de entrega | Enunciado [revisado] | gestion/01-enunciado-trabajo.md | **Lista** (v1.0, revisado por GP y aprobado por CL en PR #2) | — | Jordy; Ricardo (CL) |
| Plan con tareas, estimaciones, calendario, recursos, riesgos y control de versiones | Plan del proyecto | gestion/02-plan-proyecto.md | **Disponible** (E02 v0.3 validada por el GP en el PR #10) | Horas reales y aprobación final del CL | Jordy; equipo |
| Reportes de avance y actas | Reportes; actas | gestion/reportes-avance/RA-01.md, RA-02.md; gestion/actas/E00-acta-arranque.md | **Disponible** (RA-01 y RA-02 emitidos; E00 v0.4 consolidada y RA-03 en la rama de cierre) | Registrar las conformidades restantes de E00 en el PR correspondiente | Jordy; equipo |
| Respaldo periódico del repositorio | Registro de respaldos | gestion/respaldos.md | Borrador (v0.2: 1.er bundle verificado el 06-dic) | Copia externa (Drive/USB) y 2.º respaldo al cierre (`v1.0`) | Jordy; Ricardo |
| Avance real vs. plan y acciones correctivas | Acciones correctivas (E11) | gestion/acciones-correctivas.md | Avanzado (v0.4: **AC-02, AC-03 y AC-05 cerradas**; AC-01 y AC-04 abiertas) | Cerrar AC-01 (horas) y AC-04 (E15) en RA-03 | Jordy |
| Solicitudes de cambio evaluadas con estado | SC y registro de cambios | gestion/cambios/SC-01.md, SC-02.md, SC-03.md, SC-03-decision-cl.md, registro-cambios.md | **Lista** (**3 de 3 cerradas**: **SC-01** implementada y verificada en PR #54; **SC-02** rechazada; **SC-03** implementada en PR #58 y verificada independientemente) | — | Ricardo (CL); Julio; Andrés; Jordy |
| El cliente firma el acta de aceptación | Acta de aceptación (E20) | gestion/acta-aceptacion.md | Borrador actualizado al D8 (v0.4, preparado para sesión de cierre) | Decisión y firma del CL en E20 tras consolidar E15 | Jordy; Ricardo (CL) |

## 2. Implementación de Software (IS)

| Ítem de la Tabla 7 | Evidencia | Archivo | Estado | Qué falta | Responsable |
| --- | --- | --- | --- | --- | --- |
| Revisión del plan al iniciar la implementación | Acta de reunión | gestion/actas/2026-12-01-01-revision-plan-is.md | Borrador (v0.1, reconstruida) | Conformidad de los cuatro asistentes | Jordy; equipo |
| Especificación verificada y validada | Especificación; verificación; validación | requisitos/especificacion.md; requisitos/verificacion-e05.md; requisitos/validacion.md | **Lista en línea base v0.5** (verificada por QA en PR #43/#51 y **validada con observaciones en E06 v0.6 con firmas de CL y AN**, PR #57 y #59) | Dictamen de QA sobre E05 v0.6 | Julio; Andrés; Ricardo (CL) |
| Arquitectura y diseño detallado trazables | Diseño; contrato; matriz | diseno/arquitectura.md, diseno/modelo-er.md, api/openapi.yaml, pruebas/trazabilidad.md | Avanzado (v0.2 + figuras SVG/PNG + E08 v0.9 con `SC-01`, `SC-03`, `CP-EVAL-14` y `E19`) | Actualizar filas de `B1`, `RNF-04` y `RNF-06` al cerrar E15 | Ricardo; Andrés; Julio |
| Componentes con pruebas unitarias | Código; resultados | `backend/`, `frontend/`; pruebas/resultados/ | **Lista** (174 pruebas automatizadas en el corte `8cb3ea0`. [Prueba independiente B1 y RF-08](../pruebas/resultados/2026-12-09-verificacion-julio-b1-rf08.md)) | Incorporar el resultado independiente de B1 a E15 | Cada dueño |
| Pruebas de integración documentadas | Plan, casos, informe de pruebas | pruebas/plan-pruebas.md, pruebas/casos.md, pruebas/informe-pruebas.md | En curso (E09a y E09b al día); **E15 sigue en Plantilla** | Redactar **E15** consolidando pruebas, RNF y cambios | Andrés |
| Configuración entregada con guías | Configuración; manuales | entrega/configuracion-software.md, despliegue.md, hosting-gratuito.md; manuales/usuario/ (E17); manuales/manual-tecnico.md (E18) | **Lista en contenido** (E16 v0.5, prueba independiente `RNF-06` + Railway Free, E17 Quarto con **59 capturas**, E18 v0.2 y README §8) | Exportar E17 y E18 a **PDF** y fijar tag `v1.0` | Ricardo; Jordy |

## 3. Otros entregables que se adjuntan

| Entregable | Archivo | Estado | Qué falta |
| --- | --- | --- | --- |
| Informe técnico (entregable 3) | informe/informe-tecnico.md y informe/word/informe-tecnico.docx | Borrador (v0.3) | Consolidar al cierre (14 normas, E06, E15, E19, SC-01/03, conclusiones) y exportar a **PDF en APA 7** |
| Declaración de uso de IA | informe/declaracion-ia.md | Al día (ordenada cronológicamente) | Cerrar marcas `[PENDIENTE]` de revisión humana de cada autor |
| Fichas de las normas | fuentes/ y `contenido/normas/` | **14 de 14 integradas y cotejadas contra el catálogo ISO** | [Registro T-J08](../fuentes/verificacion/2026-12-09-repeticion-t-j08.md) |
| Decisiones de arquitectura | adr/ | **ADR 0002 y ADR 0003 aceptados**; ADR 0001 implementado en código | Confirmar estado de ADR 0001 por LT/equipo |
| Reporte de evaluación de la organización de ejemplo (E19) | entrega/reporte-softandes-29110-5-1-2.pdf | **Lista** (SoftAndes S.A.S. evaluada sobre `29110-5-1-2`, 72 ítems: `59 C`, `8 P`, `3 NC`, `2 NA` → `90,0 %`, `Casi conforme`) | — |
| Presentación (D04) | presentacion/presentacion.html, guion-demo.md | 6 diapositivas y guion de 10 min actualizados con 14 fichas, E19 (`90,0 %`) y el instalador candidato; recorrido PDCA en `estado-pdca.html` | Confirmar la modalidad de entrega y ensayar |

## 4. Faltantes prioritarios para el cierre (D9–D10)

1. **Andrés (QA / M4–M5):** consolidar `CP-M5-13`, RNF-04 y RNF-05 en el **Informe de pruebas (E15)** y completar `equipo/andres/bitacora.md`.
2. **Portabilidad y demostración.** E16 v0.5 y CP-RNF-06 están documentados en [la rama de cierre de Jordy](https://github.com/Vissjv12/ISO-GUIA29110-Grupo_5/tree/docs/cierre-final-d9). La [demo en Railway](https://aware-renewal-production-d8eb75fa.up.railway.app/) responde. La aceptación final se registra en E20.
3. **Consolidación y exportación final a PDF:** Informe técnico **D01** (APA 7), renderizado PDF de **E17** (`quarto render --to pdf`) y **E18**, carpeta `docs/` en PDF, acta de aceptación firmada (**E20**), 2.º respaldo (**E13**) y fusión `develop` → `main` (`v1.0`).

## 5. Cómo se arma la entrega

1. Fusionar en `develop` los últimos PR y actualizar este índice.
2. Exportar cada documento de `docs/` a PDF, en el orden de las tablas anteriores.
3. Revisar que ningún PDF ni el paquete entregable contengan texto copiado de las normas ISO ni documentos con licencia: solo paráfrasis propia y enlaces oficiales.
