# E20 · Acta de aceptación

> **Actividad académica simulada.** El rol de cliente (CL) lo representa un integrante del equipo (Ricardo), según lo indicado por el docente.

| Campo | Valor |
| --- | --- |
| ID | E20 |
| Versión | 0.6 |
| Elabora | Jordy (GP) |
| Revisa | Andrés (informe de pruebas) |
| Aprueba | Ricardo (CL) |
| Estado | Revisada por LT; pendiente de decisión CL y conciliación RNF-06/E15 |
| Fecha | 2026-12-09 (revisión documental) |
| Base en la guía | Tabla 7 (GP, CL: el cliente firma el acta de aceptación al cierre); Tabla 9; E01 §7 |

**Historial de versiones**

| Versión | Fecha | Autor | Cambio |
| --- | --- | --- | --- |
| 0.1 | AAAA-MM-DD | | Creación |
| 0.2 | 2026-12-06 | Jordy (GP) | Criterios de E01 §7 con su evidencia y el estado previo al cierre, para que el CL los recorra |
| 0.3 | 2026-12-08 | Jordy (GP) | Actualiza la columna «Estado previo» al corte `c1f88ca` (14 de 14 fichas, M1–M7 completos, SC-01 cerrada, E17 Quarto y E18 v0.2) |
| 0.4 | 2026-12-09 | Jordy (GP) | Actualiza al corte `8cb3ea0`: incorpora ubicación del reporte definitivo E19 (`reporte-softandes-29110-5-1-2.pdf`), cierre de SC-03 (RNF-01 en 2 clics) y E06 v0.6 |
| 0.5 | 2026-12-09 | Jordy (GP) | Actualiza al corte `6df56d4` (PR #60–#65 integrados): añade B1, RF-08, mediciones RNF-04/05/06, T-J08, 2.º respaldo E13 y Railway Free operativo |
| 0.6 | 2026-12-09 | Ricardo (LT / CL simulado) | Revisión técnica, observaciones E15/RNF-06, enlace E18 PDF y estado previo a la decisión del cliente |

---

## 1. Cómo se usa

En la sesión de cierre, Ricardo (CL) recorre cada criterio de la sección 3 sobre el sistema y las evidencias
indicadas y anota el resultado. La columna «Estado previo» la llena el GP antes de la sesión para mostrar qué se
puede comprobar; no es el resultado de la aceptación. La decisión y las firmas (secciones 5 y 6) son solo del CL
y del GP en esa sesión.

## 2. Entregables recibidos

| Entregable (Tabla 9) | Ubicación | Recibido |
| --- | --- | --- |
| Repositorio (versión `v1.0`, commit [PENDIENTE]) | https://github.com/Vissjv12/ISO-GUIA29110-Grupo_5 | [ ] |
| Sistema y usuario de prueba para el docente (URL o instalador) | Instalador Docker verificado en otro equipo (`RNF-06`) + instancia web en Railway Free (credenciales docentes entregadas por canal privado) | [ ] |
| Informe técnico (PDF, APA 7) | `docs/informe/` | [ ] |
| Carpeta de evidencias del Perfil Básico | `docs/evidencias/README.md` (índice) | [ ] |
| Manual de usuario y manual técnico | E18 v0.3 exportado y revisado en `docs/manuales/manual-tecnico.pdf`; E17 PDF final pendiente | Parcial |
| Reporte de evaluación de la organización de ejemplo (E19) | `docs/entrega/reporte-softandes-29110-5-1-2.pdf` | [ ] |
| Configuración de software (E16) | `docs/entrega/configuracion-software.md` | [ ] |

## 3. Criterios verificados

Criterios generales de aceptación de E01 §7. Informe de pruebas de referencia: `docs/pruebas/informe-pruebas.md`
(v0.2 redactada en [PR #70](https://github.com/Vissjv12/ISO-GUIA29110-Grupo_5/pull/70), pendiente de revisión e integración).

| # | Criterio (E01 §7) | Evidencia | Estado previo al 2026-12-09 (`6df56d4`) | Resultado (CL) | Observación (CL) |
| --- | --- | --- | --- | --- | --- |
| A-01 | M1–M5 integrados: biblioteca y fichas, fuente oficial, registrar organización, responder C/P/NC/NA con evidencias y consultar porcentajes, estados y brechas | Demostración; CP-EVAL, CP-M5 | M1–M5 integrados; flujo completo comprobado con API real, los tres roles y filtro de brechas SC-01 (PR #54) | Conformidad técnica documentada | La repetición E2E de Andrés está en #69; incorporar su resultado al E15. |
| A-02 | Las 14 partes de la Tabla 6 con ficha completa, fuentes y enlace con tipo de acceso verificado; al menos 5 ítems por parte; 29110-5-1-2 cubre todas las tareas GP e IS | `contenido/normas/`; validación del esquema en CI | **14 de 14 fichas integradas y válidas** (`29110-5-1-2` con 72 ítems de GP.1–GP.4 e IS.1–IS.6; revisión cruzada completa) | Conforme con observación | 14 fichas y revisión cruzada disponibles; registrar el cotejo CP-CONT-01 y la apertura manual final de enlaces. |
| A-03 | El cálculo respeta la fórmula de §4.5 y asigna los cinco estados de la Tabla 4 sin acción manual; los casos límite siguen el ADR 0002 | CP-CALC-01 a 21; CP-BASE-16 y 17; CP-M5-13 (B1) y CP-M5-16 | Aprobados en Pytest (**137 pruebas backend**) y `node --test` (**42 pruebas frontend**); aviso B1 verificado independientemente (PR #62, #65) | Conforme según pruebas registradas | 137 backend y 42 frontend en el corte documentado; la CI final debe corresponder al commit de entrega. |
| A-04 | Indicadores y gráficos de avance por norma y organización | CP-M5-06, CP-M5-11 | Tablero con gráficos por norma, apartado e historial integrado | Conforme según evidencia | Tablero integrado; consolidar los resultados en E15. |
| A-05 | Las evaluaciones se conservan tras cerrar y abrir; ficha y lista cargan en menos de 2 s; marcar un ítem desde la ficha requiere como máximo dos clics | CP-EVAL-12, CP-RNF-04, CP-M4-01 | **Los tres criterios verificados:** persistencia en Docker/Railway (`RNF-02`), 2 clics desde la ficha (`SC-03`, PR #58) y cargas entre 40 ms y 237 ms < 2 s (`2026-12-09-rnf04-rendimiento.md`, PR #63) | Conforme con observaciones | RNF-04 se midió en el equipo personal de Andrés; el caso menciona laboratorio. Registrar esa limitación en E15. Persistencia remota declarada por Jordy, no repetida en esta revisión. |
| A-06 | Acceso con contraseña almacenada como hash; permisos de administrador, evaluador y consultor comprobados en el backend | CP-BASE-08 a 11; CP-SEG-02 a 05 | Aprobados en Pytest (`test_api_base.py`, `test_admin_usuarios.py`) | Conforme según pruebas registradas | Permisos y hashes cubiertos por pruebas API; no se publican claves. |
| A-07 | M6 genera el reporte | CP-M6-01 a 07; E19 | Servicio, ruta y botón integrados; **reporte definitivo E19 de SoftAndes S.A.S. sobre `29110-5-1-2` (`90,0 %`, `Casi conforme`, 72 ítems) generado en `docs/entrega/reporte-softandes-29110-5-1-2.pdf`** | Conforme | Reporte E19 disponible; mantenerlo junto a la versión entregada. |
| A-08 | M7 administra contenido y usuarios por rol | CP-BASE-11 a 15; CP-SEG-02 a 05; CP-ADM-01 a 05 | CRUD completo de familias, contenido (con protección 409) y usuarios integrado (PR #38, #45, #52) | Conforme según evidencia M7 | Incluye edición, eliminación protegida, importación y usuarios; no se declara una prueba nueva en nube. |
| A-09 | Alta de otra familia (por ejemplo, ISO/IEC 25010) y su consulta sin modificar código, con datos de prueba identificados | CP-BASE-12, CP-BASE-19; CP-FAM-01 | Aprobado en Pytest y verificado en interfaz con API real (PR #38, #44, #52) | Conforme con seguimiento documental | Prueba API disponible; recorrido de sistema documentado por Andrés en #69 pendiente de integrar. |
| A-10 | Instalación en otro equipo siguiendo el manual técnico, con usuario de prueba (RNF-06) | Manual técnico E18 v0.2; `2026-12-09-rnf06-jordy.md` | **Verificado independientemente:** instalado por Jordy en Windows 11 con Docker Desktop (`acceso-local.txt`) y desplegado en Railway Free con volumen `/data` | Pendiente de conciliación QA/GP | Existe registro de Jordy, pero E15 #70 mantiene RNF-06 sin ejecutar. E05 exige persona que no escribió código; el registro solo acredita independencia respecto del autor del instalador. Conciliar o repetir con ejecutor externo. |
| A-11 | RNF-05: código en GitHub, README con instalación y uso, comentarios en los módulos principales | `2026-12-09-rnf05-documentacion.md`; CI | **Verificado** en PR #63 (16 módulos backend + comentarios frontend + READMEs y CI en verde) | Conforme con observación | Comentarios agregados; completar scripts/README mediante #68 y decidir la observación del linter de T-A09. |
| A-12 | RNF-07: contraste legible, texto alternativo y navegación con teclado | CP-M1-03; `2026-12-08-contraste-m1-m3.md`; `2026-12-08-sc03-rnf01.md` | Foco y contraste ≥ 4,60:1 en M1–M3 y ≥ 8,26:1 en acciones de Administración verificados (PR #56, #58) | Conforme en estados medidos | No extrapolar las mediciones existentes a pantallas/estados sin medir. |
| A-13 | Se entregan los productos de E01 §4 y las evidencias de revisión, pruebas y participación individual | `docs/evidencias/README.md`; bitácoras en `equipo/` | E19, E17 Quarto (59 capturas), RA-03, 2.º respaldo E13 y D01 consolidados; restan E15 (Andrés) y exportación final a PDF | Pendiente de cierre documental | E15 v0.2 redactado en PR #70, pendiente de revisión e integración. Faltan PDF finales, firmas reales, datos de participación y fijación de paquete/commit. |

## 4. Observaciones de cierre

| ID | Observación y evidencia para resolverla | Responsable | Plazo | Estado |
| --- | --- | --- | --- | --- |
| O-01 | Revisar e integrar E15 v0.2 del PR #70; incorporar la evidencia RNF-06 que acepte QA y resolver sus pendientes 1 a 3 | Andrés; revisan Jordy y Julio | Antes de declarar cierre final | Redactado; pendiente revisión |
| O-06 | Ejecutar RNF-06 con una persona que no escribió código, o documentar con QA por qué la evidencia existente cumple exactamente E05; repetir CP-RNF-04 en ese equipo y registrar CP-E2E-01 independiente | Ricardo y Jordy coordinan; QA verifica | Antes de decisión final E20 | Bloqueante según E15 #70 |
| O-02 | Confirmar verificación de E05 v0.6, integrar #68/#69 y cotejo/enlaces finales | Andrés y Julio; integra Jordy | Antes de versión final | Pendiente |
| O-03 | Entregar D01, E17, E18 y evidencias en PDF; el ZIP de PDCA solo incluye índice e imágenes | Jordy y Ricardo | Antes de entrega | En preparación |
| O-04 | Identificar commit de la instancia pública, comprobar cuenta docente y fijar ZIP/checksum | Ricardo y Jordy | Antes de tag y entrega | Pendiente |
| O-05 | Completar horas reales y aprobaciones pendientes del equipo | Cada integrante | Antes de cierre documental | Pendiente; no se estiman horas |

## 5. Estado de la decisión del cliente

**Pendiente de aprobación expresa del CL.** Revisé el avance técnico y las evidencias disponibles;
no registro una aceptación global mientras E15 y el registro GP discrepen sobre RNF-06.

El PR #70 aporta E15 v0.2 y recomienda resolver sus pendientes 1 a 3: instalación independiente,
repetición independiente CP-E2E-01 y medición en el equipo de instalación/laboratorio. El registro GP
de RNF-06 está disponible, pero la independencia descrita debe concordar con el criterio de E05.
La hoja de ejecución está en [plantilla de cierre](../pruebas/resultados/plantilla-rnf06-cierre.md).

Una vez conciliado el dictamen, el CL podrá decidir aceptación con observaciones o sin ellas,
indicando el commit, paquete y pendientes reales. Las firmas permanecen vacías hasta esa decisión.

## 6. Firmas

| Rol | Nombre | Firma / aprobación (PR o comentario) | Fecha |
| --- | --- | --- | --- |
| CL (simulado) | Ricardo | | |
| GP | Jordy | | |
