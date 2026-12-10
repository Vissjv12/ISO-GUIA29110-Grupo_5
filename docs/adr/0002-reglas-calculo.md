# ADR 0002 · Reglas del cálculo de cumplimiento

- **Estado:** aceptado por el CL el 2026-12-05; pendiente de integración y revisión del equipo · **Autor:** Andrés · **Actualizado:** 2026-12-05
- **Cambios respecto a la versión anterior:** se agregan la regla de agregación por norma, proceso y organización (§4),
  la presentación truncada del porcentaje (§5) y la representación de «No aplica» (§6). Responden al punto 4.4 del
  E00 y a la revisión de Ricardo (LT) del 2026-12-01 sobre M6.

## Contexto
RF-09 pide el porcentaje de cumplimiento por norma, proceso y organización, y RF-10 el estado de aplicación de la
Tabla 4. La guía define la fórmula (sección 4.5) y los estados, pero no los casos límite, la agregación ni cómo se
muestra el valor. Este ADR fija esas reglas para que el tablero (M5), el reporte (M6) y las pruebas usen todos lo
mismo. Se implementan en `backend/app/services/cumplimiento.py` y se verifican con los casos CP-CALC de
`docs/pruebas/casos.md`.

## Decisión

### 1. Fórmula
Cumplimiento (%) = (C + 0,5·P) / (T − NA) × 100

- C, P, NC y NA son los ítems marcados con ese valor.
- T es el total de ítems de la lista, estén respondidos o no.
- Un ítem sin responder cuenta en T y equivale a NC.

### 2. Estado de aplicación
Las condiciones se evalúan en este orden y se aplica la primera que se cumpla.

| Orden | Condición | Porcentaje | Estado |
| --- | --- | --- | --- |
| 1 | Ningún ítem tiene respuesta (ni siquiera NA) | 0 | No iniciado |
| 2 | T − NA = 0 (todos los ítems son NA) | Sin porcentaje | No aplica |
| 3 | Porcentaje exacto en [0 ; 40) | Calculado | En inicio |
| 4 | Porcentaje exacto en [40 ; 80) | Calculado | En progreso |
| 5 | Porcentaje exacto en [80 ; 100) | Calculado | Casi conforme |
| 6 | Porcentaje exacto igual a 100 | 100 | Conforme |

### 3. Casos que la guía no define

| Caso | Decisión |
| --- | --- |
| Sin respuestas | 0 %, «No iniciado» |
| T − NA = 0 (todo NA) | Sin porcentaje, «No aplica»; se excluye de promedios |
| Evaluado con 0 % (todo NC) | «En inicio» |
| Ítems sin responder | Cuentan en T (equivalen a NC) |
| Solo hay respuestas NA y el resto está sin responder | 0 %, «En inicio»: hay respuestas, y los ítems pendientes equivalen a NC |
| Un valor distinto de C, P, NC o NA | Error de validación; no se interpreta |

### 4. Agregación por nivel
Esta regla es nueva. La guía no dice cómo pasar del porcentaje de una norma al de la organización.

| Nivel | Regla |
| --- | --- |
| Proceso o apartado | La misma fórmula sobre los ítems del apartado |
| Norma | La misma fórmula sobre **todos** los ítems de la norma. Pondera por ítem, no promedia apartados, y así coincide con los conteos C/P/NC/NA que ve el evaluador |
| Organización | **Promedio simple** de los porcentajes exactos de las normas evaluadas. Una norma «No aplica» se excluye; una «No iniciado» cuenta como 0 |
| Organización sin normas evaluadas | 0 %, «No iniciado» |
| Organización con todas sus normas «No aplica» | Sin porcentaje, «No aplica» |
| Norma evaluada varias veces | De cada norma cuenta su **evaluación más reciente**, por fecha y, si empatan, por `id` mayor. Es la regla que implementa `GET /organizaciones/{id}/resumen`; **aprobada por el CL el 2026-12-07**, incluso si está vacía (CP-M5-07). Las evaluaciones anteriores siguen en el historial (RF-14) |

El estado de la organización se clasifica con el promedio exacto, con la misma tabla del §2. Es «No iniciado»
solo si ninguna de las normas promediadas (las que no son «No aplica») tiene respuestas.

*Alternativa descartada:* sumar los ítems de todas las normas y aplicar la fórmula una sola vez. Una norma con
muchos ítems, como 29110-5-1-2, dominaría el resultado y una norma corta casi no pesaría. Con el promedio simple,
cada norma evaluada vale lo mismo.

### 5. Redondeo y presentación
- El **estado se calcula con el valor exacto**, sin redondear. El cálculo usa fracciones (`Fraction`) y no
  `float`, para que los límites 40, 80 y 100 no se muevan por errores de coma flotante (por ejemplo,
  `0,29 × 100` da `28,999…` con `float`).
- El **porcentaje que entregan la función y la API se trunca a un decimal**; no se redondea. Así 39,96 se entrega
  como 39,9 y 99,95 como 99,9.
- Tablero (M5) y reporte (M6) **muestran ese valor tal cual**, con un decimal. No lo recalculan ni lo vuelven a
  redondear. Con esto «En inicio» nunca aparece junto a «40,0 %», y «100,0 %» solo aparece si es exactamente 100.

### 6. Representación de «No aplica»
El porcentaje es `null` (`None` en Python) y el estado es «No aplica». Nunca se usa 0 para este caso.
Tablero y reporte muestran «—» en lugar del porcentaje, y el valor no entra en promedios ni en gráficos.

## Contrato de la función
```python
calcular_cumplimiento(valores: Sequence[str | None]) -> ResultadoCumplimiento
calcular_cumplimiento_organizacion(listas_por_norma: Sequence[Sequence[str | None]]) -> ResultadoCumplimiento
```

- `valores` trae un elemento por ítem de la lista: `"C"`, `"P"`, `"NC"`, `"NA"` o `None` si no se respondió. Su
  longitud es T.
- `listas_por_norma` trae una lista de valores por cada norma evaluada de la organización.
- `ResultadoCumplimiento` tiene `porcentaje` (`float` truncado a un decimal, o `None`), `estado` y los conteos
  `c`, `p`, `nc`, `na` y `sin_responder`. En el nivel organización, los conteos suman los de todas las normas.
- Los estados válidos son: «No iniciado», «En inicio», «En progreso», «Casi conforme», «Conforme» y «No aplica».

## Casos de prueba
CP-CALC-01 a CP-CALC-07 cubren la fórmula y los estados. CP-CALC-08 a CP-CALC-21 cubren los límites de los
estados, el truncado, la exactitud de la fracción, los casos del §3 y la agregación del §4. Están en
`docs/pruebas/casos.md` y se automatizan en `backend/tests/test_cumplimiento.py`.

## Consecuencias
- M5 y M6 consumen el resultado sin recalcular. M6 debe admitir `porcentaje = None` (hoy falla con `TypeError`) y su
  dato de ejemplo debe ser coherente con la fórmula; Jordy lo corrige en `feature/m6-reportes`.
- El resumen de una evaluación (`GET /evaluaciones/{id}/resumen`) entrega el porcentaje ya truncado y el estado.
- Si el CL cambia un umbral o una regla, se cambian las constantes del servicio y los casos de prueba. Tablero y
  reporte no cambian.

## Decisión del CL (simulado)
Ricardo, como CL (simulado), aprueba el 2026-12-05 el promedio simple por organización, el cálculo exacto,
el truncado a un decimal y «No aplica» con porcentaje nulo, presentado como «—» en tablero y PDF.
Evidencia: respuesta expresa en el chat de trabajo: «Sí, apruebo esas reglas del ADR 0002».
La presentación de M6 debe alinearse con «—»; su implementación actual muestra «No aplica» y requiere ajuste
por Jordy. El estado sigue siendo «No aplica». Esta decisión no valida E05/E06 ni aprueba código o PR ajenos.

Base revisada: propuesta de Andrés del PR #5, commit d6fb784. La decisión se entrega en el PR de diseño
de Ricardo para incorporarla al PR #5 al resolver sus conflictos, conservando los casos CP-CALC del autor.


## Decisión complementaria del CL, 2026-12-07

Apruebo seleccionar la última evaluación de cada norma por fecha e id, aunque no tenga respuestas.
En ese caso aporta 0/No iniciado y conserva anteriores en historial. Evidencia: aprobación expresa de Ricardo
en el chat, registrada en docs/requisitos/decisiones-cl-2026-12-07.md.
