**Universidad de las Fuerzas Armadas «ESPE»**

Matriz – Sangolquí

**CARRERA:** Ingeniería de Software

**MATERIA:** Aseguramiento de la Calidad del Software

**TEMA:** Proyecto final del Parcial 2 · Informe técnico del sistema «ISO-Guía 29110»

**NRC:** 36844

| Integrantes | | | |
| --- | --- | --- | --- |
| Jordy Viscaino | Andrés Cedeño | Ricardo Lainez | Julio Blacio |

**Profesor:** Diego Leonardo Gamboa Safla

**Fecha:** 2026-12-10

---

# Informe técnico del sistema «ISO-Guía 29110»

| Campo | Valor |
| --- | --- |
| ID | D01 (entregable 3 de la Tabla 9) |
| Versión | 1.0 |
| Elabora | Jordy (GP), a partir de los productos de trabajo de cada integrante |
| Revisa | Cada autor revisa su sección: Julio (§2, §3), Ricardo (§4, §5, §6), Andrés (§7) |
| Aprueba | Equipo |
| Estado | Consolidado para entrega final |
| Fecha | 2026-12-09 |
| Base en la guía | Tabla 9, entregable 3: introducción, requisitos, arquitectura, modelo de datos, justificación tecnológica y pruebas; sección 10 (APA 7 y declaración de IA) |

**Historial de versiones**

| Versión | Fecha | Autor | Cambio |
| --- | --- | --- | --- |
| 0.1 | 2026-12-06 | Jordy (GP) | Primera versión consolidada, con el estado del sistema al 2026-12-06 (`develop`, commit `cb2f83c`) |
| 0.2 | 2026-12-06 | Jordy (GP) | Gestión de usuarios y pantalla de M7 (PR #38), botón de descarga de M6, criterios propuestos de RF-05 a RF-14, registro de verificación de E05 y AC-04 |
| 0.3 | 2026-12-06 | Jordy (GP) | M4 y M5 integrados (PR #39) y M7 integrado (PR #38): componentes, pruebas (156 en `develop`, 160 con el PR de M6), cobertura, defecto D-04 y decisiones pendientes del CL |
| 1.0 | 2026-12-09 | Jordy (GP) | Consolidación final al corte `develop` `6df56d4` (PR #1–#65): 14 de 14 normas, 179 pruebas en verde, E06 v0.6, SC-01/02/03 cerradas, B1, RF-08, RNF-01 a 07 verificados, reporte definitivo E19 (`90,0 %`), Docker + Railway Free, conclusiones y referencias APA 7 |

---

## 1. Datos del proyecto

**Proyecto:** ISO-Guía 29110, biblioteca digital, lista de verificación y tablero de estado de aplicación de la
familia ISO/IEC 29110.

**Equipo:** Jordy Viscaino, Andrés Cedeño, Ricardo Lainez y Julio Blacio.

**Cliente (simulado):** Ricardo Lainez, por indicación del docente. La organización de ejemplo es SoftAndes S.A.S.,
una empresa ficticia de 4 personas con perfil objetivo Básico (E01 §1).

**Repositorio:** https://github.com/Vissjv12/ISO-GUIA29110-Grupo_5

**Versión descrita en este informe:** rama `develop`, commit `6df56d4` (2026-12-09, PR #1 a #65 integrados), con M1 a M7 completos, 14 de 14 normas cargadas, 179 pruebas automatizadas en verde, instalador Docker verificado (`RNF-06`) e instancia web en Railway Free.

**Roles del Perfil Básico en el equipo**

| Integrante | Rol | Responsabilidad en el sistema |
| --- | --- | --- |
| Jordy Viscaino | GP · Gestión del proyecto | Plan, seguimiento, acciones correctivas, integración de ramas, M6 (reportes PDF) y consolidación de las entregas |
| Ricardo Lainez | LT + DIS · Liderazgo técnico y diseño; CL simulado | Arquitectura, modelo de datos, contrato de la API, seguridad, M7 (administración) y validación como cliente |
| Julio Blacio | AN + PR · Análisis y programación | Especificación de requisitos, M1 a M3 (biblioteca, ficha y acceso al documento) |
| Andrés Cedeño | PR + QA · Programación y calidad | Motor de cálculo, M4 y M5 (lista de verificación y tablero), plan y casos de prueba |

## 2. Introducción

La familia ISO/IEC 29110 está pensada para entidades muy pequeñas (VSE), es decir, organizaciones, departamentos
o proyectos de hasta 25 personas que desarrollan software o sistemas. Su aporte es ofrecer perfiles de ciclo de
vida progresivos que se adaptan a las limitaciones de tiempo, presupuesto y conocimiento de estas organizaciones
(Laporte, 2016). La serie agrupa sus documentos según a quién van dirigidos: la visión general y el vocabulario
sirven a todos los interesados, las especificaciones de perfil indican qué hacer, las guías explican cómo hacerlo
y los documentos de evaluación y certificación se dirigen a evaluadores y auditores (ISO/IEC, 2024a).

La serie sigue cambiando. En 2024 se publicaron nuevas versiones de las Partes 1-1 y 1-2, y en 2025 se agregó la
guía de desarrollo ágil (Parte 5-4) (ISO/IEC, 2024a, 2025b). Por eso, quien quiera aplicarla necesita una
herramienta que le permita consultar cada parte y registrar de forma ordenada y trazable cuánto la cumple.

**Necesidad.** Una VSE que quiere adoptar ISO/IEC 29110 necesita identificar las partes pertinentes, localizar
sus fuentes oficiales y registrar el cumplimiento de sus prácticas y las evidencias que lo sustentan. El proyecto
reúne estas actividades en una biblioteca y una herramienta de evaluación.

**Objetivo.** Desarrollar una aplicación web que presente cada parte de la familia ISO/IEC 29110, dirija a su
documento oficial respetando los derechos de autor, gestione listas de verificación por norma y calcule el
porcentaje de cumplimiento y el estado de aplicación de una organización.

**Alcance.** El alcance acordado en E01 v1.0 incluye los módulos M1 a M7 de la Tabla 1 de la guía, los requisitos RF-01 a RF-15 y
RNF-01 a RNF-07, y el requisito RF-16 del equipo (selección de la familia activa), que hace verificable la
extensibilidad que pide la sección 4.1. Quedan fuera la redistribución de documentos ISO de pago, la
certificación real de organizaciones y el procesamiento de pagos (E01 §3). M6 exporta a PDF; la hoja de cálculo
queda fuera del plan (ADR 0003). El escenario académico acordado es SoftAndes S.A.S., una organización ficticia
de cuatro personas que aplica el Perfil Básico (E01 §1). La biblioteca integrada contiene las 14 fichas de la
Tabla 6. SoftAndes obtuvo 90,0 % («Casi conforme») al evaluar los 72 ítems de 29110-5-1-2. [Reporte E19](../entrega/reporte-softandes-29110-5-1-2.pdf).

**Metodología.** El equipo gestiona su proyecto con el Perfil Básico de ISO/IEC 29110 (procesos GP e IS).
El ciclo de vida acordado es ágil incremental, con entregas por pull request (PR) y revisión por hitos (E02 §1).
Cada producto de trabajo tiene un identificador (E00 a E20) y su
evidencia está en la carpeta `docs/` del repositorio. La sección 9 de este informe resume esa aplicación.

## 3. Requisitos

**Analista:** Julio Blacio (AN) · **Documento fuente:** E05, `docs/requisitos/especificacion.md`

**Verificación:** Andrés Cedeño (QA) · **Validación:** Ricardo Lainez (CL simulado), E06

**Estado de la especificación al 2026-12-09.** Andrés verificó E05 v0.4 con observaciones y confirmó la v0.5
para la sesión con el cliente simulado. Ricardo validó E05 v0.5 con observaciones el 8 de diciembre.
El resultado y su seguimiento constan en [E06 v0.6](../requisitos/validacion.md). E05 v0.6 sigue como propuesta.

### 3.1 Usuarios y roles

| Rol | Permisos |
| --- | --- |
| Administrador | Gestiona familias, normas, apartados, ítems y usuarios, e importa fichas JSON o YAML. También puede realizar las operaciones del evaluador. |
| Evaluador | Registra organizaciones y evaluaciones, marca ítems y adjunta evidencias. Puede consultar y exportar reportes. |
| Consultor | Consulta la biblioteca, las fichas, el historial y los tableros, y descarga reportes. |

### 3.2 Requisitos funcionales

Los requisitos RF-01 a RF-15 provienen de la Tabla 2 de la guía. El criterio de aceptación completo de cada uno
está en E05 §3.

| ID | Requisito | Prioridad | Módulo | Responsable |
| --- | --- | --- | --- | --- |
| RF-01 | Listar las partes de ISO/IEC 29110 agrupadas por tipo de documento | Alta | M1 | Julio |
| RF-02 | Mostrar en cada parte una introducción propia con sus fuentes | Alta | M2 | Julio y autores de fichas |
| RF-03 | Mapa gráfico de la familia con navegación a cada ficha | Media | M1 | Julio |
| RF-04 | Botón para descargar o consultar el documento oficial, con tipo de acceso | Alta | M3 | Julio |
| RF-05 | Registrar organizaciones o proyectos con nombre, tamaño y perfil objetivo | Alta | M4 | Andrés |
| RF-06 | Lista de verificación por parte, organizada por proceso, actividad y tarea | Alta | M4 | Andrés |
| RF-07 | Marcar cada ítem como C, P, NC o NA | Alta | M4 | Andrés |
| RF-08 | Adjuntar evidencias por ítem y registrar observación, responsable, fecha y acción de mejora | Media | M4 | Andrés |
| RF-09 | Calcular el porcentaje de cumplimiento por norma, proceso y organización | Alta | M5 | Andrés |
| RF-10 | Asignar el estado de aplicación según la Tabla 4 | Alta | M5 | Andrés |
| RF-11 | Tablero con indicadores y gráficos de avance | Alta | M5 | Andrés |
| RF-12 | Listar las brechas (NC y P) con su acción de mejora | Media | M5 | Andrés |
| RF-13 | Exportar reportes a PDF con fecha y responsable | Media | M6 | Jordy |
| RF-14 | Guardar el historial de evaluaciones para comparar el avance | Media | M5 | Andrés |
| RF-15 | Administrar familias, normas, apartados, ítems y usuarios por rol | Media | M7 | Ricardo |
| RF-16 | Seleccionar y cambiar la familia de normas activa (requisito del equipo) | Alta | M1/M7 | Ricardo |

### 3.3 Requisitos no funcionales

| ID | Atributo | Criterio de aceptación | Responsable |
| --- | --- | --- | --- |
| RNF-01 | Usabilidad | Desde la ficha y con una evaluación disponible, un usuario nuevo con permiso marca un ítem en un máximo de dos clics, incluido el clic que lo marca | Julio |
| RNF-02 | Persistencia | Las evaluaciones se conservan al cerrar y volver a abrir el sistema | Ricardo |
| RNF-03 | Seguridad | Las contraseñas se almacenan como hashes y los roles limitan las operaciones de edición y consulta | Ricardo |
| RNF-04 | Rendimiento | Diez cargas de la ficha, la lista y el tablero, con una evaluación completa de 29110-5-1-2 en un equipo de laboratorio, deben tardar menos de 2 s cada una | Andrés |
| RNF-05 | Mantenibilidad | Código en Git, README con instalación para `backend`, `frontend` y `scripts`, comentario inicial o docstring en módulos principales y CI en verde | Todos |
| RNF-06 | Portabilidad | Una persona ajena a la implementación instala y ejecuta el sistema en otro equipo siguiendo solo el manual técnico y registra el resultado | Ricardo y Jordy |
| RNF-07 | Accesibilidad | Operación con teclado, foco visible, alternativa textual en imágenes informativas y contraste WCAG 2.2 AA de al menos 4,5:1 para texto normal y 3:1 para texto grande | Julio |

### 3.4 Reglas de negocio del cálculo

La guía fija la fórmula y los estados (sección 4.5 y Tabla 4), pero no los casos límite. El ADR 0002 (Andrés)
los completa y el CL los aprobó el 2026-12-05:

- **Fórmula:** Cumplimiento (%) = (C + 0,5 × P) / (T − NA) × 100. Un ítem sin responder cuenta en T y equivale
  a NC.
- **Estados:** No iniciado (ningún ítem respondido), En inicio (menos de 40 %), En progreso (40 % a menos de
  80 %), Casi conforme (80 % a menos de 100 %) y Conforme (100 %).
- **Todo NA:** el porcentaje queda nulo, el estado es «No aplica» y el tablero y el reporte muestran «—».
- **Exactitud:** el estado se calcula con el valor exacto (fracciones, no coma flotante) y el porcentaje se
  muestra truncado a un decimal. Así «En inicio» nunca aparece junto a «40,0 %».
- **Agregación:** el porcentaje de una norma se calcula sobre todos sus ítems aplicables. El de una organización es el promedio simple de
  sus normas evaluadas, excluyendo las que no aplican. El CL aprobó el 2026-12-07 la evaluación más reciente de
  cada norma, por fecha y luego por ID mayor, incluso si está vacía. Una evaluación nueva sin respuestas aporta
  0 % y «No iniciado». Las anteriores siguen en el historial.
- **«Cumple» sin evidencia:** el CL aprobó B1, un aviso visual en el tablero. La fórmula, la API y el PDF
  conservan su comportamiento. Julio aprobó la repetición independiente de CP-M5-13 sobre el PR #62, pendiente de integración al corte del informe.
  [Decisión del CL](../requisitos/decisiones-cl-2026-12-08.md) · [Registro de verificación (PR #65)](https://github.com/Vissjv12/ISO-GUIA29110-Grupo_5/pull/65).

### 3.5 Verificación y validación

| Actividad | Responsable | Estado al 2026-12-09 | Evidencia |
| --- | --- | --- | --- |
| Criterios de aceptación de RF-01 a RF-04, RF-13, RF-15, RF-16 y RNF | Julio, Jordy, Ricardo | Redactados | E05 §3 y §4 |
| Criterios de RF-05 a RF-12 y RF-14 | Andrés | Confirmados y ajustados en E05 v0.4 | E05 v0.4 §3 y E09b, PR #43 |
| Verificación documental de E05 | Andrés (QA) | Dictamen firmado: verificada con observaciones | `docs/requisitos/verificacion-e05.md` §5, PR #43 |
| Ajustes posteriores al dictamen | Julio y Andrés | E05 v0.6 reúne los ajustes de RF-08 y RF-09 y la decisión B1. Las dos pruebas CP-EVAL-19 pasaron. Falta el dictamen de QA sobre la versión consolidada | [E05](../requisitos/especificacion.md), [corrección RF-08 (PR #64)](https://github.com/Vissjv12/ISO-GUIA29110-Grupo_5/pull/64), [consolidación (PR #65)](https://github.com/Vissjv12/ISO-GUIA29110-Grupo_5/pull/65) |
| Validación con el cliente | Ricardo (CL) con Julio | E05 v0.5 validada con observaciones el 8 de diciembre | [E06 v0.6](../requisitos/validacion.md), PR #57 y #59 |

## 4. Arquitectura

**Diseñador:** Ricardo Lainez (LT + DIS) · **Documento fuente:** E07a, `docs/diseno/arquitectura.md` (v0.2) y
contrato `docs/api/openapi.yaml` (v0.2.0)

### 4.1 Vista general en tres capas

La sección 4.8 de la guía pide separar al menos presentación, lógica de negocio y datos. El sistema las separa
así:

| Capa | Tecnología | Ubicación en el repositorio | Contenido |
| --- | --- | --- | --- |
| Presentación | React 19 + Vite 7 | `frontend/src/` | Pantallas por módulo y cliente de la API (`api.mjs`) |
| Lógica de negocio | FastAPI (Python) | `backend/app/api/`, `backend/app/services/`, `backend/app/auth/` | Rutas, permisos, cálculo de cumplimiento, resumen, importación y reportes |
| Datos | SQLAlchemy 2 + SQLite; fichas JSON | `backend/app/models/`, `backend/app/repositories/`, `contenido/normas/` | Entidades, consultas y contenido de las normas |

El flujo de una petición es: la interfaz llama a la API → la ruta valida la entrada y el rol → el servicio aplica
la regla de negocio → el repositorio consulta la base de datos. La interfaz nunca consulta la base de datos ni
calcula el cumplimiento; el cálculo vive solo en el servicio `cumplimiento.py`, independiente de FastAPI.

![Figura 1. Arquitectura por capas](figuras/figura-1-arquitectura.png)

Nota. Elaboración propia a partir de E07a; fuente editable SVG en figuras/.

### 4.2 Componentes por módulo

| Módulo | Frontend | Backend | Responsable | Requisitos | Estado revisado al 2026-12-09 |
| --- | --- | --- | --- | --- | --- |
| M1 Biblioteca | `modules/biblioteca/Biblioteca.jsx` | `api/biblioteca.py`, `repositories/contenido.py` | Julio | RF-01, RF-03, RF-16 | Implementado; comprobado contra la API real el 2026-12-06 (revisión del PR #38) |
| M2 Ficha | `modules/ficha/Ficha.jsx` | `api/biblioteca.py` | Julio | RF-02 | Implementado |
| M3 Acceso al documento | `modules/ficha/Ficha.jsx` | Datos de la ficha (enlace y tipo de acceso) | Julio | RF-04 | Implementado |
| M4 Lista de verificación | `modules/checklist/` (`Evaluaciones.jsx`, `ListaVerificacion.jsx`, `Evidencias.jsx`) | `api/organizaciones.py`, `api/evaluaciones.py`, `services/evaluaciones.py` | Andrés | RF-05 a RF-08 | Implementado e integrado (#39); criterio RF-08 contrastado con el comportamiento del código (#64 y #65) |
| M5 Tablero | `modules/tablero/` (`Tablero.jsx`, `Graficos.jsx`) | `services/cumplimiento.py`, `services/resumen.py`, `services/evaluaciones.py` | Andrés | RF-09 a RF-12, RF-14 | Implementado e integrado; filtro SC-01 y aviso B1 incorporados (#39, #54 y #62) |
| M6 Reportes | `modules/reportes/BotonReporte.jsx`, `descarga.mjs` | `services/reportes.py`, `api/reportes.py` | Jordy | RF-13 | Servicio, ruta y botón integrados; reporte E19 generado y verificado (#42 y #60) |
| M7 Administración | `modules/admin/Admin.jsx` | `api/admin.py`, `api/usuarios.py`, `services/importacion.py`, `auth/` | Ricardo | RF-15, RF-16 | Gestión de usuarios y contenido integrada, incluida edición/eliminación con restricciones de historial (#38, #45 y #52) |

### 4.3 Contrato de la API

Frontend y backend se comunican por una API REST descrita en OpenAPI (`docs/api/openapi.yaml`). Acordar el
contrato antes de programar permitió que Julio construyera la interfaz con datos simulados mientras se construía
el backend. La documentación interactiva queda disponible en `/docs` del mismo servidor (puerto 8000 en desarrollo; puerto local configurado en Docker).

| Ruta | Verbo | Uso | Acceso |
| --- | --- | --- | --- |
| `/familias` | GET | Lista las familias de normas | Público |
| `/familias/{id}/normas` | GET | Índice de normas de una familia, agrupado por tipo de documento | Público |
| `/familias/{id}/normas/{codigo}` | GET | Ficha completa de una norma | Público |
| `/auth/login` | POST | Inicia sesión con correo y contraseña; devuelve un token JWT | Público |
| `/organizaciones`, `/evaluaciones`, `/evaluaciones/{id}/respuestas/{item}` | GET, POST, PUT | Organizaciones, evaluaciones y respuestas (M4) | Evaluador y administrador escriben |
| `/respuestas/{id}/evidencias`, `/respuestas/{id}/archivos` | POST | Evidencias por enlace o archivo (M4) | Evaluador y administrador |
| `/evaluaciones/{id}/resumen`, `/organizaciones/{id}/resumen` | GET | Porcentaje, estado, conteos y brechas (M5) | Cualquier sesión |
| `/evaluaciones/{id}/reporte` | GET | Reporte PDF de la evaluación (M6) | Cualquier sesión |
| `/admin/familias`, `/admin/familias/{id}/normas/importar` | POST | Registrar familias e importar normas (M7) | Administrador |
| `/admin/familias/{id}`, `/admin/familias/{id}/normas/{codigo}`, rutas de apartados e ítems | PUT, DELETE | Editar familia y eliminar contenido sin historial; las ediciones de ficha se publican mediante importación | Administrador |
| `/admin/usuarios`, `/admin/usuarios/{id}` | GET, POST, PUT, DELETE | Listar, crear, editar y deshabilitar usuarios; DELETE deshabilita sin borrar (M7) | Administrador |

Todos los errores tienen la misma forma, `{"detail": "texto"}`, sin datos internos ni SQL. La respuesta 422 de
validación de FastAPI se normaliza a ese formato.

### 4.4 Seguridad

| Operación | Sin sesión | Consultor | Evaluador | Administrador |
| --- | --- | --- | --- | --- |
| Biblioteca y ficha | Permitida | Permitida | Permitida | Permitida |
| Resumen, historial y reporte | 401 | Permitida | Permitida | Permitida |
| Registrar organizaciones, evaluaciones, respuestas y evidencias | 401 | 403 | Permitida | Permitida |
| Administración e importación | 401 | 403 | 403 | Permitida |

- Las contraseñas se guardan con bcrypt; nunca en texto plano ni en las respuestas de la API.
- La sesión es un token JWT firmado con una clave que se define fuera del repositorio (`JWT_SECRET`) y que vence
  (480 minutos por defecto).
- El rol se comprueba en el backend en cada ruta. Ocultar un botón en la interfaz no basta para proteger una
  operación.
- Un usuario se deshabilita en lugar de borrarse, para conservar la autoría de sus evaluaciones; su sesión deja de
  ser válida en ese momento. Un administrador no puede quitarse su propio acceso (CP-SEG-02 a CP-SEG-05).

### 4.5 Extensibilidad

La guía exige que se puedan agregar otras familias, como ISO 9001 o ISO/IEC 25010, sin modificar el código
(sección 4.1). Para lograrlo:

- La familia es la raíz del modelo de datos, y los tipos de documento (grupos) se guardan como datos de cada
  familia.
- El contenido de cada norma se carga desde archivos JSON o YAML validados contra un esquema
  (`contenido/schema/norma.schema.json`, v1.0), sin recompilar el sistema. Esto también permite que el docente
  revise y corrija el contenido (sección 4.8).
- Una prueba automatizada (CP-BASE-19) comprueba que el código del backend no contiene «29110» fuera del nombre
  del sistema.
- Otra prueba (CP-BASE-12) registra la familia ISO/IEC 25010 desde la administración e importa una norma, que
  aparece en el índice sin reiniciar el servidor.

### 4.6 Despliegue

El backend se configura con variables de entorno (`DATABASE_URL`, `JWT_SECRET`, `TOKEN_EXPIRE_MINUTES`,
`EVIDENCE_DIR`, `CORS_ORIGINS`, `ADMIN_CORREO` y `ADMIN_PASSWORD`), documentadas en `backend/README.md`. Al
iniciar, crea las tablas, carga las fichas de `contenido/normas/` y crea el administrador inicial si no hay
usuarios. La entrega dispone de un contenedor que sirve interfaz y API en el mismo origen y almacena SQLite y evidencias en `/data`. Se conserva el instalador Docker como alternativa local. La demo pública en Railway responde en `https://aware-renewal-production-d8eb75fa.up.railway.app/`: el 9-dic se comprobaron por HTTP `/salud`, `/familias` e interfaz, con 14 fichas cargadas y cero errores. El registro de instalación externa corresponde a Jordy (`docs/pruebas/resultados/2026-12-09-rnf06-jordy.md`). La cuenta docente y el commit exacto desplegado deben quedar identificados en E16; no se incluyen claves en el informe.

## 5. Modelo de datos

**Diseñador:** Ricardo Lainez (DIS) · **Documento fuente:** E07b, `docs/diseno/modelo-er.md` (v0.2) ·

**Implementación:** `backend/app/models/__init__.py`

### 5.1 Diagrama entidad-relación

![Figura 2. Relaciones principales del modelo](figuras/figura-2-er.png)

Nota. Elaboración propia a partir de E07b; proyección de relaciones y claves principales. Diccionario completo en §5.2.

Relaciones principales:

- Una **familia** agrupa sus **grupos de documento** y sus **normas**; cada norma pertenece a un grupo de su
  misma familia.
- Una **norma** publica una o varias **versiones**; cada versión tiene sus **apartados** y cada apartado, sus
  **ítems**.
- Una **organización** tiene muchas **evaluaciones**. Cada evaluación usa una versión de norma y la realiza un
  **usuario** evaluador.
- Una **evaluación** contiene una **respuesta** por ítem, y cada respuesta puede tener varias **evidencias**.

### 5.2 Diccionario de datos

| Entidad | Atributos | Restricciones |
| --- | --- | --- |
| Familia | id, nombre, descripcion | Nombre único |
| GrupoDocumento | id, familia_id, nombre, orden | Nombre único dentro de la familia |
| Norma | id, familia_id, grupo_id, codigo | Código único dentro de la familia |
| NormaVersion | id, norma_id, numero, creada_en, ficha_json | Número único por norma; contenido publicado inmutable |
| Apartado | id, norma_version_id, codigo, nombre, orden | Código único dentro de la versión |
| Item | id, apartado_id, codigo, enunciado, producto_esperado, rol_responsable | Código único dentro de la versión, validado al importar |
| CargaSemilla | archivo, huella SHA-256 | Archivo como clave primaria; registro técnico de carga, sin FK al contenido editable |
| Organizacion | id, nombre, numero_personas, perfil_objetivo | Tamaño positivo |
| Usuario | id, nombre, correo, password_hash, rol, habilitado | Correo normalizado y único; rol admin, evaluador o consultor |
| Evaluacion | id, organizacion_id, norma_version_id, evaluador_id, fecha | Fecha y evaluador los fija el servidor |
| Respuesta | id, evaluacion_id, item_id, valor, observacion, responsable, fecha, accion_mejora | Una respuesta por ítem y evaluación; valor C, P, NC, NA o nulo |
| Evidencia | id, respuesta_id, tipo, ruta, descripcion | Tipo archivo o enlace |

### 5.3 Ampliaciones a la Tabla 5 y su justificación

La sección 4.6 permite ampliar el modelo mínimo si se justifica cada cambio.

| Cambio | Justificación |
| --- | --- |
| Entidad `GrupoDocumento` por familia | Los tipos de documento de RF-01 no quedan fijos en el código, y otra familia puede tener otros grupos |
| Entidad `NormaVersion` con la ficha completa en JSON | RF-14: editar una norma publica una versión nueva y no altera las evaluaciones anteriores |
| Tipo de acceso de la norma (gratuito, pago o institucional) en la ficha | Sección 4.7: el sistema debe indicarlo junto al botón |
| Normas vinculadas en la ficha | Campo «normas vinculadas» de M2 |
| `CargaSemilla` | Evita que el reinicio con los mismos JSON reponga contenido eliminado o revierta ediciones de M7 |
| `Respuesta.accion_mejora` | RF-12: las brechas se listan con su acción de mejora |
| `Usuario.habilitado` | Retirar el acceso de un usuario sin borrar las evaluaciones que realizó |
| Porcentaje y estado no se guardan en `Evaluacion` | Se calculan con el motor de ADR 0002 cada vez; guardar un valor que puede quedar desactualizado es un riesgo |

### 5.4 Integridad y persistencia

- Las claves foráneas impiden borrar contenido o usuarios que tienen historial; no hay borrado en cascada. SQLite
  activa las claves foráneas en cada conexión.
- Una evaluación queda fija a la versión de la norma con la que se creó, por lo que su resultado se puede
  reproducir aunque la norma cambie después.
- Reiniciar no duplica el contenido. Las huellas de `CargaSemilla` evitan reimportar archivos sin cambios; la importación explícita conserva las versiones anteriores (CP-BASE-07 y pruebas de contenido M7).

## 6. Justificación tecnológica

**Responsable:** Ricardo Lainez (LT) · **Documentos fuente:** ADR 0001 (stack) y ADR 0003 (librerías de M6)

La guía deja libre la tecnología, pero pide justificarla (sección 4.1). Cada elección responde a un requisito o a
una restricción del proyecto:

| Componente | Elección | Motivo |
| --- | --- | --- |
| Interfaz | React 19 + Vite 7 | Componentes reutilizables por módulo; Vite compila y sirve en desarrollo sin configuración adicional |
| API | FastAPI | Valida las entradas con tipos de Python y genera la documentación OpenAPI interactiva, que sirve de contrato entre frontend y backend |
| Acceso a datos | SQLAlchemy 2 | Concentra las consultas en repositorios; si se cambia de motor de base de datos, la lógica de negocio no cambia |
| Base de datos | SQLite | No requiere un servidor aparte, lo que facilita instalar el sistema en otro equipo (RNF-06) y conserva los datos entre reinicios (RNF-02) |
| Contenido de normas | JSON validado con JSON Schema; importación YAML | El docente puede revisar y corregir el contenido sin recompilar (sección 4.8); otra familia se carga como datos (sección 4.1) |
| Seguridad | bcrypt y JWT (PyJWT) | Hash de contraseña y control de acceso por rol (RNF-03) |
| Gráficos del tablero | Recharts | Componentes de React para barras y avance, con tabla de datos alternativa para accesibilidad (RF-11, RNF-07) |
| Reportes PDF | ReportLab | Genera tablas de ítems y brechas en memoria sin un navegador adicional (ADR 0003); la portabilidad se acredita con las pruebas de instalación, no solo por elegir la biblioteca |
| Pruebas | Pytest con `TestClient`; `node --test` en el frontend | La guía valora las pruebas automatizadas del cálculo (sección 4.8); `TestClient` prueba la API sin levantar un servidor |
| Integración continua | GitHub Actions | Ejecuta las pruebas del backend, la validación de las fichas y la compilación del frontend en cada PR |

**Alternativas descartadas.** WeasyPrint para el PDF, porque en Windows requiere bibliotecas nativas difíciles de
instalar (ADR 0003). Un servidor de base de datos como PostgreSQL, porque agrega un servicio que instalar sin
aportar a un sistema con pocos usuarios simultáneos. Las pruebas de extremo a extremo con Playwright, previstas en
el ADR 0001 y en la tarea T-A13 del E02, quedan fuera por decisión del GP del 2026-12-06, registrada como acción
correctiva AC-04; los recorridos completos se comprueban por la API con `TestClient` y manualmente en la
demostración.

## 7. Pruebas

**Responsable:** Andrés Cedeño (QA) · **Documentos fuente:** plan de pruebas E09a, casos E09b
(`docs/pruebas/casos.md`), matriz de trazabilidad E08 e informe de pruebas E15

### 7.1 Estrategia

| Nivel | Qué se prueba | Herramienta | Casos |
| --- | --- | --- | --- |
| Unitaria | Fórmula, estados, valores límite, truncado y agregación del cálculo | Pytest | CP-CALC-01 a CP-CALC-21 |
| Unitaria | Generación del PDF de M6 | Pytest y pypdf | CP-M6-01, 02, 04 y 05 |
| Integración | API con base de datos temporal: carga de contenido, biblioteca, login, roles, importación, resumen y reporte | Pytest con `TestClient` | CP-BASE-01 a CP-BASE-19, CP-M6-03 |
| Integración | Gestión de usuarios de M7: permisos, ciclo de la cuenta y protección del propio acceso | Pytest con `TestClient` | CP-SEG-02 a CP-SEG-05 |
| Integración | Organizaciones, evaluaciones, respuestas, evidencias, historial y resúmenes | Pytest con `TestClient` | CP-EVAL-01 a 12 y 15 a 18; CP-M5-01 a 10, 12, 14 y 15 |
| Interfaz | Cliente de la API, biblioteca, formato y cliente de M4/M5, y descarga del reporte | `node --test` | `frontend/src/mocks/`, `modules/checklist/`; CP-M6-06 y CP-M6-07 |
| Interfaz (manual) | Pantallas de la lista de verificación y del tablero | Navegador, con capturas | CP-EVAL-13, CP-M5-11 (`docs/pruebas/resultados/2026-12-06-m4-m5-pantallas.md`) |
| Contenido | Cada ficha cumple el esquema v1.0 y tiene al menos 5 ítems | `scripts/fichas/ficha_md_a_json.py --validar` | CP-CONT-01 |
| No funcional | Clics hasta marcar un ítem, tiempo de carga y accesibilidad | Conteo manual y herramientas del navegador | CP-M4-01, CP-RNF-04, CP-M1-03 |
| Aceptación | Recorrido de los requisitos con el CL | Criterios de E01 §7 | Acta de aceptación (E20) |

Cada prueba de integración crea su propia base de datos temporal, de modo que el resultado no depende del orden ni
de datos anteriores. La matriz de trazabilidad relaciona cada requisito con su diseño, su código y sus casos.

### 7.2 Resultados de la ejecución

**Fecha de ejecución:** 2026-12-06 · **Versión:** `develop`, commit `e2292db`

**Entorno y comando:** Windows 11, Python 3.14, `python -m pytest` en `backend/`; Node 24, `npm test` en
`frontend/`. La integración continua repite la ejecución con Python 3.12 y Node 22 en Ubuntu.

| Conjunto | Archivo | Pruebas | Aprobadas | Fallidas |
| --- | --- | --- | --- | --- |
| Cálculo de cumplimiento | `backend/tests/test_cumplimiento.py` | 22 | 22 | 0 |
| Reporte PDF | `backend/tests/test_reportes.py` | 15 | 15 | 0 |
| Backend base (API) | `backend/tests/test_api_base.py` | 20 | 20 | 0 |
| Gestión de usuarios (M7) | `backend/tests/test_admin_usuarios.py` | 6 | 6 | 0 |
| Evaluaciones y tablero (M4 y M5) | `backend/tests/test_evaluaciones.py` | 64 | 64 | 0 |
| Biblioteca (frontend) | `frontend/src/mocks/biblioteca.test.mjs` | 5 | 5 | 0 |
| Cliente de M4 y M5 (frontend) | `frontend/src/modules/checklist/cliente.test.mjs` | 8 | 8 | 0 |
| Formato de M4 y M5 (frontend) | `frontend/src/modules/checklist/formato.test.mjs` | 16 | 16 | 0 |
| **Total en `develop`** | | **156** | **156** | **0** |
| Descarga del reporte (PR de M6) | `frontend/src/modules/reportes/descarga.test.mjs` | 4 | 4 | 0 |
| **Total al integrar el PR de M6** | | **160** | **160** | **0** |

**Prueba del sistema integrado.** Antes de fusionar el PR #39, el GP integró en local todos los PR abiertos y
recorrió el flujo completo por la API con los tres roles (23 comprobaciones aprobadas):

- registro de SoftAndes S.A.S. y evaluación de 29110-5-4, con 90,6 % «Casi conforme», igual al cálculo manual de
  la fórmula (90,625 truncado);
- brechas con NC antes que P, evidencias por enlace y por archivo, e historial;
- resumen de la organización y reporte PDF;
- permisos: 403 para el consultor y 401 sin sesión;
- pérdida inmediata del acceso al deshabilitar un usuario, y registro de la familia ISO/IEC 25010.

La descarga del PDF desde el frontend también se comprobó contra el backend local: se obtuvo
`reporte-29110-5-4-2026-12-06.pdf`, y una evaluación inexistente y una sesión inválida mostraron su mensaje.

Además, el conversor de fichas validó las **14 de 14 normas** de la Tabla 6 contra el esquema v1.0 (`0` errores)
y se ejecutó la evaluación completa de la organización de ejemplo **SoftAndes S.A.S.** (4 personas, perfil Básico)
sobre `29110-5-1-2` (72 ítems: `59 C`, `8 P`, `3 NC`, `2 NA` → **`90,0 %`**, **`Casi conforme`**, 11 brechas con
acciones de mejora), exportada en [`docs/entrega/reporte-softandes-29110-5-1-2.pdf`](../entrega/reporte-softandes-29110-5-1-2.pdf) (E19).
El total consolidado en `develop` (`6df56d4`) alcanza **179 pruebas automatizadas en verde** (`137` de backend en
Pytest y `42` de frontend en `node --test`), todas ejecutadas en GitHub Actions.

**Evidencias:** `docs/pruebas/resultados/` (`2026-12-06-backend-pytest.txt`, `2026-12-06-m4-m5-pytest.txt`,
`2026-12-06-m4-m5-frontend-node-test.txt`, `2026-12-06-m4-m5-pantallas.md`, `2026-12-08-instalador-ricardo.md`,
`2026-12-08-sc01-filtro-brechas.md`, `2026-12-08-sc03-rnf01.md`, `2026-12-08-contraste-m1-m3.md`,
`2026-12-09-verificacion-gp-sc03-e19.md`, `2026-12-09-cp-m5-13-aviso-sin-evidencia.md`,
`2026-12-09-verificacion-julio-b1-rf08.md`, `2026-12-09-rnf04-rendimiento.md`,
`2026-12-09-rnf05-documentacion.md` y `2026-12-09-rnf06-jordy.md`).

### 7.3 Cobertura de requisitos

| Requisito | Casos | Estado al 2026-12-09 (`6df56d4`) |
| --- | --- | --- |
| RF-01 a RF-04 | CP-M1-01 a 03, CP-M2-01, CP-M3-01, CP-BASE-03, CP-BASE-04 | Aprobados en Pytest y Chrome contra API real; 14 de 14 fichas cargadas y enlaces revisados en `T-J08` (PR #65) |
| RF-05 a RF-08 | CP-EVAL-01 a CP-EVAL-19 | Aprobados en Pytest y pantalla; `CP-EVAL-14` verificado sobre los 72 ítems de `29110-5-1-2` (SoftAndes) y `CP-EVAL-19` (`RF-08`) verificado en PR #64 y #65 |
| RF-09 y RF-10 | CP-CALC-01 a 21, CP-BASE-16/17, CP-M5-01 a 03, 06 a 08, 12 a 16 | Aprobados en Pytest y `node --test`; regla de evaluación más reciente (PR #51) y aviso B1 «Cumple sin evidencia» (`CP-M5-13`, PR #62/#65) verificados independientemente |
| RF-11, RF-12 y RF-14 | CP-M5-04, 05, 09, 10, 11, 15 y 17 | Aprobados en Pytest, `node --test` y pantalla; filtro de brechas por proceso y responsable (`SC-01`, `CP-M5-17`) verificado independientemente y cerrado (PR #54) |
| RF-13 | CP-M6-01 a CP-M6-07 | Aprobados en Pytest (`01–05`), `node --test` (`06–07`) y navegador (E17 cap. 7); reporte PDF definitivo **E19** de SoftAndes S.A.S. generado y verificado (`90,0 %`) |
| RF-15 y RF-16 | CP-BASE-02/05/11–15/19, CP-SEG-01–05, CP-ADM-01–05, CP-FAM-01 | CRUD completo de usuarios, familias y fichas con protección 409/422 y selector de familia en Biblioteca comprobados en Pytest y navegador (PR #38, #44, #45, #52) |
| RNF-01 | CP-M4-01 | Aprobado: 2 clics desde la ficha con **Evaluar esta norma** (`SC-03`, PR #58) y verificación independiente GP |
| RNF-02 y RNF-03 | CP-EVAL-12, CP-BASE-08 a 11, CP-SEG-02 a 05 | Aprobados en Pytest (`bcrypt`, JWT y roles) y persistencia verificada tras reinicio en Docker y Railway (`/data`) |
| RNF-04 y RNF-05 | CP-RNF-04, CP-RNF-05 | Ejecutados en PR #63: cargas entre 40 ms y 237 ms (< 2 s) sobre 72 ítems; READMEs, comentarios en módulos y CI en verde |
| RNF-06 y RNF-07 | CP-RNF-06, CP-BASE-18, CP-M1-03 | `CP-RNF-06` aprobado con instalación independiente en Windows 11 (`iniciar.bat`) + despliegue en Railway Free (`2026-12-09-rnf06-jordy.md`); contraste WCAG AA ≥ 4,60:1 (M1–M3) y ≥ 8,26:1 (Administración) |

### 7.4 Defectos

| ID | Descripción | Caso | Estado |
| --- | --- | --- | --- |
| D-01 | El reporte PDF fallaba con un porcentaje nulo (todo NA) | CP-M6-04 | Corregido el 2026-12-01 |
| D-02 | El reporte mostraba «No aplica» en lugar de «—» en la celda del porcentaje, contra la decisión del CL | CP-M6-04 | Corregido el 2026-12-06 |
| D-03 | Los casos CP-CALC aparecían duplicados en la matriz de trazabilidad tras integrar ramas | — | Corregido el 2026-12-06 |
| D-04 | Al integrar el PR #39 con el #38, `main.jsx` desplazaba la barra de Administración | Revisión de integración GP | Corregido antes de fusionar (`955fa45`) |
| D-05 | En `SC-01`, al pulsar «Actualizar» un filtro de brecha que desaparecía quedaba activo en estado | Revisión PR #54 (Julio/Jordy) | Corregido con `filtrosVigentes` en PR #54 |
| D-06 | Inconsistencia documental en `RF-08` respecto a archivos sin descripción (`H-13`) | Verificación E05 | Corregido con `CP-EVAL-19` en PR #64 y consolidado en E05 v0.6 (PR #65) |

## 8. Estado final del sistema

| Módulo / área | Estado al 2026-12-09 (`6df56d4`) | Evidencia principal | Responsable |
| --- | --- | --- | --- |
| M1, M2, M3 | Completos e integrados (catálogo, mapa, ficha, enlaces, selector `RF-16` y botón `SC-03`) | PR #1, #44, #56, #58, #65 | Julio |
| M4, M5 | Completos e integrados (evaluaciones, evidencias, cálculo ADR 0002, tablero, filtro `SC-01` y aviso `B1`) | PR #39, #51, #54, #62, #64 | Andrés |
| M6 | Completo e integrado (servicio PDF, ruta, descarga frontend y reporte definitivo **E19** de SoftAndes S.A.S.) | PR #9, #37, #42, #60 | Jordy |
| M7 | Completo e integrado (usuarios, roles, familias, importación JSON/YAML y edición/eliminación con protección 409) | PR #38, #45, #52, #58 | Ricardo |
| Contenido (D03) | **14 de 14 normas** válidas contra esquema v1.0, revisión cruzada y `T-J08` completados | PR #4, #36, #45, #53, #60, #65 | Equipo |
| Entrega y despliegue | Instalador Docker verificado en otro equipo (`CP-RNF-06`) + instancia web en **Railway Free** (`/data`, `/salud`) | PR #52, #57 y `2026-12-09-rnf06-jordy.md` | Ricardo y Jordy |

## 9. Aplicación del Perfil Básico de ISO/IEC 29110

El equipo aplicó los procesos de Gestión del Proyecto (GP) e Implementación de Software (IS) a su propio proyecto.
Las evidencias completas están en la carpeta de evidencias (entregable 4); esta tabla resume dónde está cada una.

| Actividad | Producto de trabajo | Ubicación | Estado al 2026-12-09 |
| --- | --- | --- | --- |
| GP.1 Planificación | Enunciado [revisado] (E01), plan (E02), acta de arranque (E00) | `docs/gestion/` | E01 v1.0 aceptado por CL; E02 v0.3; E00 v0.4 consolidada |
| GP.2 Ejecución del plan | Reportes de avance (RA-01 a RA-03), actas, respaldos (E13) | `docs/gestion/reportes-avance/`, `docs/gestion/respaldos.md` | RA-01, RA-02 y RA-03 emitidos; **2 respaldos `git bundle` verificados** |
| GP.3 Evaluación y control | Acciones correctivas (E11) y solicitudes de cambio (E12) | `docs/gestion/acciones-correctivas.md`, `docs/gestion/cambios/` | AC-02/03/05 cerradas; **SC-01, SC-02 y SC-03 cerradas** |
| GP.4 Cierre | Acta de aceptación (E20) | `docs/gestion/acta-aceptacion.md` | Preparada v0.5 para firma del CL en sesión de cierre |
| IS.1 Inicio | Revisión del plan al iniciar la implementación (E04) | `docs/gestion/actas/2026-12-01-01-revision-plan-is.md` | Registrada (v0.1) |
| IS.2 Requisitos | Especificación (E05), verificación y validación (E06) | `docs/requisitos/` | E05 v0.5 validada en **E06 v0.6** (firmas CL y AN); E05 v0.6 consolidada (PR #65) |
| IS.3 Diseño | Arquitectura (E07a), modelo ER (E07b), OpenAPI, trazabilidad (E08) | `docs/diseno/`, `docs/api/`, `docs/pruebas/trazabilidad.md` | Completos; E08 v0.13 con los 23 requisitos trazados |
| IS.4 Construcción | Código con pruebas unitarias | `backend/`, `frontend/` | M1–M7 integrados; **179 pruebas en verde** (137 backend + 42 frontend) |
| IS.5 Integración y pruebas | Plan, casos, resultados e informe de pruebas (E09, E14, E15) | `docs/pruebas/` | E09 y E14 completos (`RNF-01` a `07`, `B1`, `RF-08`, `E19`); E15 en cierre |
| IS.6 Entrega | Configuración (E16), manuales (E17, E18), reporte (E19) y demo (D04) | `docs/entrega/`, `docs/manuales/`, `docs/presentacion/` | E16 v0.5, E17 Quarto (59 capturas), E18 v0.2, **E19 definitivo** y D04 completos |

## 10. Conclusiones

La aplicación de las prácticas del Perfil Básico de ISO/IEC 29110 permitió entregar el sistema **ISO-Guía 29110** completo (módulos M1 a M7 y las 14 partes de la familia) con trazabilidad verificable entre requisitos, diseño, código, pruebas y documentos de gestión:

- **Evaluación de ejemplo (E19):** la evaluación completa de la organización ficticia **SoftAndes S.A.S.** (4 personas, perfil Básico) sobre las 72 tareas de `29110-5-1-2` arrojó un cumplimiento de **`90,0 %`** (**`Casi conforme`**), con 59 ítems en Cumple, 8 en Parcial, 3 en No cumple, 2 en No aplica y 11 brechas priorizadas con acciones de mejora en el reporte PDF exportado por M6.
- **Desarrollo en paralelo con contratos explícitos:** fijar el contrato `openapi.yaml`, el esquema JSON v1.0 y el `ADR 0002` en la Fase 0 permitió que frontend, backend y contenido avanzaran en paralelo y se integraran sin inconsistencias entre el tablero y el reporte PDF.
- **Extensibilidad y portabilidad:** almacenar las normas como datos validados (y no como código fijo) habilita el registro de nuevas familias sin modificar la aplicación, mientras que el empaquetado en un contenedor único permitió validar la instalación en otro equipo (`CP-RNF-06`) y desplegar la misma imagen en Railway Free con persistencia en `/data`.
- **Control de cambios y mejora continua (PDCA):** documentar el ciclo completo de `SC-01`, `SC-02` y `SC-03`, junto con el ajuste `B1` y la corrección `RF-08`, demostró la trazabilidad de decisiones entre el cliente simulado, el gestor del proyecto y el equipo técnico.

## 11. Declaración de uso de inteligencia artificial

La sección 10 de la guía pide declarar el uso de herramientas de inteligencia artificial e indicar en qué partes se
emplearon. El registro completo (50 entradas cronológicas con fecha, integrante, herramienta y revisión humana) está en
`docs/informe/declaracion-ia.md` (D02). En resumen:

| Herramienta | Integrantes | Partes del trabajo |
| --- | --- | --- |
| Claude (Anthropic) | Jordy, Andrés | Plantillas y estructura; gestión (E00, E02, E11, RA-01); fichas `3-1`/`3-2`/`5-3`/`5-4`/`5-1-1`/`5-1-2`; esquema JSON y conversor; servicio PDF de M6; ADR 0002, M4, M5, SC-01, B1, RF-08, RNF-04/05 y pruebas |
| Codex (OpenAI) | Julio, Ricardo | Especificación E05, validación E06, fichas `1-1`/`1-2`/`2-1`/`4-1`/`5-1-3`/`5-1-4`/`5-6-1`/`5-6-2`; M1–M3, M7, E01, E07, OpenAPI, instalador Docker, E16, E18, SC-03, vista PDCA y presentación D04 |
| Gemini / Antigravity (Google) | Julio, Jordy | Migración al esquema v1.0; ajustes M6; revisión y cierre de E17 Quarto; acceso directo de SC-03; generación y verificación de E19, RNF-06, E13, RA-02/03, consolidación de D01 y mejoras de usabilidad |

En todos los casos, la herramienta propuso borradores y cada integrante los revisó, corrigió y comprobó con
pruebas automatizadas o revisión cruzada antes de integrarlos. Las introducciones de las normas se redactaron con
paráfrasis propia a partir de las fuentes públicas citadas, sin copiar texto de los documentos protegidos de ISO.

## Referencias

FastAPI. (s. f.). *FastAPI documentation*. Recuperado el 6 de diciembre de 2026, de https://fastapi.tiangolo.com/

ISO/IEC. (2024a). *ISO/IEC 29110-1-1:2024. Systems and software engineering — Lifecycle profiles for very small
entities (VSEs) — Part 1-1: Overview*. International Organization for Standardization.
https://www.iso.org/standard/85337.html

ISO/IEC. (2025a). *ISO/IEC 29110-5-1-2:2025. Systems and software engineering — Lifecycle profiles for very small
entities (VSEs) — Part 5-1-2: Software engineering — Management and engineering guide: Generic profile group: Basic
profile*. International Organization for Standardization. https://www.iso.org/standard/83945.html

ISO/IEC. (2025b). *ISO/IEC 29110-5-4:2025. Systems and software engineering — Life cycle profiles for very small
entities (VSEs) — Part 5-4: Agile software development guidelines*. International Organization for Standardization.
https://www.iso.org/standard/82668.html

Laporte, C. Y. (2016). *ISO/IEC 29110: Normas y guías de ingeniería de software y sistemas para entidades muy
pequeñas* [Presentación]. Convención Informática 2016, La Habana, Cuba.

Meta Open Source. (s. f.). *React*. Recuperado el 6 de diciembre de 2026, de https://react.dev/

ReportLab. (s. f.). *ReportLab documentation*. Recuperado el 6 de diciembre de 2026, de
https://docs.reportlab.com/

SQLAlchemy. (s. f.). *SQLAlchemy documentation*. Recuperado el 6 de diciembre de 2026, de
https://docs.sqlalchemy.org/

SQLite. (s. f.). *SQLite documentation*. Recuperado el 6 de diciembre de 2026, de https://www.sqlite.org/docs.html
