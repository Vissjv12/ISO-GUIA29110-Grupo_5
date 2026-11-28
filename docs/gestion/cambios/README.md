# Gestión de cambios (E12) — procedimiento

Estados (GP.3): **propuesta → evaluada → aceptada / rechazada → implementada → verificada → cerrada**.

1. **Propuesta:** el CL (Ricardo) abre una issue con la plantilla «Solicitud de cambio» y crea `SC-NN.md`
   desde `_plantilla-SC.md`.
2. **Evaluación:** Jordy (GP) + dueño del módulo completan el impacto (alcance, horas, calendario, riesgos,
   requisitos y pruebas afectadas).
3. **Decisión:** reunión con acta; el CL acepta o rechaza y firma en la SC.
4. **Implementación:** el dueño del módulo (nunca el CL) trabaja en `change/SC-NN-tema`; el PR referencia la
   SC y actualiza requisitos, trazabilidad y pruebas.
5. **Verificación:** Andrés ejecuta las pruebas afectadas y las registra en el informe de pruebas.
6. **Cierre:** Jordy actualiza `registro-cambios.md`, el plan y el reporte de avance.

Cambios simulados previstos: **SC-01** (filtro y exportación de brechas, se acepta) y **SC-02**
(login con Google, se rechaza por alcance). Ambos se identifican como simulados.
