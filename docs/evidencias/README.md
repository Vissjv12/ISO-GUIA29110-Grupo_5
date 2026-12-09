# Carpeta de evidencias del Perfil Básico — índice

Para la demostración, abre la [vista navegable de evidencias por fase PDCA](estado-pdca.html)
desde una copia local de `docs/`. Permite filtrar por fase, buscar evidencias y abrir sus fuentes.

Entregable 4 de la Tabla 9 («enunciado, plan, actas, solicitudes de cambio, informe de pruebas y acta de
aceptación»). Se entrega `docs/` exportada a PDF. Este índice relaciona cada ítem de la Tabla 7 con su archivo
y registra qué tan lista está cada evidencia.

**Actualizado:** 2026-12-08 por Jordy (GP), con la rama `develop` (commit `c1f88ca`, PR #35 a #57 integrados: M1 a M7,
**14 de 14 fichas**, 174 pruebas automatizadas, E06 validada con observaciones, SC-01 cerrada, instalador Docker, E16 v0.2, E17 Quarto y E18 v0.2).
Las rutas son relativas a `docs/`.

**Estados:** *Lista* = completa y aprobada o aceptada · *Borrador* = con contenido, falta revisión o
aprobación · *Plantilla* = solo el formato, sin contenido · *Falta* = el archivo no existe.

## 1. Gestión del Proyecto (GP)

| Ítem de la Tabla 7 | Evidencia | Archivo | Estado | Qué falta | Responsable |
| --- | --- | --- | --- | --- | --- |
| Se revisó el Enunciado del trabajo y las instrucciones de entrega | Enunciado [revisado] | gestion/01-enunciado-trabajo.md | **Lista** (v1.0, revisado por GP y aprobado por CL en PR #2) | — | Jordy; Ricardo (CL) |
| Plan con tareas, estimaciones, calendario, recursos, riesgos y control de versiones | Plan del proyecto | gestion/02-plan-proyecto.md | Borrador (v0.3 + §9 de Ricardo) | Horas reales de Andrés y firmas de cierre (E02 v1.0) | Jordy; equipo |
| Reportes de avance y actas | Reportes; actas | gestion/reportes-avance/RA-01.md, RA-02.md; gestion/actas/E00-acta-arranque.md | Avanzado (RA-01 y RA-02 emitidos; E00 v0.3) | Breve RA-03 al cierre y firmas de E00 | Jordy |
| Respaldo periódico del repositorio | Registro de respaldos | gestion/respaldos.md | Borrador (v0.2: 1.er bundle verificado el 06-dic) | Copia externa (Drive/USB) y 2.º respaldo al cierre (`v1.0`) | Jordy; Ricardo |
| Avance real vs. plan y acciones correctivas | Acciones correctivas (E11) | gestion/acciones-correctivas.md | Avanzado (v0.4: **AC-02, AC-03 y AC-05 cerradas**; AC-01 y AC-04 abiertas) | Cerrar AC-01 (horas) y AC-04 (E15) en RA-03 | Jordy |
| Solicitudes de cambio evaluadas con estado | SC y registro de cambios | gestion/cambios/SC-01.md, SC-02.md, SC-03.md, SC-03-decision-cl.md, registro-cambios.md | **Lista en ciclo base** (**SC-01 cerrada** tras implementación y verificación independiente; **SC-02 cerrada por rechazo**; **SC-03 en implementación**) | Verificar e integrar el PR de código de `SC-03` y cerrarla | Ricardo (CL); Julio; Jordy |
| El cliente firma el acta de aceptación | Acta de aceptación (E20) | gestion/acta-aceptacion.md | Borrador actualizado al D7 (v0.3, preparado para sesión de cierre) | Decisión y firma del CL tras cerrar E15, E19 y RNF-06 | Jordy; Ricardo (CL) |

## 2. Implementación de Software (IS)

| Ítem de la Tabla 7 | Evidencia | Archivo | Estado | Qué falta | Responsable |
| --- | --- | --- | --- | --- | --- |
| Revisión del plan al iniciar la implementación | Acta de reunión | gestion/actas/2026-12-01-01-revision-plan-is.md | Borrador (v0.1, reconstruida) | Conformidad de los cuatro asistentes | Jordy; equipo |
| Especificación verificada y validada | Especificación; verificación; validación | requisitos/especificacion.md; requisitos/verificacion-e05.md; requisitos/validacion.md | **Lista en línea base v0.5** (verificada por QA en PR #43/#51 y **validada con observaciones por el CL en PR #57**; firma AN en PR de consolidación) | Seguimiento post-E06 en v0.6 (`RF-08`, `RF-09`, `B1`, `SC-03`) | Julio; Andrés; Ricardo (CL) |
| Arquitectura y diseño detallado trazables | Diseño; contrato; matriz | diseno/arquitectura.md, diseno/modelo-er.md, api/openapi.yaml, pruebas/trazabilidad.md | Avanzado (v0.2 + figuras SVG/PNG + 23 requisitos únicos en E08 tras PR #55) | Actualizar filas finales de E08 (`SC-03`, `B1`, `CP-EVAL-14`) | Ricardo; Andrés; Julio |
| Componentes con pruebas unitarias | Código; resultados | `backend/`, `frontend/`; pruebas/resultados/ | **Lista** (**174 pruebas automatizadas** en verde: 134 backend + 40 frontend, más pruebas de instalador en PR #52) | Caso de `B1` (`CP-M5-13`) y comprobación de `CP-EVAL-14` | Cada dueño |
| Pruebas de integración documentadas | Plan, casos, informe de pruebas | pruebas/plan-pruebas.md, pruebas/casos.md, pruebas/informe-pruebas.md | En curso (E09a y E09b al día); **E15 sigue en Plantilla** | Redactar **E15** consolidando pruebas, RNF y cambios | Andrés |
| Configuración entregada con guías | Configuración; manuales | entrega/configuracion-software.md, despliegue.md, hosting-gratuito.md; manuales/usuario/ (E17); manuales/manual-tecnico.md (E18) | Avanzado (E16 v0.3, E17 Quarto completo con SC-01, E18 v0.2 y README §8) | Prueba RNF-06 en otro equipo (y/o URL en Railway Free), ejemplo E19 en E17, tag `v1.0` y exportar E17/E18 a **PDF** | Ricardo; Jordy |

## 3. Otros entregables que se adjuntan

| Entregable | Archivo | Estado | Qué falta |
| --- | --- | --- | --- |
| Informe técnico (entregable 3) | informe/informe-tecnico.md y informe/word/informe-tecnico.docx | Borrador (v0.3) | Consolidar al cierre (14 normas, E06, E15, E19, SC-01/03, conclusiones) y exportar a **PDF en APA 7** |
| Declaración de uso de IA | informe/declaracion-ia.md | Al día (ordenada cronológicamente) | Cerrar marcas `[PENDIENTE]` de revisión humana de cada autor |
| Fichas de las normas | fuentes/ y `contenido/normas/` | **Lista (14 de 14 integradas y validadas en `develop`)** | Apertura manual rápida de enlaces antes de la demo (`T-J08`) |
| Decisiones de arquitectura | adr/ | ADR 0001 a 0003 (ADR 0002 aprobado por CL) | Pasar ADR 0001 y ADR 0003 de «propuesto» a «aceptado» |
| Reporte de evaluación de la organización de ejemplo (E19) | `entrega/` | Listo para generar (`29110-5-1-2` ya integrada) | Evaluar SoftAndes S.A.S. sobre `29110-5-1-2` y exportar el PDF definitivo con M6 |
| Presentación (D04) | presentacion/presentacion.html, guion-demo.md | Borrador funcional (6 diapositivas + guion 10 min + `estado-pdca.html`) | Actualizar datos finales (14 normas, E19, URL/instalador) y ensayar |

## 4. Faltantes prioritarios para el cierre (D8–D10)

1. **Integrar PR pendientes de seguimiento:** firma AN en `E06` (`docs/julio-e06-consolidada`), código de `SC-03` (`feature/julio-sc03`, tras verificación independiente) y aviso `B1` de Andrés (`CP-M5-13`).
2. **Reporte definitivo de SoftAndes S.A.S. (E19):** evaluar `29110-5-1-2` con datos realistas y exportar el PDF desde M6.
3. **Informe de pruebas (E15)** y **prueba independiente de portabilidad (RNF-06)** *(más despliegue opcional en Railway Free para la demostración)*.
4. **Cierre documental y exportación a PDF:** Informe técnico D01 (APA 7), E17 y E18 en PDF, bitácoras completas, acta de aceptación firmada (E20), 2.º respaldo (E13), carpeta `docs/` en PDF y fusión `develop` → `main` (`v1.0`).

## 5. Cómo se arma la entrega

1. Fusionar en `develop` los últimos PR y actualizar este índice.
2. Exportar cada documento de `docs/` a PDF, en el orden de las tablas anteriores.
3. Revisar que ningún PDF ni el paquete entregable contengan texto copiado de las normas ISO ni documentos con licencia: solo paráfrasis propia y enlaces oficiales.
