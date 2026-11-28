# ADR 0002 · Reglas del cálculo de cumplimiento

- **Estado:** propuesto (decisión del CL simulado en el acta de arranque) · **Autor:** Andrés

Cumplimiento (%) = (C + 0,5·P) / (T − NA) × 100 (sección 4.5 de la guía).

| Caso no definido por la guía | Decisión |
| --- | --- |
| Sin respuestas | 0 %, «No iniciado» |
| T − NA = 0 (todo NA) | Sin porcentaje, «No aplica»; se excluye de promedios |
| Evaluado con 0 % (todo NC) | «En inicio» |
| Ítems sin responder | Cuentan en T (equivalen a NC) |
| Redondeo | Intervalos semiabiertos: [0,40) En inicio · [40,80) En progreso · [80,100) Casi conforme · 100 Conforme; se muestra con 1 decimal |
