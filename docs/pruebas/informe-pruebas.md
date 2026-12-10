# E15 · Informe de pruebas

| Campo | Valor |
| --- | --- |
| ID | E15 |
| Versión | 0.2 |
| Elabora | Andrés (QA) |
| Revisa | Jordy (GP) |
| Aprueba | — |
| Estado | Emitido para revisión del GP, con pendientes marcados en la sección 7 |
| Fecha | 2026-12-09 |
| Base en la guía | Tabla 7 (IS: informe de pruebas); Tabla 9 |

**Historial de versiones**

| Versión | Fecha | Autor | Cambio |
| --- | --- | --- | --- |
| 0.1 | AAAA-MM-DD | | Creación |
| 0.2 | 2026-12-09 | Andrés | Primera redacción completa, sobre `develop` en `9933009`. Consolida las pruebas automáticas, la cobertura, el recorrido E2E manual, las mediciones de RNF, las pruebas de los cambios SC-01, SC-03 y B1, y los defectos encontrados. Lo que no se ejecutó queda como pendiente |

---

## 1. Resumen

Este informe dice qué se probó en «ISO-Guía 29110», con qué resultado y **qué no se probó**. No afirma que el sistema
esté aceptado: eso lo decide el CL con E20.

| Dato | Valor |
| --- | --- |
| Versión probada | `develop` en el commit `9933009` (fusión del PR #66, 2026-12-09). La CI de ese commit terminó en verde (2 min 3 s). **No incluye** los PR abiertos #67, #68 y #69 (solo documentación) |
| Fechas | Del plan (2 de diciembre) a la ejecución del 2026-12-09 |
| Equipo de Andrés | Windows 11 Home 10.0.26300, AMD Ryzen 5 5600H (6 núcleos, 12 hilos), 27,9 GB de RAM; Python 3.14.6, Node v26.13.1; navegador integrado de la aplicación de Claude (Chromium 156) |
| CI | GitHub Actions: Pytest del backend (Python 3.12), validación de las 14 fichas contra el esquema v1.0, y pruebas y compilación del frontend |

**Quién ejecutó qué.** Quien escribe el código no debería ser el único que lo prueba. Se separa así:

| Prueba | Ejecutó | Independiente de su autor |
| --- | --- | --- |
| Suites automáticas, cobertura, RNF-04, RNF-05 y CP-E2E-01 a 03 | Andrés (QA; también autor de M4 y M5) | **No** para M4 y M5. Falta que otra persona repita CP-E2E-01 |
| SC-01 (filtro de brechas), CP-M5-17 | Julio, en la revisión del PR #54 | Sí |
| B1 (aviso «Cumple sin evidencia»), CP-M5-13; RF-08, CP-EVAL-09, 16 y 19 | Julio, PR #65 | Sí |
| SC-03, CP-EVAL-14 y reporte E19 | Jordy, verificación del GP | Sí |
| Instalador, persistencia y alta de otra familia | Ricardo | No: es su autor |

**Resultado en una línea.** Las 179 pruebas automáticas pasan (137 del backend y 42 del frontend), los tres casos E2E
manuales y los requisitos no funcionales ejecutados cumplen, y **no hay defectos abiertos de severidad alta o media**. Siguen
sin ejecutarse RNF-06 (instalación en otro equipo), la repetición independiente de CP-E2E-01 y la parte del cotejo de
CP-CONT-01 contra el texto de la norma (sección 7).

## 2. Resultados por nivel

| Nivel | Ejecutados | Aprobados | Fallidos | Evidencia |
| --- | --- | --- | --- | --- |
| Unitaria · backend (cálculo y estados, `test_cumplimiento.py`) | 22 | 22 | 0 | [Pytest con cobertura](resultados/2026-12-09-backend-pytest-cobertura.txt) |
| Unitaria · frontend (lógica pura: cliente, formato, descarga y mock de la biblioteca) | 42 | 42 | 0 | [node --test con cobertura](resultados/2026-12-09-frontend-node-test-cobertura.txt) |
| Integración · API con base de datos (`TestClient` y SQLite) | 115 | 115 | 0 | El mismo archivo de Pytest |
| Sistema (E2E), a mano en el navegador | 3 | 3 | 0 | [Recorrido E2E manual](resultados/2026-12-09-e2e-manual.md) (PR #69) |
| Seguridad (contraseñas y roles) | 6 de Pytest (ya contadas arriba: CP-BASE-08 a 11 y CP-EVAL-11) y CP-E2E-03 | Todas | 0 | Pytest y E2E manual; CP-E2E-03: 11 de 11 peticiones como se esperaba |
| No funcional (RNF-01 a RNF-07) | 7 requisitos | 5 cumplen, 1 parcial (RNF-07), 1 sin ejecutar (RNF-06) | 0 | Sección 5 |
| Persistencia (RNF-02) | CP-EVAL-12 (Pytest) y CP-INST-01 (Docker) | Ambos | 0 | [Instalador, Ricardo](resultados/2026-12-08-instalador-ricardo.md) |
| Contenido (CP-CONT-01) | Validador sobre las 14 fichas | 14 de 14, 0 errores de esquema | 0 | Ver la nota debajo |
| Aceptación (E20) | 0 | — | — | Pendiente: el CL firma al cierre |

**Cómo se cuenta.** Los «ejecutados» son las pruebas que Pytest y Node reportaron; no hubo ninguna omitida (137 pasaron en el
backend y 42 en el frontend). El backend se clasifica por archivo: `test_cumplimiento.py` es unitaria y el resto trabaja con la
API y la base de datos (`test_evaluaciones.py` 68, `test_api_base.py` 20, `test_reportes.py` 15, `test_admin_usuarios.py` 6,
`test_admin_contenido.py` 5 y `test_frontend_estatico.py` 1). `test_reportes.py` mezcla la generación del PDF con su ruta HTTP.

**Contenido (CP-CONT-01).** Tiene tres partes. (1) `ficha_md_a_json.py --validar` sobre las 14 fichas: salió con código 0 y sin
errores (2026-12-09); cada ficha tiene al menos 5 ítems (de 5 a 72), y la CI repite esta validación. (2) La lista de
29110-5-1-2 cubre los 13 ítems mínimos de la Tabla 7: [revisión cruzada de Jordy](../../equipo/jordy/revision-fichas-andres.md),
2026-12-08. (3) El cotejo de las 72 tareas con el **texto de la norma** sigue **pendiente**; el CL aclaró el 2026-12-08 que su
aprobación de la edición 2025 no lo sustituye.

## 3. Cobertura

**Backend** (`pytest --cov=app`, cobertura de sentencias, no de ramas): **96 %** del total (1160 sentencias, 47 sin cubrir) y
**95,5 % en `services/`** (377 sentencias, 17 sin cubrir), contra el criterio del plan de pruebas de al menos 80 % en `services/`.
Los módulos por debajo del 100 %:

| Módulo | Sentencias | Sin cubrir | Cobertura |
| --- | --- | --- | --- |
| `app/api/admin.py` | 139 | 20 | 86 % |
| `app/services/importacion.py` | 105 | 15 | 86 % |
| `app/db.py` | 24 | 4 | 83 % |
| `app/api/usuarios.py` | 69 | 3 | 96 % |
| `app/auth/seguridad.py` | 45 | 2 | 96 % |
| `app/services/evaluaciones.py` | 90 | 2 | 98 % |
| `app/api/evaluaciones.py` | 142 | 1 | 99 % |

**Frontend** (`node --test --experimental-test-coverage`): 99,46 % de líneas y 95,29 % de ramas, **pero la cifra engaña**: solo
cuenta los 4 archivos que las pruebas importan (el mock de la biblioteca, `cliente.mjs`, `formato.mjs` y `descarga.mjs`). Los otros
**14 archivos de código del frontend** (los 11 componentes `.jsx`, más `api.mjs`, `indice.mjs` y `usarCarga.mjs`) no tienen pruebas
automáticas directas y no entran en el porcentaje. Esas pantallas solo se comprobaron a mano (registros de la sección 6 y E2E).

**Requisitos.** La [matriz E08](trazabilidad.md) tiene los 23 requisitos (RF-01 a RF-16 y RNF-01 a RNF-07), cada uno con su caso
de prueba. El detalle por requisito está allí; en la sección 7 van los que siguen con algo pendiente.

## 4. Defectos

No se usaron issues de GitHub para los defectos (las 24 issues del repositorio son las tareas del plan): se registraron en las
revisiones de los PR, en [verificacion-e05.md](../requisitos/verificacion-e05.md) y aquí. La gravedad es un criterio de QA para este
informe: **Alta**, el sistema da un resultado incorrecto o falla en un flujo principal; **Media**, comportamiento incorrecto
acotado y con salida clara; **Baja**, texto, documentación o aspecto. Los D-01 a D-04 vienen del informe técnico.

| ID | Defecto | Gravedad | Caso | Estado |
| --- | --- | --- | --- | --- |
| D-01 | El reporte PDF fallaba con un porcentaje nulo (todo «No aplica») | Media | CP-M6-04 | Corregido el 2026-12-01 |
| D-02 | El reporte mostraba «No aplica» en lugar de «—» en la celda del porcentaje, contra la decisión del CL | Baja | CP-M6-04 | Corregido el 2026-12-06 |
| D-03 | Los casos CP-CALC aparecían duplicados en la matriz tras integrar ramas | Baja | — | Corregido el 2026-12-06 |
| D-04 | Al integrar los PR #39 y #38, `main.jsx` reemplazaba la barra de navegación y desaparecía Administración | Alta | Revisión de integración del GP | Corregido antes de fusionar (`955fa45`) |
| D-05 | El filtro de brechas conservaba su selección interna cuando su opción desaparecía tras «Actualizar»; al volver la brecha, el filtro se reactivaba solo. Lo encontró Julio en su ejecución independiente | Media | CP-M5-17 | Corregido en el PR #54 (`40cfb03`) y verificado en pantalla |
| D-06 | El aviso «Cumple sin evidencia» decía «los cuenta como cumplidos» cuando había un solo ítem | Baja | CP-M5-13 | Corregido antes de fusionar el PR #62 |
| D-07 | E05 v0.4 decía que toda evidencia sin descripción se rechaza; eso solo vale para el enlace, y un archivo sin descripción se guarda con su nombre. El código y las pruebas ya eran correctos | Baja (documental) | CP-EVAL-19 | Criterio corregido en el PR #64 (hallazgo H-13). Falta que E05 v0.6 lo incorpore y que QA lo verifique |
| D-08 | `scripts/README.md` lista `verificar_enlaces.py`, un script que no existe en el repositorio | Baja | CP-RNF-05 | En revisión: PR #68 de Julio |
| D-09 | Tres archivos del frontend (`Admin.jsx`, `Biblioteca.jsx` y `Evidencias.jsx`) no tenían ningún comentario inicial | Baja | CP-RNF-05 | Corregido en el PR #63 |
| D-10 | Mi dictamen de E05 decía que ningún caso medía el contraste de RNF-07, pero CP-M1-03 existía; faltaba ejecutarlo | Baja (documental) | CP-M1-03 | **Abierto**: falta corregirlo en `verificacion-e05.md` |
| D-11 | E05 v0.5 quitó la frase «el porcentaje de una norma se calcula sobre todos sus ítems, no como promedio de apartados» | Baja (documental) | CP-M5-02 | Repuesta en la propuesta E05 v0.6 (PR #56) |
| D-12 | La matriz tenía filas repetidas de RF-09 y RF-15 tras fusionar los PR #50, #51 y #52 | Baja | — | Corregido en el PR #55 |

Hoy **no hay defectos abiertos de gravedad alta o media**. Los abiertos son D-07 (a la espera de E05 v0.6), D-08 y D-10.

## 5. Mediciones de RNF

| RNF | Medición | Cumple |
| --- | --- | --- |
| RNF-01 | Dos clics entre la ficha abierta y la respuesta guardada (CP-M4-01), comprobado en Chrome con la API real y verificado por el GP: [SC-03](resultados/2026-12-08-sc03-rnf01.md) | Sí |
| RNF-02 | Una respuesta, su evidencia y el JWT siguen tras detener y volver a iniciar el servicio en Docker (CP-INST-01, Ricardo) y CP-EVAL-12 en Pytest | Sí. La validación final sigue pendiente en la matriz |
| RNF-03 | Contraseñas con bcrypt, JWT y permisos por rol en Pytest (CP-BASE-08 a 11, CP-EVAL-11). Como consultor, la interfaz no ofrece editar y la API responde 403 a 7 escrituras y a la administración, y 401 sin token (CP-E2E-03) | Sí |
| RNF-04 | Con la evaluación completa de 29110-5-1-2 (72 ítems): ficha 40 ms, lista 124 ms y tablero 164,5 ms de mediana; máximos de 63, 171 y 237 ms frente a 2 s. [Detalle](resultados/2026-12-09-rnf04-rendimiento.md) | Sí, medido en el equipo de Andrés y no en el de laboratorio que pide el caso |
| RNF-05 | README de backend y frontend con instalación y uso; 16 módulos del backend con docstring; 15 archivos del frontend con comentario inicial tras el PR #63; CI de `develop` en verde. [Detalle](resultados/2026-12-09-rnf05-documentacion.md) | Sí, con la observación D-08. La CI no tiene el linter que preveía T-A09 |
| RNF-06 | Instalar en otro equipo siguiendo solo el manual técnico | **Sin ejecutar** (sección 7) |
| RNF-07 | Contraste de M1 a M3 con un mínimo de 4,6075:1 en 470 muestras ([medición de Julio](resultados/2026-12-08-contraste-m1-m3.md)); Administración con 8,26:1 y 8,50:1 en sus botones; teclado y foco visible a 390 px ([SC-03](resultados/2026-12-08-sc03-rnf01.md)) | **Parcial**: faltan Evaluaciones y Tablero (M4 y M5), y las mediciones de M1 a M3 se hicieron en modo demostración |

## 6. Pruebas de cambios (SC)

| Cambio | Qué se probó | Resultado | Cierre |
| --- | --- | --- | --- |
| **SC-01** · filtro de brechas por proceso y responsable | CP-M5-17: 7 pruebas de `node --test`, comprobación a mano con la API real y ejecución independiente de Julio. Rompiendo el filtro a propósito fallan las pruebas ([registro](resultados/2026-12-08-sc01-filtro-brechas.md)) | Aprobado. Julio halló D-05, que se corrigió y repitió | Cerrada en E12 ([SC-01](../gestion/cambios/SC-01.md)). La parte B (hoja de cálculo) quedó diferida |
| **SC-02** · acceso con Google | No se implementó | No aplica | Rechazada por el CL el 2026-12-07 ([SC-02](../gestion/cambios/SC-02.md)) |
| **SC-03** · acceso «Evaluar esta norma» y coherencia visual | CP-M4-01 (dos clics), roles, casos ambiguos, reintento, contraste y 40 de 40 pruebas del frontend, por el GP ([verificación](resultados/2026-12-09-verificacion-gp-sc03-e19.md)) | Aprobado | Cerrada en E12 |
| **B1** · aviso «Cumple sin evidencia» (decisión del CL del 2026-12-08) | CP-M5-13: 2 pruebas del frontend y 1 de Pytest; en pantalla con 3, 2, 1 y 0 ítems sin evidencia y el mismo porcentaje ([registro](resultados/2026-12-09-cp-m5-13-aviso-sin-evidencia.md)); repetido por Julio ([verificación](resultados/2026-12-09-verificacion-julio-b1-rf08.md)) | Aprobado. D-06 se corrigió antes de fusionar | Integrado en el PR #62 |
| **RF-08** · descripción de la evidencia (observación del CL en E06) | CP-EVAL-19: 2 pruebas de Pytest que fallan al romper cada regla; ejecutadas también por Julio | Aprobado | H-13 abierto hasta E05 v0.6 (D-07) |

Además, el reporte de la organización de ejemplo (**E19**) se generó desde el propio sistema con la evaluación completa de SoftAndes
S.A.S. sobre 29110-5-1-2: 72 ítems, 59 C, 8 P, 3 NC y 2 NA, que dan **90,0 % «Casi conforme»** con 11 brechas, y se verificó para
los roles evaluador y consultor ([reporte](../entrega/reporte-softandes-29110-5-1-2.pdf) y [verificación del GP](resultados/2026-12-09-verificacion-gp-sc03-e19.md)).

## 7. Conclusiones

**Lo que se puede afirmar.** Con la evidencia de este informe: el cálculo de cumplimiento y estados sigue el ADR 0002 (22 pruebas
unitarias y los casos E2E, con el truncado a un decimal comprobado en pantalla); la API y la base de datos pasan 115 pruebas
de integración; las 14 fichas cumplen el esquema v1.0; las solicitudes de cambio SC-01 y SC-03 y la decisión B1 están
implementadas y verificadas por una persona distinta a su autor; y los requisitos no funcionales ejecutados cumplen.

**Lo que no se puede afirmar todavía.** Que el sistema se instale en otro equipo siguiendo solo el manual (RNF-06), que
M4 y M5 estén verificados de forma independiente, que las pantallas del frontend estén cubiertas por pruebas automáticas, ni que
la lista de 29110-5-1-2 coincida tarea por tarea con el texto de la norma.

**Pendientes antes de la firma de E20**

| # | Pendiente | Responsable | Estado |
| --- | --- | --- | --- |
| 1 | RNF-06: instalar y ejecutar en otro equipo siguiendo solo el manual técnico, con una persona que no escribió el instalador | Ricardo y Jordy | Sin ejecutar |
| 2 | Repetir CP-E2E-01 por una persona distinta a Andrés (PR #69) | Julio o Jordy | Sin ejecutar |
| 3 | Repetir CP-RNF-04 en el equipo de laboratorio o en el de RNF-06 | Quien haga el punto 1 | Sin ejecutar |
| 4 | Cotejo de las 72 tareas de 29110-5-1-2 con el texto de la norma (CP-CONT-01, parte manual) | Andrés (tiene la edición 2025) | Sin ejecutar |
| 5 | RNF-07: medir contraste y foco de Evaluaciones y Tablero, con datos reales y no con el modo demostración | Andrés (consolida; E06) | Sin ejecutar |
| 6 | E05 v0.6: incorporar el criterio de RF-08 y que QA verifique la versión consolidada (D-07) | Julio y Andrés | Abierto |
| 7 | Subir un archivo como evidencia desde la pantalla (RF-08): solo se probó por la API | Andrés | Sin ejecutar |
| 8 | Actualizar las filas RF-01 a RF-04 de la matriz, que siguen con comprobaciones en modo demostración con dos normas, con las 14 normas reales | Julio | Abierto |
| 9 | Corregir mi observación sobre RNF-07 en `verificacion-e05.md` (D-10) | Andrés | Abierto |

**Limitaciones del informe.** (a) La cobertura del backend es de sentencias y se midió en el equipo de Andrés con Python 3.14.6; la CI
usa 3.12. (b) El frontend no tiene pruebas de componentes: las pantallas se comprobaron a mano. (c) La CI no tiene el linter que preveía
la tarea T-A09. (d) Las pruebas E2E se hicieron a mano en un solo navegador y un solo tamaño, porque AC-04 retiró Playwright. (e) Los defectos
no se llevaron como issues, y por eso su registro depende de las revisiones de los PR y de este informe.

**Recomendación de QA.** No hay defectos abiertos de gravedad alta o media. Para que el CL revise E20 con este informe como base, conviene
cerrar al menos los pendientes 1 a 3, que son los que el CL pidió expresamente y los únicos que dependen de otro equipo.
