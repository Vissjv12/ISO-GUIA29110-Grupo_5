# E09a · Plan de pruebas

| Campo | Valor |
| --- | --- |
| ID | E09a |
| Versión | 0.3 |
| Elabora | Andrés (QA) |
| Revisa | Cada dueño de módulo |
| Aprueba | Jordy (GP) |
| Estado | Borrador |
| Fecha | 2026-12-09 |
| Base en la guía | Tabla 7 (IS: casos y procedimientos de prueba); sección 4.8 (pruebas automatizadas) |

**Historial de versiones**

| Versión | Fecha | Autor | Cambio |
| --- | --- | --- | --- |
| 0.1 | 2026-11-28 | Equipo | Plantilla inicial del repositorio |
| 0.2 | 2026-12-02 | Andrés | Plan completo: niveles con estado actual, datos, entorno, procedimiento, criterios, defectos, cronograma y riesgos |
| 0.3 | 2026-12-09 | Andrés | Se retira Playwright (AC-04): los E2E se ejecutan a mano en el navegador, con registro. CP-E2E-01 a CP-E2E-03 ejecutados el 2026-12-09 |

---

## 1. Objetivo y alcance
Verificar RF-01…RF-16 y RNF-01…RNF-07, con énfasis en el cálculo de cumplimiento y estados (RF-09, RF-10).

**Dentro del alcance:** servicios y API del backend, módulos del frontend, validez del contenido de las 14 normas,
control de acceso por rol, rendimiento de ficha y lista, y el flujo completo de una evaluación.

**Fuera del alcance:** pruebas de carga con muchos usuarios, pruebas de penetración y compatibilidad con navegadores
distintos del de referencia. Navegador y equipo de laboratorio de referencia: [PENDIENTE: confirmar con el equipo].

## 2. Documentos relacionados
- Casos y procedimientos: [casos.md](casos.md) (E09b). Trazabilidad: [trazabilidad.md](trazabilidad.md) (E08).
- Reglas del cálculo: [ADR 0002](../adr/0002-reglas-calculo.md). Contrato de la API: [openapi.yaml](../api/openapi.yaml).
- Requisitos y criterios de aceptación: [especificacion.md](../requisitos/especificacion.md) (E05) y E01 §7.

## 3. Niveles de prueba
El estado es el del 2026-12-02. «Sin fusionar» significa que el trabajo existe en una rama o PR y aún no está en `develop`.

| Nivel | Qué | Herramienta | Responsable | Casos | Estado hoy |
| --- | --- | --- | --- | --- | --- |
| Estático | Linter y revisión de PR | ruff, ESLint | Todos | — | Revisión de PR en uso. Linter y CI: pendientes |
| Unitaria (backend) | Cálculo, estados, valores límite y agregación | Pytest, cobertura ≥ 80 % en `services/` | Andrés | `CP-CALC` | 22 pruebas y 100 % de cobertura en `cumplimiento.py` (PR 6, sin fusionar) |
| Unitaria de interfaz | Componentes de cada módulo | Vitest | Julio y Andrés | `CP-M1`…`CP-M3`, `CP-M5` | No iniciado: no existe el proyecto de frontend |
| Integración | API con base de datos | Pytest con `TestClient` | Dueño de cada ruta | `CP-EVAL`, `CP-M5`, `CP-M6`, `CP-SEG`, `CP-FAM` | No iniciado: el backend de datos y la API no existen |
| Sistema (E2E) | Flujos completos de punta a punta | Manual en el navegador, con registro (AC-04: se retiró Playwright) | Andrés | `CP-E2E-01` a `03` | Ejecutado el 2026-12-09 y aprobado ([registro](resultados/2026-12-09-e2e-manual.md)) |
| Seguridad | Hash de contraseña y 401/403 por rol | Pytest y E2E | Ricardo; Andrés en sus rutas | `CP-SEG`, `CP-EVAL-11`, `CP-E2E-03` | No iniciado |
| No funcional | RNF-01 (clics), RNF-04 (tiempos), RNF-07 (accesibilidad) | Conteo, Lighthouse o herramientas del navegador, axe | Julio (RNF-01, RNF-07); Andrés (RNF-04) | `CP-M4-01`, `CP-M1-03`, `CP-RNF-04` | Escritos; sin ejecutar |
| Persistencia | RNF-02: las evaluaciones sobreviven a un reinicio | Pytest | Ricardo y Andrés | `CP-EVAL-12` | No iniciado |
| Contenido | Las 14 fichas cumplen el esquema v1.0, con al menos 5 ítems | `scripts/fichas/ficha_md_a_json.py --validar` | Cada autor de normas; Andrés comprueba | `CP-CONT-01` | La herramienta existe; faltan fichas de otros autores |
| Enlaces | RF-04: los enlaces oficiales responden | `scripts/verificar_enlaces.py` | Julio | `CP-M3-01` | Script pendiente. ISO responde HTTP 403 a las comprobaciones automáticas: se verifica a mano, con captura |
| Portabilidad | RNF-06: se instala en otro equipo con el manual técnico | Manual técnico | Jordy | — | No iniciado: depende del despliegue |
| Aceptación | Recorrido de los RF con el CL | Criterios de E01 §7 | Ricardo (CL) | — | Al cierre (E20) |

**Prefijos de los casos.** `CP-CALC` cálculo · `CP-EVAL` evaluaciones y checklist (M4) · `CP-M5` resumen y tablero ·
`CP-RNF-04` rendimiento · `CP-E2E` flujos completos · `CP-CONT` contenido · `CP-FAM`, `CP-SEG`, `CP-M6` y `CP-M1`…`CP-M3`
de sus dueños. `CP-M4-01` es de Julio (usabilidad, RNF-01), por eso los casos de evaluaciones usan `CP-EVAL`.

## 4. Técnicas de diseño
- **Particiones de equivalencia:** valores de ítem válidos (C, P, NC, NA, sin responder) frente a inválidos; roles
  administrador, evaluador, consultor y sin sesión; recurso existente frente a inexistente.
- **Valores límite del porcentaje** (ADR 0002): 0; 39,9; 39,95; 40; 79,95; 80; 99,95; 100; todo NA; sin respuestas;
  solo NA respondido con el resto pendiente.
- **Tabla de decisión de roles:** cada operación de escritura se prueba con administrador y evaluador (permitida),
  consultor (403) y sin sesión (401); las lecturas se prueban con los tres roles.
- **Pruebas primero** en el cálculo: los casos `CP-CALC` se escribieron en rojo antes de implementar la función.
- **Contraste independiente:** el cálculo se comparó con aritmética `Decimal` en 5000 listas al azar (una sola vez, fuera
  del repositorio).

## 5. Datos de prueba
- **Listas sintéticas de ítems** (C, P, NC, NA y sin responder) generadas en la propia prueba, sin base de datos.
- **Organización de ejemplo:** SoftAndes S.A.S., equipo de 4 personas, perfil Básico (E01 §1). Es un escenario ficticio
  de demostración; no representa una evaluación real y sus resultados no se inventan: salen de las respuestas cargadas.
- **Normas:** las fichas JSON de `contenido/normas/`. Para las pruebas rápidas se usa una norma de ejemplo con pocos ítems;
  para rendimiento se usa la de más ítems, 29110-5-1-2.
- **Usuarios por rol** (administrador, evaluador, consultor) creados por las propias pruebas con contraseñas de prueba.
  El usuario de prueba del docente se entrega por Moodle, nunca en el repositorio.

## 6. Entorno y procedimiento de ejecución
Backend, desde la carpeta `backend/`:

```
python -m venv .venv
.venv\Scripts\Activate.ps1          # en macOS o Linux: source .venv/bin/activate
pip install -r requirements.txt     # el archivo está en la rama feature/m6-reportes; si falta: pip install "pytest>=8,<9"
python -m pytest -q                 # todas las pruebas
python -m pytest -q --cov=app/services --cov-report=term-missing   # con cobertura (requiere pytest-cov)
```

Contenido de normas, desde la raíz del repositorio: `python scripts/fichas/ficha_md_a_json.py --validar`.

Frontend: `npm test` (pruebas de Node) y `npm run build`, desde `frontend/`. E2E: manual en el navegador, sin Playwright (AC-04); el procedimiento y los resultados están en `docs/pruebas/resultados/2026-12-09-e2e-manual.md`.
Versiones de Python y Node de referencia: [PENDIENTE: ADR 0001 y manual técnico].

Registro de cada ejecución en `docs/pruebas/resultados/` (E14): fecha, commit, quién ejecutó, casos ejecutados,
aprobados y fallidos, y enlace al registro. Cada dueño actualiza las columnas «Resultado» y «Evidencia» de la trazabilidad
para sus requisitos; Andrés consolida los resultados y redacta el informe (E15).

## 7. Criterios de entrada y salida
- **Entrada:** el requisito tiene criterio de aceptación en E05, su caso está escrito en E09b y tiene fila en la
  trazabilidad.
- **Salida de una tarea (Definición de Hecho):** pruebas automatizadas en verde, caso documentado, trazabilidad
  actualizada y revisión de otra persona.
- **Salida de H3 (M1–M5 integrados):** 100 % de los casos de prioridad alta aprobados; ningún defecto de severidad alta
  abierto; cobertura de `services/` ≥ 80 %; las 14 normas válidas con `--validar`.
- **Prioridad de los casos:** hereda la del requisito en E05. Alta: RF-01, RF-02, RF-04, RF-05, RF-06, RF-07, RF-09,
  RF-10, RF-11 y RF-16. Media: RF-03, RF-08, RF-12, RF-13, RF-14 y RF-15.

## 8. Gestión de defectos
Cada defecto es un issue con la plantilla «Defecto» (`.github/ISSUE_TEMPLATE/defecto.md`) y la etiqueta `bug`: caso de
prueba, severidad, pasos para reproducir y resultado esperado frente al obtenido.

| Severidad | Criterio |
| --- | --- |
| Alta | Impide un requisito de prioridad alta, da un porcentaje o estado incorrecto, o falla el control de acceso (401 o 403) |
| Media | Afecta un requisito de prioridad media, o hay una forma de evitarlo sin perder datos |
| Baja | Redacción, formato o detalle visual sin efecto en el resultado |

Flujo: se abre el issue enlazado al caso; lo toma el dueño del módulo; se corrige con una prueba de regresión y se enlaza al
PR; se cierra cuando el caso pasa. El reporte de avance (E10) informa los defectos abiertos por severidad.

## 9. Cronograma
Basado en las fechas del E02 v0.2.

| Día | Fecha | Pruebas |
| --- | --- | --- |
| D3 | mié 02-dic | Plan y casos escritos (este documento). Cálculo en PR 6 |
| D4–D7 | 03 a 08-dic | Pruebas unitarias y de integración de cada módulo a medida que se construye; E2E mínimo del flujo SoftAndes |
| D7 | mar 08-dic | H3: integración M1–M5 en verde |
| D8 | mié 09-dic | Congelamiento: solo se corrigen defectos. Rendimiento (RNF-04) y seguridad |
| D8–D9 | 09 y 10-dic | Pruebas de integración completas, E2E, informe de pruebas (E15). RNF-06 en otro equipo (Jordy) |
| D10 | vie 11-dic | Aceptación con el CL |

## 10. Métricas
- Casos ejecutados, aprobados y fallidos (por nivel y en total).
- Defectos abiertos y cerrados por severidad.
- Cobertura de `services/` (meta ≥ 80 %).
- Cobertura de requisitos: RF y RNF con al menos un caso, sobre 23 (16 RF y 7 RNF).
- Tiempos medidos de ficha, lista y tablero (RNF-04, meta < 2 s).

## 11. Riesgos de las pruebas

| Riesgo | Efecto | Mitigación |
| --- | --- | --- |
| El backend de datos y la API no existen y H3 es el D7 (E02 R2) | Integración y E2E llegan tarde | Probar primero el cálculo y la API de M4 y M5; E2E mínimo con un solo flujo; recortar E2E antes que unitarias |
| No hay CI | Nadie ve las pruebas en rojo al revisar un PR | Configurar GitHub Actions con Pytest y linter; hasta entonces, cada autor adjunta la salida de sus pruebas |
| ISO bloquea las comprobaciones automáticas de enlaces (HTTP 403) | RF-04 no se puede verificar solo con un script | Verificación manual con captura y fecha, como indica la plantilla de fichas |
| Playwright exige instalar navegadores y puede fallar en otro equipo (E02 R5, R10) | RNF-06 y los E2E dependen de eso | Documentarlo en el manual técnico y probar la instalación en limpio el D9. **Riesgo cerrado el 2026-12-09:** se retiró Playwright (AC-04) y los E2E se hacen a mano |
| Los casos de rutas nuevas dependen de un contrato aún sin revisar | Si el contrato cambia, hay que reescribir casos | Los casos `CP-M5-06` a `CP-M5-10` usan rutas propuestas y están marcados; se ajustan al aprobar el contrato |
