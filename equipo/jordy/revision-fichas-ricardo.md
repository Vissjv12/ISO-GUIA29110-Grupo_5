# Revisión cruzada de fichas · Normas de Ricardo (T-G10)

| Campo | Valor |
| --- | --- |
| Tarea del plan | T-G10 (revisión cruzada de normas) |
| Autor de las fichas | Ricardo (T-R04, PR #45) |
| Revisor | Jordy (GP) |
| Fecha | 2026-12-08 |
| Alcance | `29110-5-1-3`, `29110-5-1-4`, `29110-5-6-1`, `29110-5-6-2` (`docs/fuentes/` y `contenido/normas/`) |
| Dictamen | **Aprobadas con observaciones menores de forma** (aptas para catálogo; no bloquean la entrega) |

---

## 1. Matriz de comprobación

| Criterio | `29110-5-1-3` | `29110-5-1-4` | `29110-5-6-1` | `29110-5-6-2` |
| --- | :---: | :---: | :---: | :---: |
| Esquema JSON v1.0 (`ficha_md_a_json.py --validar`) | Cumple (0 errores) | Cumple (0 errores) | Cumple (0 errores) | Cumple (0 errores) |
| Coincidencia con Tabla 6 (edición, grupo, propósito) | Cumple (2017, Guías) | Cumple (2018, Guías) | Cumple (2015, Guías) | Cumple (2014, Guías) |
| Paráfrasis propia sin copia textual de ISO | Cumple | Cumple | Cumple | Cumple |
| Cita en texto y referencia APA 7 con URL oficial | Cumple (con obs. O-1) | Cumple (con obs. O-1) | Cumple (con obs. O-1) | Cumple (con obs. O-1) |
| Tipo de acceso verificado contra catálogo ISO | Cumple (`pago`, 204 CHF) | Cumple (`pago`, 227 CHF) | Cumple (`gratuito`, 0 CHF) | Cumple (`gratuito`, 0 CHF) |
| Lista de verificación ≥ 5 ítems con producto y rol | Cumple (6 ítems; obs. O-2) | Cumple (6 ítems) | Cumple (6 ítems; obs. O-3) | Cumple (6 ítems; obs. O-3) |

## 2. Observaciones menores (no bloqueantes)

| ID | Fichas afectadas | Hallazgo | Sugerencia |
| --- | --- | --- | --- |
| O-1 | Las 4 fichas (`§5`) | En la referencia APA 7 se colocó el título resumido en español (p. ej., *Perfil Intermedio*) en lugar del título oficial en inglés de ISO que ya consta en `§3`. | Opcional al cierre: reemplazar por el título oficial completo de ISO para máxima uniformidad con el resto de `docs/fuentes/`. |
| O-2 | `29110-5-1-3` (`R-5-1-3-6`) | Usa la sigla de rol `QA`, mientras la nota de la Tabla 7 de la guía usa `GP, LT, CL, AN, DIS, PR, ET`. | Opcional: cambiar `QA` por `LT` o `ET`, o documentar `QA` en el glosario. |
| O-3 | `29110-5-6-1`, `29110-5-6-2` y `Contenido principal` | En `5-6-1` y `5-6-2`, el apartado `SR` lleva la etiqueta «Ingeniería y adquisición» cuando en ingeniería de sistemas `SR` corresponde a *Realización de sistemas (System Realization)*. Además, algunos puntos de `Contenido principal` inician en minúscula. | Opcional: ajustar el nombre del apartado `SR` a «Realización de sistemas» y normalizar mayúsculas iniciales. |
| O-4 | Las 4 fichas (`§2`) | Queda marcada «Captura: pendiente» para la verificación visual del enlace en navegador. | Se atiende junto con la verificación final de enlaces de las 14 normas (`T-J08`, Julio). |

## 3. Conclusión

Las cuatro fichas respetan los derechos de autor de ISO/IEC, están redactadas con paráfrasis propia, cuentan con
enlaces oficiales contrastados con el catálogo público de ISO (coincidentes con `2026-12-07-enlaces-tabla-6.md`) y
pasan la validación automática del esquema v1.0 con 6 ítems verificables cada una. Se registran como **revisadas**
para `T-G10`.
