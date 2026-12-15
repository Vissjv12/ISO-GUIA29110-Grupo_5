# ISO-Guía 29110

Aplicación web que funciona como biblioteca digital de la familia **ISO/IEC 29110** y como herramienta de
autoevaluación: fichas de cada norma, acceso a los documentos oficiales, listas de verificación y tablero del
estado de aplicación por organización.

Proyecto final, Parcial 2 · Aseguramiento de la Calidad del Software · ESPE · NRC 36844 · Ing. Diego Gamboa.

> **Este README es la guía final del proyecto.** Resulta de comparar la guía de actividad del docente con
> nuestra ruta de desarrollo. Cada integrante tiene su guía personal en [`equipo/`](equipo/).

## ENLACE DEL SISTEMA EN PRODUCCION: https://aware-renewal-production-d8eb75fa.up.railway.app/


---

## 1. Equipo y roles (Perfil Básico ISO/IEC 29110)

| Integrante | Rol ISO | Rol adicional | Guía personal |
| --- | --- | --- | --- |
| Ricardo | LT + DIS (líder técnico y diseñador) | **Cliente simulado (CL)** | [equipo/ricardo](equipo/ricardo/README.md) |
| Julio | AN + PR (analista y programador) | Usabilidad y accesibilidad | [equipo/julio](equipo/julio/README.md) |
| Andrés | PR + QA (programador y pruebas) | Motor de cálculo | [equipo/andres](equipo/andres/README.md) |
| Jordy | GP (gestor del proyecto) | Comité de cambios | [equipo/jordy](equipo/jordy/README.md) |

Decisiones confirmadas por el docente:

- **Cliente simulado.** Lo interpreta un integrante y se identifica como tal en cada documento.
- **Cambios simulados.** Se documenta el ciclo completo: propuesta, evaluación, decisión, implementación,
  verificación y cierre.
- **Gestión de familias de normas implementada**, no solo demostrable: se puede registrar otra familia desde
  la administración sin tocar el código.

## 2. Cómo trabajamos en paralelo

1. **Fase 0 (días 1–2, los cuatro juntos):** se aprueba el contrato común. Incluye stack
   ([ADR 0001](docs/adr/0001-stack.md)), reglas del cálculo ([ADR 0002](docs/adr/0002-reglas-calculo.md)),
   esquema JSON de normas ([schema](contenido/schema/norma.schema.json)), API
   ([openapi.yaml](docs/api/openapi.yaml)), datos simulados y reglas del repositorio
   ([CONTRIBUTING](CONTRIBUTING.md)).
2. **Desde ahí, cada uno avanza en su carril.** Cada integrante trabaja en sus carpetas, sus normas y sus
   documentos, en su propia rama, y hace commits de código **y** de documentación.
3. **Solo hay cuatro hitos comunes:** contrato aprobado, requisitos validados, M1–M5 integrados y acta de
   aceptación.

> **Calendario de dos semanas (E02 v0.2 §6).** La guía sugiere tres fases (Tabla 8) y el plazo es de dos semanas.
> Donde este README o las guías de `equipo/` dicen «semana», se lee así: **Sem. 1 = D1–D5** (30-nov a 04-dic),
> **Sem. 2 = D6–D7** (07 y 08-dic), **Sem. 3 = D8–D10** (09 a 11-dic). Hitos: H1 D2, H2 D4, H3 D7, H4 D10.

## 3. ¿Qué documento va primero?

**El Enunciado del trabajo.** En el Perfil Básico lo entrega el cliente y el gestor lo revisa (Tabla 7, primer
ítem de GP). Este es el orden de arranque:

1. **D1:** acta de arranque (E00) con roles, canales y Fase 0. → Jordy
2. **D1:** Enunciado del trabajo v0 (E01). → Ricardo como CL
3. **D2:** revisión del Enunciado con el CL; queda la versión **[revisada]**. → Jordy y Ricardo
4. **D2–D3:** Plan del proyecto (E02). Cada uno estima sus tareas. → Jordy
5. **Semana 1, en paralelo:** especificación (Julio), diseño (Ricardo), plan de pruebas (Andrés), fichas de
   normas (todos).

**¿Y el plan PDCA?** La guía no lo pide. El ciclo PDCA ya está dentro del Perfil Básico:

- *Plan* = GP.1, Planificación.
- *Do* = GP.2 y los procesos IS.
- *Check* = GP.3, Evaluación y control.
- *Act* = las acciones correctivas.

La correspondencia está como sección opcional del Plan del proyecto, a cargo de Jordy.

## 4. Qué genera cada integrante (matriz final de documentos)

«Elabora» es quien hace los commits del documento. «Aporta» es quien agrega su parte por PR.
Las plantillas ya existen en cada ruta.

| ID | Documento | Lo pide la guía en | Elabora | Aporta / revisa / aprueba | Cuándo | Archivo |
| --- | --- | --- | --- | --- | --- | --- |
| E00 | Acta de arranque | Tabla 8, sem. 1 | Jordy | Firman los 4 | D1 | [actas/E00](docs/gestion/actas/E00-acta-arranque.md) |
| E01 | Enunciado del trabajo v0 → [revisado] | Tabla 7 GP; Tablas 8 y 9 | Ricardo (CL) | Revisa Jordy; aprueba el CL | D1–D2 | [01-enunciado](docs/gestion/01-enunciado-trabajo.md) |
| E02 | Plan del proyecto | Tabla 7 GP | Jordy | Cada uno estima; Ricardo, control de versiones; aprueba el CL | D2–D3 | [02-plan](docs/gestion/02-plan-proyecto.md) |
| E03 | Actas de reunión | Tabla 7 GP | Secretario rotativo | Asistentes | Cada reunión | [actas/](docs/gestion/actas/) |
| E04 | Acta de revisión del plan al iniciar la implementación | Tabla 7 IS | Ricardo (LT) | Equipo | Inicio de la sem. 2 | [actas/](docs/gestion/actas/) |
| E05 | Especificación de requisitos [verificada] | Tabla 7 IS; Tablas 2 y 3 | Julio | Cada dueño, sus RF; verifica Andrés | Sem. 1 | [especificacion](docs/requisitos/especificacion.md) |
| E06 | Resultado de la validación de requisitos | Tabla 7 IS | Julio | Valida Ricardo (CL) | Fin de la sem. 1 | [validacion](docs/requisitos/validacion.md) |
| E07 | Diseño de software + modelo ER | Tabla 7 IS; secciones 4.6 y 4.8 | Ricardo | Revisa Andrés | Sem. 1 | [diseno/](docs/diseno/) |
| E08 | Matriz de trazabilidad | Tabla 7 IS | Andrés | Julio, Ricardo, cada dueño | Sem. 1–3 | [trazabilidad](docs/pruebas/trazabilidad.md) |
| E09 | Plan de pruebas + casos y procedimientos | Tabla 7 IS | Andrés | Cada dueño, sus casos | Sem. 1–2 | [plan](docs/pruebas/plan-pruebas.md), [casos](docs/pruebas/casos.md) |
| E10 | Reportes de avance | Tabla 7 GP | Jordy | Cada uno actualiza su fila | Cada 3 días | [reportes-avance/](docs/gestion/reportes-avance/) |
| E11 | Acciones correctivas | Tabla 7 GP | Jordy | Responsables | Con cada reporte | [acciones](docs/gestion/acciones-correctivas.md) |
| E12 | Solicitudes de cambio SC-01 y SC-02 + registro | Tabla 7 GP; Tabla 9 | Ricardo (CL) emite | Evalúan Jordy y el dueño; decide el CL | Sem. 2 | [cambios/](docs/gestion/cambios/) |
| E13 | Respaldos del repositorio | Tabla 7 GP | Jordy | Ricardo ejecuta | Semanal | [respaldos](docs/gestion/respaldos.md) |
| E14 | Resultados de pruebas unitarias | Tabla 7 IS | Cada dueño | Andrés consolida | Sem. 2–3 | [resultados/](docs/pruebas/resultados/) |
| E15 | Informe de pruebas | Tabla 7 IS; Tabla 9 | Andrés | Revisa Jordy | Sem. 3 | [informe-pruebas](docs/pruebas/informe-pruebas.md) |
| E16 | Configuración de software entregada | Tabla 7 IS | Ricardo | Revisa Jordy | Sem. 3 | [configuracion](docs/entrega/configuracion-software.md) |
| E17 | Manual de usuario | Tabla 7 IS; Tabla 9 | Cada uno, la sección de su módulo | Consolida Jordy | Sem. 2–3 | [manual-usuario](docs/manuales/manual-usuario.md) |
| E18 | Manual técnico / mantenimiento + README | Tabla 7 IS; Tabla 9; sección 4.1 | Ricardo | Julio, la parte de uso del README | Sem. 2–3 | [manual-tecnico](docs/manuales/manual-tecnico.md) |
| E19 | Reporte de evaluación de la organización de ejemplo | Tabla 9 | Andrés carga la evaluación | Jordy lo genera con M6 | Sem. 3 | `docs/entrega/` |
| E20 | Acta de aceptación | Tabla 7 GP; Tabla 9 | Jordy | Firma Ricardo (CL) | Cierre | [acta-aceptacion](docs/gestion/acta-aceptacion.md) |
| D01 | Informe técnico (PDF, APA 7) | Tabla 9 | Julio, Ricardo y Andrés, por secciones | Jordy consolida | Sem. 3 | [informe/](docs/informe/) |
| D02 | Declaración de uso de IA | Sección 10 | Cada uno | Jordy consolida | Continuo | [declaracion-ia](docs/informe/declaracion-ia.md) |
| D03 | Fichas de normas + fuentes APA | RF-02; sección 5 | Cada uno, sus normas | Revisión cruzada | Sem. 1–2 | [contenido/normas](contenido/normas/), [fuentes](docs/fuentes/) |
| D04 | Presentación y demo de 10 min | Tabla 9 | Julio | Los 4 exponen | Sem. 3 | [presentacion/](docs/presentacion/) |

La **carpeta de evidencias** que se entrega es `docs/` exportada a PDF. Su índice, que relaciona cada ítem de
la Tabla 7 con su archivo, está en [docs/evidencias/README.md](docs/evidencias/README.md).

## 5. Regla de oro: todo agregado se documenta en el mismo PR

Ningún PR entra a `develop` sin su documentación. La [plantilla de PR](.github/pull_request_template.md)
obliga a marcar esta lista:

| Si el PR agrega… | Debe actualizar también |
| --- | --- |
| Una funcionalidad o un módulo | Especificación (RF/RNF), trazabilidad, sección del manual de usuario, comentarios en el código |
| Una tabla o un campo en la BD | Modelo ER con su justificación |
| Una ruta de API | `docs/api/openapi.yaml` |
| Una norma o una lista | JSON + fuentes APA + enlace verificado + tipo de acceso |
| Una prueba | Su caso en `casos.md` + su fila en la trazabilidad |
| Una dependencia o configuración | README + manual técnico |
| Un cambio de alcance | SC + registro de cambios |
| Algo hecho con IA | Una línea en la declaración de IA |

## 6. Estructura del repositorio

```
├── README.md                ← esta guía
├── CONTRIBUTING.md          ← ramas, commits, PR, Definición de Hecho
├── equipo/                  ← guía personal y bitácora de cada integrante
├── docs/
│   ├── gestion/             ← GP: enunciado, plan, actas, avance, cambios, respaldos, aceptación
│   ├── requisitos/          ← especificación y validación
│   ├── diseno/              ← arquitectura y modelo ER
│   ├── api/                 ← contrato OpenAPI
│   ├── adr/                 ← decisiones técnicas
│   ├── pruebas/             ← plan, casos, trazabilidad, resultados, informe
│   ├── entrega/             ← configuración de software y reporte de ejemplo
│   ├── manuales/            ← usuario y técnico
│   ├── informe/             ← informe técnico APA 7 por secciones + declaración de IA
│   ├── fuentes/             ← referencias por norma
│   ├── presentacion/
│   └── evidencias/          ← índice de la carpeta de evidencias
├── contenido/               ← normas en JSON + esquema
├── backend/                 ← FastAPI (lógica de negocio y datos)
├── frontend/                ← React + Vite (presentación)
└── scripts/
```

## 7. Stack

React + Vite · FastAPI · SQLAlchemy · SQLite · Recharts · Pytest · Vitest · Playwright · GitHub Actions.
La justificación va en el [ADR 0001](docs/adr/0001-stack.md) y en el informe técnico.

## 8. Instalación y uso

Para instalar en Windows: instala y abre Docker Desktop con contenedores Linux, extrae el paquete
completo y ejecuta `iniciar.bat`. La primera ejecución descarga y compila las dependencias.
Abre http://127.0.0.1:8080 y consulta las cuentas generadas en `acceso-local.txt` (archivo privado).
`detener.bat` detiene la aplicación conservando los datos. Para volver a iniciarla, ejecuta `iniciar.bat`.

El [manual técnico](docs/manuales/manual-tecnico.md) explica instalación, configuración, pruebas,
respaldo y actualización. La [decisión de entrega](docs/entrega/despliegue.md) adopta el instalador
permitido por la Tabla 9. La URL es local; la prueba en otro equipo de RNF-06 queda pendiente.

## 9. Lista de cumplimiento de la guía

**Entregables (Tabla 9)**

- [ ] Repositorio con commits de los 4 integrantes
- [ ] Sistema desplegado con usuario de prueba para el docente
- [ ] Informe técnico en PDF, APA 7
- [ ] Carpeta de evidencias del Perfil Básico
- [ ] Manual de usuario y manual técnico
- [ ] Reporte de evaluación de una organización de ejemplo, generado por el sistema
- [ ] Presentación y demo de 10 minutos

**Rúbrica (pesos de la guía)**

| Criterio | Peso | Dueños |
| --- | --- | --- |
| Biblioteca y fichas de normas (M1, M2) | 20 % | Julio + autores de normas |
| Acceso a documentos (M3) | 10 % | Julio |
| Listas de verificación (M4) | 20 % | Andrés |
| Estado y tablero (M5) | 15 % | Andrés |
| Reportes y administración (M6, M7) | 10 % | Jordy, Ricardo |
| Calidad técnica | 10 % | Todos (CI, capas, README) |
| Evidencias ISO/IEC | 10 % | Jordy + todos |
| Presentación | 5 % | Todos |

## 10. Integridad académica

- Paráfrasis propia y cita APA 7 en todo el contenido sobre normas.
- No se suben documentos ISO de pago.
- El uso de IA se declara en [declaracion-ia.md](docs/informe/declaracion-ia.md).
- Cada integrante demuestra su aporte con commits y con su participación en la exposición.
