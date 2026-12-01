# Jordy (GP): revisión de ramas, concordancia e integración

Fecha: 2026-11-30 (D1). Estado: propuesta del GP para revisar en los PR. No reemplaza las decisiones de cada dueño.

## 1. Estado del repositorio (consultado el 2026-11-30)

| Rama | Último commit | Contenido |
| --- | --- | --- |
| `main`, `develop` | `af27e00` | Esqueleto del proyecto. Sin código de backend ni de frontend |
| `docs/ricardo-arranque` | `3d422d7` | E01 v0.2 (Enunciado v0), motivos del ADR 0001, criterios de RF-15 y RF-16, coordinación de Ricardo |
| `feature/m1-m3-biblioteca` | `7f595e4` | Fichas JSON de 29110-1-1, 1-2, 2-1 y 4-1; mocks de M1; criterios de M1–M3 en E05; casos CP-M1 a CP-M4 |
| `docs/jordy-arranque` (esta) | — | E00, E02 v0.2, esquema v1.0, plantilla y conversor de fichas, 4 fichas, ADR 0003, casos de M6 |

## 2. Comparación y decisión por tema

| Tema | Lo que hay | Más coherente con la guía | Decisión |
| --- | --- | --- | --- |
| Enunciado (E01) | Solo Ricardo | — | Se mantiene el de Ricardo. Jordy lo revisa en su PR y registra las observaciones en E01 §8 (H1, D2) |
| Calendario y horas | E01 §7.1 los deja al GP; E02 v0.2 los define | E02 v0.2 (Tabla 8 comprimida a 2 semanas; 2–4 h/día del acuerdo 8) | Se usa el E02 v0.2. Equivalencia de «semanas» en el README §2 |
| M6 | E01: PDF como propuesta inicial; E02: solo PDF | Ambos (RF-13 y Tabla 9 aceptan uno de los dos formatos) | Solo PDF. ADR 0003 actualizado |
| RF-16 (familia activa) | E01 y E05 de Ricardo | Hace verificable la sección 4.1 | Se agregó a la tarea T-R05 del E02 |
| Esquema de fichas | Esquema viejo (Julio) frente a v1.0 (acuerdo 5 del E00) | v1.0: exige los campos de M2 que Julio y Ricardo señalaron como faltantes, más la verificación del enlace (4.7) y el tipo de lista (sección 6) | Se usa el v1.0. Por la observación de Ricardo, `grupo` es texto libre (sección 4.1), con las etiquetas que ya usa Julio |
| Fichas de normas | Julio: formato viejo; Jordy: v1.0 | v1.0: cita APA dentro de la introducción (sección 5), roles con siglas (Tabla 7), ítems afirmativos (Tabla 7), APA con letras ISO/IEC (2024a)/(2024b) (sección 11) | Julio migra sus 4 fichas con la plantilla y el conversor. Su contenido se conserva |
| Contrato de API | `openapi.yaml` (Ricardo y Andrés) y propuesta de Ricardo §3 | — | No se modifica. M6 usa la ruta ya prevista `/evaluaciones/{id}/reporte` y la convención de errores de Ricardo |

## 3. Ajustes hechos en esta rama para que todo concuerde

| Archivo | Ajuste | Motivo |
| --- | --- | --- |
| `contenido/schema/norma.schema.json` | v1.0; `grupo` como texto libre | Acuerdo 5 del E00; sección 4.1; observación de Ricardo |
| `scripts/fichas/ficha_md_a_json.py`, `docs/fuentes/_plantilla-ficha.md` | Conversor y plantilla | Que las 14 fichas tengan la misma forma y se validen igual |
| `docs/gestion/actas/E00-acta-arranque.md` | Acuerdos 5, 8 y 9 (Enunciado entregado por Ricardo) | Reunión del 2026-11-30 |
| `docs/gestion/02-plan-proyecto.md` | v0.2: fechas reales, horas de los 4, dependencias, RF-16 | Acuerdo 8; E01 §7.1 |
| `docs/adr/0003-librerias-reportes.md` | Solo PDF, contrato y contenido mínimo del reporte | E01 §3 y E02 §5.4 |
| `docs/requisitos/especificacion.md` | Criterio de aceptación de RF-13 (solo esa fila) | Julio asignó RF-13 a Jordy en E05 |
| `docs/pruebas/casos.md`, `trazabilidad.md` | CP-M6-01 a 03 y fila de RF-13 | Definición de Hecho (CONTRIBUTING) |
| `README.md` | Equivalencia «semana → días» | Las guías decían «Sem. 3» y el plazo es de 2 semanas |
| `equipo/jordy/*` | Guía, bitácora y este documento | Evidencia del aporte individual |

Archivos ajenos tocados (CONTRIBUTING: su dueño revisa el PR): el esquema (Julio), `especificacion.md` (Julio;
solo la fila de RF-13), `casos.md` y `trazabilidad.md` (Andrés; solo filas de M6).

## 4. Qué necesita cada integrante

| Integrante | Pedido | Para cuándo |
| --- | --- | --- |
| Julio | Revisar el esquema v1.0 en este PR. Migrar sus 4 fichas a la plantilla: citas en la introducción, ISO/IEC (2024a)/(2024b), roles con siglas, fecha de verificación del enlace. En el mock, usar `titulo_resumido` en el índice | D2 (esquema), D5 (fichas) |
| Ricardo | Revisar ADR 0003 y la librería ReportLab (como LT). Abrir el PR de `docs/ricardo-arranque` para la revisión del E01 | D2 |
| Andrés | Revisar CP-M6-01 a 03. Confirmar la forma de `GET /evaluaciones/{id}/resumen` (propuesta en §5.3) | D3 |
| Todos | Corregir su estimación en el E02 por PR. Usar el conversor y `--validar` antes de cada PR de normas | D3 |

## 5. Base para programar

### 5.1 Orden de integración a `develop`

1. **`docs/jordy-arranque`** (esta rama): primero, porque el esquema lo usan todos. Revisa Julio (dueño del
   esquema) o Ricardo.
2. **`docs/ricardo-arranque`**: E01 v0.2 con la revisión del GP en §8 → H1 (D2).
3. **`feature/m1-m3-biblioteca`**: cuando Julio migre sus fichas al v1.0.

Único conflicto previsto: las tres ramas agregan filas al final de `docs/informe/declaracion-ia.md`. Se resuelve
conservando todas las filas en orden de fecha. `especificacion.md` y `casos.md` se combinan sin conflicto porque
cada rama edita filas distintas.

### 5.2 Rama de código del GP

- Rama: `feature/m6-reportes`, creada desde `develop` **después** de fusionar esta rama.
- Si `develop` aún no tiene el esqueleto del backend (rama `feature/core-db` de Ricardo), M6 empieza igual. El
  servicio es una función pura de Python que se prueba con Pytest, sin FastAPI.
- Cuando el esqueleto llegue a `develop`, se actualiza la rama (`git merge develop`) y se conecta la ruta.

| Paso | Qué | Archivo | Depende de |
| --- | --- | --- | --- |
| 1 | Datos simulados de una evaluación (§5.3) | `backend/tests/datos/evaluacion_ejemplo.json` | — |
| 2 | Pruebas primero: CP-M6-01 y CP-M6-02 sobre el servicio | `backend/tests/test_reportes.py` | Paso 1 |
| 3 | Servicio `generar_reporte_pdf(resumen) -> bytes` con ReportLab | `backend/app/services/reportes.py` | Paso 2 |
| 4 | Ruta `GET /evaluaciones/{id}/reporte` y CP-M6-03 (401 y 404) | Router de evaluaciones | Esqueleto de Ricardo; resumen de Andrés |
| 5 | Botón «Exportar PDF» en el tablero de M5 | `frontend/src/modules/reportes` | Pantalla de Andrés |
| 6 | Manual de usuario §5, trazabilidad y resultados (E14) | `docs/` | Pasos 2–5 |

### 5.3 Forma propuesta del resumen de una evaluación (para acordar con Andrés)

M6 no recalcula: muestra lo que entrega el cálculo (ADR 0002). Basada en las entidades Evaluación, Respuesta y
Evidencia de la Tabla 5:

```json
{
  "evaluacion": {"id": 1, "fecha": "2026-12-09", "evaluador": "Andrés"},
  "organizacion": {"nombre": "Organización de ejemplo", "numero_personas": 4, "perfil_objetivo": "Básico"},
  "norma": {"codigo": "29110-5-4", "titulo_resumido": "Guía de desarrollo ágil"},
  "porcentaje": 75.0,
  "estado": "En progreso",
  "apartados": [
    {"codigo": "E1", "nombre": "Reunión de visión del proyecto", "porcentaje": 100.0,
     "items": [{"codigo": "TE.PM.1.1", "enunciado": "...", "valor": "C", "responsable": "...", "fecha": "2026-12-09",
                "observacion": "", "evidencias": 1}]}
  ],
  "brechas": [{"item": "TE.PM.2.3", "valor": "NC", "accion_mejora": "..."}]
}
```

Si Andrés define otra forma en `openapi.yaml`, M6 se adapta. Este bloque es solo un punto de partida.

## 6. Lista antes de abrir cada PR (plantilla de `.github`)

- `python scripts/fichas/ficha_md_a_json.py --validar` sin errores (si el PR toca normas).
- Requisitos, casos y trazabilidad actualizados (si agrega funcionalidad).
- Fila en `docs/informe/declaracion-ia.md` si se usó IA.
- Revisa una persona distinta al autor.
