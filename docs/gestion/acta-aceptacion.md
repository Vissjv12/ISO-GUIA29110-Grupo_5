# E20 · Acta de aceptación

> **Actividad académica simulada.** El rol de cliente (CL) lo representa un integrante del equipo (Ricardo), según lo indicado por el docente.

| Campo | Valor |
| --- | --- |
| ID | E20 |
| Versión | 1.0 |
| Elabora | Jordy (GP) |
| Revisa | Andrés (informe de pruebas E15 v1.0) |
| Aprueba | Ricardo (CL) |
| Estado | **Aceptado con observaciones menores** |
| Fecha | 2026-12-09 |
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
| 1.0 | 2026-12-09 | Ricardo (CL simulado) y Jordy (GP) | Cierre de aceptación tras integración de E15 v1.0 (PR #70), E2E manual (PR #69), PR #71, aprobación de opción B para RNF-06, exportación de PDFs finales y firmas de cierre |

---

## 1. Cómo se usa

En la sesión de cierre, Ricardo (CL) recorre cada criterio de la sección 3 sobre el sistema y las evidencias
indicadas y anota el resultado. La columna «Estado previo» la llena el GP antes de la sesión para mostrar qué se
puede comprobar; no es el resultado de la aceptación. La decisión y las firmas (secciones 5 y 6) son solo del CL
y del GP en esa sesión.

## 2. Entregables recibidos

| Entregable (Tabla 9) | Ubicación | Recibido |
| --- | --- | --- |
| Repositorio (versión `v1.0`, `main` y `develop` sincronizados) | https://github.com/Vissjv12/ISO-GUIA29110-Grupo_5 | [x] |
| Sistema y usuario de prueba para el docente (URL o instalador) | Instalador Docker verificado en otro equipo (`RNF-06`) + instancia web en Railway Free (`https://aware-renewal-production-d8eb75fa.up.railway.app`, credenciales docentes por canal privado) | [x] |
| Informe técnico (PDF, APA 7) | `docs/informe/informe-tecnico.pdf` (`informe-tecnico.md` e `informe-tecnico.docx`) | [x] |
| Carpeta de evidencias del Perfil Básico | `docs/evidencias/pdf/` (27 PDFs) e índice `docs/evidencias/README.md` | [x] |
| Manual de usuario y manual técnico | E17 PDF (`docs/manuales/05a-Manual-Usuario-E17.pdf`, 109 págs.) y E18 PDF (`docs/manuales/manual-tecnico.pdf`) | [x] |
| Reporte de evaluación de la organización de ejemplo (E19) | `docs/entrega/reporte-softandes-29110-5-1-2.pdf` (`90,0 %`, `Casi conforme`) | [x] |
| Configuración de software (E16) | `docs/entrega/configuracion-software.md` (`v1.0`) | [x] |

## 3. Criterios verificados

Criterios generales de aceptación de E01 §7. Informe de pruebas de referencia: `docs/pruebas/informe-pruebas.md`
(v1.0 integrada desde [PR #70](https://github.com/Vissjv12/ISO-GUIA29110-Grupo_5/pull/70), `179` pruebas en verde y `96 %` de cobertura en backend).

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
| A-10 | Instalación en otro equipo siguiendo el manual técnico, con usuario de prueba (RNF-06) | Manual técnico E18 v0.3; `2026-12-09-rnf06-jordy.md`; E15 §7.1 | **Verificado:** instalado por Jordy en Windows 11 con Docker Desktop (`acceso-local.txt`) y desplegado en Railway Free con volumen `/data` | Conforme (opción B aprobada) | Se aprueba la desviación documentada en E15 §7.1 (ejecución en segundo equipo por integrante ajeno al instalador/E18 + instancia operativa en Railway Free). |
| A-11 | RNF-05: código en GitHub, README con instalación y uso, comentarios en los módulos principales | `2026-12-09-rnf05-documentacion.md`; `scripts/README.md`; CI | **Verificado** en PR #63 y `docs/julio-rnf05-scripts` (16 módulos backend + comentarios frontend + READMEs y CI en verde) | Conforme | Documentación técnica, comentarios y `scripts/README.md` actualizados. |
| A-12 | RNF-07: contraste legible, texto alternativo y navegación con teclado | CP-M1-03; `2026-12-08-contraste-m1-m3.md`; `2026-12-08-sc03-rnf01.md` | Foco y contraste ≥ 4,60:1 en M1–M3 y ≥ 8,26:1 en acciones de Administración verificados (PR #56, #58) | Conforme en estados medidos | Contrastes verificados cumplen WCAG AA. |
| A-13 | Se entregan los productos de E01 §4 y las evidencias de revisión, pruebas y participación individual | `docs/evidencias/README.md`; bitácoras en `equipo/` | E15 v1.0, E17 PDF, E18 PDF, E19 PDF, D01 PDF, RA-03, E11 (5/5 cerradas), 2.º respaldo E13 y bitácoras de los 4 integrantes completas | Conforme | Paquete documental y de evidencias completo para entrega final. |

## 4. Observaciones de cierre

| ID | Observación y evidencia de cierre | Responsable | Plazo | Estado |
| --- | --- | --- | --- | --- |
| O-01 | Revisión e integración de E15 v1.0 (`PR #70`) y E2E manual (`PR #69`) | Andrés y Jordy | 2026-12-09 | **Cerrada** |
| O-02 | Decisión de RNF-06 (opción B en E15 §7.1: instalación en segundo equipo Windows + Railway Free) | Ricardo (CL) y Jordy | 2026-12-09 | **Cerrada (aprobada)** |
| O-03 | Integración de `scripts/README.md`, E05 v0.6 y verificación de enlaces (`T-J08`) | Julio y Jordy | 2026-12-09 | **Cerrada** |
| O-04 | Exportación de D01, E17, E18, E19 y carpeta de evidencias a PDF | Jordy y Ricardo | 2026-12-09 | **Cerrada** |
| O-05 | Registro consolidado de horas en bitácoras de los 4 integrantes (`137,0 h` totales) y cierre de E00/E02/E11 | Equipo / Jordy | 2026-12-09 | **Cerrada** |
| O-06 | Conservación de limitaciones menores documentadas en E15 (cobertura en Python 3.14 local, E2E manual por AC-04 y crédito limitado del plan gratuito Railway) | Equipo | Seguimiento | Registrada en E15/E16 |

## 5. Decisión del cliente

**Aceptado con observaciones menores.** El sistema **ISO-Guía 29110** cumple el alcance acordado en E01 v1.0 (módulos M1 a M7, 14 de 14 partes de la familia ISO/IEC 29110, cálculo conforme al ADR 0002, control de acceso por roles, reporte PDF E19 de SoftAndes S.A.S. con `90,0 %` `Casi conforme`, instalador Docker y demostración en Railway Free), con `179` pruebas automatizadas en verde, `96 %` de cobertura en backend y cero defectos abiertos de severidad alta o media según E15 v1.0. Se aprueba la opción B de E15 §7.1 para RNF-06 y se da por cerrada la entrega del proyecto.

## 6. Firmas

| Rol | Nombre | Firma / aprobación (PR o comentario) | Fecha |
| --- | --- | --- | --- |
| CL (simulado) | Ricardo Lainez | Aceptado con observaciones menores (E15 v1.0 y PR #71 integrados) | 2026-12-09 |
| GP | Jordy Viscaino | Cierre de entrega y consolidación de evidencias GP/IS verificados | 2026-12-09 |
