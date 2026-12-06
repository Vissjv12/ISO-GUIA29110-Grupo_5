# E20 · Acta de aceptación

> **Actividad académica simulada.** El rol de cliente (CL) lo representa un integrante del equipo (Ricardo), según lo indicado por el docente.

| Campo | Valor |
| --- | --- |
| ID | E20 |
| Versión | 0.2 |
| Elabora | Jordy (GP) |
| Revisa | Andrés (informe de pruebas) |
| Aprueba | Ricardo (CL) |
| Estado | Borrador: preparado para la sesión de cierre; **sin decisión ni firma del CL** |
| Fecha | [PENDIENTE: fecha de la sesión de cierre] |
| Base en la guía | Tabla 7 (GP, CL: el cliente firma el acta de aceptación al cierre); Tabla 9; E01 §7 |

**Historial de versiones**

| Versión | Fecha | Autor | Cambio |
| --- | --- | --- | --- |
| 0.1 | AAAA-MM-DD | | Creación |
| 0.2 | 2026-12-06 | Jordy (GP) | Criterios de E01 §7 con su evidencia y el estado previo al cierre, para que el CL los recorra |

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
| Sistema desplegado y usuario de prueba para el docente | [PENDIENTE: URL] | [ ] |
| Informe técnico (PDF, APA 7) | `docs/informe/` | [ ] |
| Carpeta de evidencias del Perfil Básico | `docs/evidencias/README.md` (índice) | [ ] |
| Manual de usuario y manual técnico | `docs/manuales/` | [ ] |
| Reporte de evaluación de la organización de ejemplo (E19) | [PENDIENTE: PDF generado con M6] | [ ] |
| Configuración de software (E16) | `docs/entrega/configuracion-software.md` | [ ] |

## 3. Criterios verificados

Criterios generales de aceptación de E01 §7. Informe de pruebas de referencia: `docs/pruebas/informe-pruebas.md`
(versión [PENDIENTE]).

| # | Criterio (E01 §7) | Evidencia | Estado previo al 2026-12-06 | Resultado (CL) | Observación (CL) |
| --- | --- | --- | --- | --- | --- |
| A-01 | M1–M5 integrados: biblioteca y fichas, fuente oficial, registrar organización, responder C/P/NC/NA con evidencias y consultar porcentajes, estados y brechas | Demostración; CP-EVAL, CP-M5 | M1–M5 integrados; flujo completo comprobado por la API con los tres roles (2026-12-06) | | |
| A-02 | Las 14 partes de la Tabla 6 con ficha completa, fuentes y enlace con tipo de acceso verificado; al menos 5 ítems por parte; 29110-5-1-2 cubre todas las tareas GP e IS | `contenido/normas/`; validación del esquema en CI | 8 de 14 fichas | | |
| A-03 | El cálculo respeta la fórmula de §4.5 y asigna los cinco estados de la Tabla 4 sin acción manual; los casos límite siguen el ADR 0002 | CP-CALC-01 a 21; CP-BASE-16 y 17 | Aprobados en Pytest y visibles en el tablero (capturas de CP-M5-11) | | |
| A-04 | Indicadores y gráficos de avance por norma y organización | CP-M5-06, CP-M5-11 | Tablero con gráficos por norma y organización (PR #39) | | |
| A-05 | Las evaluaciones se conservan tras cerrar y abrir; ficha y lista cargan en menos de 2 s; marcar un ítem desde la ficha requiere como máximo dos clics | CP-EVAL-12, CP-RNF-04, CP-M4-01 | Persistencia aprobada en Pytest (CP-EVAL-12); tiempos y clics sin medir | | |
| A-06 | Acceso con contraseña almacenada como hash; permisos de administrador, evaluador y consultor comprobados en el backend | CP-BASE-08 a 11; CP-SEG-02 a 05 | Aprobados en Pytest (CP-SEG en el PR #38) | | |
| A-07 | M6 genera el reporte | CP-M6-01 a 07 | Servicio, ruta y botón aprobados; botón en el tablero en el PR de M6 | | |
| A-08 | M7 administra contenido y usuarios por rol | CP-BASE-11 a 15; CP-SEG-02 a 05 | Familias, importación y usuarios aprobados; falta editar y eliminar familias y contenido | | |
| A-09 | Alta de otra familia (por ejemplo, ISO/IEC 25010) y su consulta sin modificar código, con datos de prueba identificados | CP-BASE-12, CP-BASE-19; CP-FAM-01 | Aprobado en Pytest; comprobado en la interfaz por Julio (revisión del PR #38) | | |
| A-10 | Instalación en otro equipo siguiendo el manual técnico, con usuario de prueba (RNF-06) | Manual técnico; caso de instalación | Sin ejecutar; manual en plantilla | | |
| A-11 | RNF-05: código en GitHub, README con instalación y uso, comentarios en los módulos principales | READMEs de `backend/` y `frontend/`; CI | READMEs y CI presentes | | |
| A-12 | RNF-07: contraste legible, texto alternativo y navegación con teclado | CP-M1-03 | Parcial en M1–M3 | | |
| A-13 | Se entregan los productos de E01 §4 y las evidencias de revisión, pruebas y participación individual | `docs/evidencias/README.md`; bitácoras en `equipo/` | Ver los faltantes del índice de evidencias | | |

## 4. Observaciones pendientes

[PENDIENTE: el CL anota aquí las observaciones de la sesión, con responsable y fecha de cierre.]

| # | Observación | Responsable | Fecha límite | Estado |
| --- | --- | --- | --- | --- |
| | | | | |

## 5. Decisión del cliente

[PENDIENTE: Aceptado / Aceptado con observaciones / No aceptado.]

## 6. Firmas

| Rol | Nombre | Firma / aprobación (PR o comentario) | Fecha |
| --- | --- | --- | --- |
| CL (simulado) | Ricardo | | |
| GP | Jordy | | |
