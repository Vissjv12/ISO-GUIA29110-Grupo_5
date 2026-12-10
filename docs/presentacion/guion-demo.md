# Guion de exposición y demo

Duración total de 10 minutos. Versión del 9 de diciembre de 2026.

## Antes de exponer

- Abrir `presentacion.html` y la aplicación en pestañas separadas. Usar la versión de integración disponible al momento del ensayo.
- Probar el inicio de sesión con cuentas de demostración de consultor, evaluador y administrador. El navegador debe tener acceso a la API. Evitar mostrar contraseñas en la pantalla compartida.
- Dejar una evaluación de prueba lista para editar. Abrir también el [PDF E19 de SoftAndes S.A.S.](../entrega/reporte-softandes-29110-5-1-2.pdf), generado sobre la norma 29110-5-1-2.
- Confirmar que la instancia de la demo carga las 14 fichas. Seleccionar previamente en Evaluaciones la organización de prueba y comprobar que tiene una evaluación para 29110-1-1.
- Si la aplicación no responde, continuar con las capturas del repositorio y aclarar que son el respaldo de una prueba previa.

| Tiempo | Expositor | Diapositivas | Acción |
| --- | --- | --- | --- |
| 0:00–2:00 | Jordy | 1–2 | Contexto, alcance y evidencias de GP/IS |
| 2:00–4:00 | Julio | 3 | Selector, buscador, mapa y enlace oficial |
| 4:00–7:00 | Andrés | 4 | Lista de verificación, tablero y PDF |
| 7:00–10:00 | Ricardo | 5–6 | Administración, arquitectura y cierre |

## 0:00–2:00 · Jordy

**0:00–0:40.** «ISO-Guía 29110 reúne las fichas de los documentos de la familia y permite aplicar listas de verificación a una organización. La demostración recorre la consulta de una ficha, una evaluación y la administración del contenido».

**0:40–2:00.** Abrir la diapositiva 2 y la [vista PDCA](../evidencias/estado-pdca.html). Mostrar E02 (Planificar), el PR #54 del filtro de brechas (Hacer), la repetición independiente de CP-M5-17 (Verificar) y el cierre de SC-01 (Actuar). Indicar que E06 v0.6 documenta la validación con observaciones de E05 v0.5.

## 2:00–4:00 · Julio

**2:00–2:35.** En Biblioteca, señalar el selector de familia. Si el catálogo de la demo tiene una segunda familia, cambiar a ella para mostrar el nuevo índice o el estado vacío, y volver a ISO/IEC 29110.

**2:35–3:20.** Buscar «visión» o «29110-1-1». Cambiar al mapa y abrir la ficha desde su grupo. Mostrar el dato de edición y el propósito de la parte.

**3:20–4:00.** Mostrar la etiqueta de acceso y el enlace al catálogo ISO. Con rol evaluador y la organización de prueba ya seleccionada, pulsar **Evaluar esta norma**. Entregar el turno a Andrés con la lista abierta.

## 4:00–7:00 · Andrés

**4:00–5:20.** Usar la lista que abrió Julio. Mostrar un ítem y guardar una respuesta, su responsable y, si está preparada, la evidencia de ejemplo. Usar preferentemente «Parcial» para mostrar una brecha comprensible.

**5:20–6:25.** En Tablero, identificar el estado, el avance por norma y la brecha que se generó. Explicar la fórmula con la diapositiva 4. Una respuesta parcial aporta 0,5 y las respuestas No aplica salen del denominador.

**6:25–7:00.** Abrir el detalle de la norma evaluada y pulsar **Descargar PDF**. Mostrar el E19 de SoftAndes desde la diapositiva 4. Sus 59 respuestas C, 8 P, 3 NC y 2 NA dan 90,0 % sobre 70 ítems aplicables, con estado «Casi conforme».

## 7:00–10:00 · Ricardo

**7:00–8:20.** Desde una sesión de administrador, abrir Administración y señalar Gestión de usuarios y Familias e importación. Demostrar con datos temporales o con la captura. Si se importa una ficha, usar una compatible con el esquema v1.0 y con la familia seleccionada.

**8:20–9:20.** Abrir la diapositiva 6. Mostrar la separación entre React/Vite, la API FastAPI y la persistencia en SQLite. Explicar que las fichas se consultan por familia y código, y que el rol administrador controla las acciones de gestión.

**9:20–10:00.** Indicar la modalidad confirmada para el docente. Al corte de este guion hay un instalador Docker candidato, probado localmente, y queda por registrar la ejecución independiente en otro equipo (RNF-06). Si ya se publicó una instancia, mostrar la URL comprobada.

## Material que confirma cada integrante

| Integrante | Diapositiva de módulo | Validación antes del ensayo |
| --- | --- | --- |
| Jordy | 2, Gestión del proyecto | Versiones y estado de los registros E00, E01 y E02 |
| Julio | 3, Biblioteca | Catálogo, selector y enlace oficial usados en la demo |
| Andrés | 4, Evaluación y tablero | Organización, norma, ítem de ejemplo y descarga del PDF |
| Ricardo | 5, Administración | Datos de prueba, alcance que mostrará y URL si ya existe |

Las diapositivas de los módulos quedan listas para revisión de sus expositores. El orden conserva la distribución acordada en D04. Las capturas distinguen el punto de verificación del estado de entrega.
