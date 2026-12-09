# Decisiones del 8 de diciembre · Ricardo, CL simulado

Fuente de las decisiones: aprobaciones expresas en el chat del 2026-12-08.
Base revisada: develop `e0c790f`; E05 v0.5. No se cambia esa línea base antes de E06.

## Ediciones 2025 · PR #53

Apruebo usar ISO/IEC 29110-5-1-1:2025 y 29110-5-1-2:2025 en las dos fichas de Andrés.
Comprobé que ISO las publica con precio CHF 0 y que sustituyen los TR retirados de 2012 y 2011:
[Entrada](https://www.iso.org/standard/85420.html) y [Básico](https://www.iso.org/standard/82669.html).
Conservamos la explicación del reemplazo frente a la Tabla 6 y los códigos oficiales completos.
Mi aprobación de edición no equivale al cotejo completo CP-CONT-01 contra todas las tareas normativas.

## C sin evidencia · opción B1

Apruebo un aviso en el tablero que permita identificar los ítems marcados C sin evidencias registradas.
El porcentaje y el estado siguen usando ADR 0002: el aviso no resta puntos, no impide marcar C y no
convierte el porcentaje en una certificación. No se añaden campos al contrato API ni al PDF (B2 fuera
de alcance). Andrés implementa el aviso en otro PR; QA y un revisor distinto verifican el resultado.
El aviso usa los datos de evidencia disponibles y debe poder desaparecer al adjuntar una evidencia y
actualizar. Comprobar cero, uno y varios C sin evidencia y porcentaje idéntico antes/después.
Quedan pendientes implementación, prueba CP-M5-13 actualizada y revisión documental en E05 posterior.

## SC-03 · alcance acotado

Apruebo el acceso directo «Evaluar esta norma» desde la ficha y la coherencia visual entre Biblioteca,
Evaluaciones, Tablero y Administración, conservando etiquetas, confirmaciones, permisos, API y cálculo.
Para una evaluación inequívoca ya preparada: primer clic abre la lista y segundo clic marca el ítem.
Si falta elegir organización/evaluación, se mantiene el flujo guiado. Consultor conserva solo lectura.
Julio implementa en un PR separado. No implemento como autor el cambio que solicito como CL.
Detalle y condiciones de verificación en [decisión SC-03](../gestion/cambios/SC-03-decision-cl.md).

## E06 y entrega

Confirmé la sesión del 8-dic, 20:00–21:00 Ecuador. Estas decisiones son antecedentes para E06;
la validación documental y las acciones se registran en E06.
Julio presenta E05 v0.5 con commit y recoge el resultado; RF-08, RF-09, B1 y SC-03 se incorporan
luego en la versión revisada, con nueva verificación de Andrés.

Solo autorizo estudiar hosting gratuito; no hay cuenta definida ni contratación ni URL desplegada.
El instalador sigue como alternativa y RNF-06 exige una prueba real en otro equipo.

### Dictamen posterior del CL

Valido E05 v0.5 con observaciones: RF-08, redacción RF-09, verificación B1/SC-03, contraste de
módulos afectados y RNF-06. Aprobé expresamente este dictamen en el chat del 8-dic.
Julio consolida el resultado en E06 y la versión posterior de E05; Andrés verifica los ajustes.
[E06](validacion.md) registra línea base, decisión y responsables. La aceptación del producto E20 sigue pendiente.
