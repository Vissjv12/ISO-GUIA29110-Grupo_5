# Exposición final: guion por integrante y notas de estudio

| Campo | Valor |
| --- | --- |
| Documento | Guion de la exposición final de 30 minutos (complementa la demostración de 10 minutos de D04) |
| Versión | 1.0 |
| Fecha | 2026-12-09 |
| Base | Repositorio en la versión v1.0 y PDF finales de la carpeta de entregables (D01, evidencias E00–E20, E17, E18, E19) |
| Diapositivas | [exposicion-final.pptx](exposicion-final.pptx) (20 diapositivas, con este guion en las notas del orador) y [exposicion-final.pdf](exposicion-final.pdf) |
| Estado | Borrador para ensayo. Preparado con ayuda de Claude a partir del repositorio. Cada expositor debe leerlo, adaptarlo a su voz y ensayarlo |

## 1. Resumen

- **Duración:** 30:00. De ellos, **16:40 son demostración en vivo con comentarios** (cinco paradas por módulo más el flujo general de punta a punta) y el resto, presentación.
- **Orden:** planteamiento → desarrollo → módulos del sistema (con demostración) → resultados → consideraciones (reglas del cálculo) → cambio solicitado → flujo general → conclusiones.
- **Diapositivas:** 20, con poco texto. La explicación técnica va en este guion, no en la pantalla.
- **Cada integrante expone lo que construyó o decidió**, con el color que lo identifica en las diapositivas (arriba a la derecha de cada una).

| Integrante | Rol | Diapositivas | Demostración | Tiempo total |
| --- | --- | --- | --- | --- |
| **Jordy Viscaino** | GP · Comité de cambios | 1, 2, 4, 5, 6, 14, 20 (y relevo en la 18) | parada 4 (M6); comenta un paso del flujo general | 6:30 |
| **Ricardo Lainez** | LT + DIS · Cliente simulado (CL) | 8, 9, 12, 17, 19 (y relevo en la 18) | parada 5 (M7); comenta un paso del flujo general | 6:45 |
| **Julio Blacio** | AN + PR · Usabilidad y accesibilidad | 3, 7, 13, 18 | parada 1 (M1 · M2 · M3); conduce el flujo general (diap. 18) | 7:15 |
| **Andrés Cedeño** | PR + QA · Motor de cálculo | 10, 11, 15, 16 | parada 2 (M4); parada 3 (M5) | 9:30 |

**Por qué este reparto.** Cada uno presenta lo que hizo: Jordy, la gestión (organización, planificación, entregables, cierre) y los reportes; Ricardo, el diseño, las tecnologías, la administración y el cambio que pidió como cliente; Julio, la familia ISO, el análisis y la biblioteca, y conduce el flujo del usuario; Andrés, la calidad, las listas, el tablero y las reglas del cálculo. En el flujo final de la diapositiva 18 los cuatro participan: Julio conduce, Jordy comenta el reporte y Ricardo cierra con los permisos. Andrés tiene el mayor tiempo porque el núcleo de la demostración (evaluación y tablero) es de sus módulos. Las diapositivas 1, 2 y 20 de Jordy son de encuadre y muy cortas, por eso su cuenta de diapositivas es mayor que la de los demás.

## 2. Antes de exponer

**Sistema para la demostración (preferible en local, sin depender de internet):**

1. Docker Desktop abierto. Ejecutar `iniciar.bat` en la copia local del repositorio y abrir `http://127.0.0.1:8080`. Las cuentas de demostración están en `acceso-local.txt` (archivo privado: **no mostrarlo ni proyectar contraseñas**).
2. Preparar los datos el día anterior: registrar **SoftAndes S.A.S.** (4 personas, perfil Básico). Dejar **dos evaluaciones de 29110-5-4** con respuestas distintas (para el historial de la parada 3, con algún ítem Parcial, No cumple y No aplica, y un «Cumple» sin evidencia para ver el aviso B1) y una evaluación de **29110-1-1 creada y sin responder** (para el flujo general).
3. Con una sola organización registrada, «Evaluar esta norma» abre la evaluación más reciente de esa norma. Si hubiera varias organizaciones, hay que elegirla antes en Evaluaciones. Ensayarlo.
4. Tener sesiones listas: evaluador (paradas 1 a 3 y flujo), administrador (parada 5) y consultor (final). Es más rápido tener tres ventanas de navegador (o perfiles) que cerrar e iniciar sesión cada vez.
5. Para la parada 5, preparar un archivo de ficha JSON o YAML válido de otra familia (por ejemplo ISO/IEC 25010) que cumpla el esquema v1.0 y tenga al menos 5 ítems.

**Pestañas y archivos abiertos:** la aplicación; `docs/evidencias/estado-pdca.html` (vista de evidencias por fase PDCA); el PDF del reporte E19 de SoftAndes; los PDF finales E15 (informe de pruebas), E20 (acta de aceptación) y el manual de usuario E17.

**Plan B si algo falla:** (a) si la API no responde, usar el PDF E19 y las capturas del manual de usuario E17 (59 capturas) y decir que son de una prueba previa; (b) la instancia de Railway Free tiene crédito limitado (E15 §7.1, E20 O-06): no depender de ella, mostrarla solo si responde; (c) si un paso se atasca, pasar a la siguiente parada: el tiempo de cada una está en la tabla de abajo.

## 3. Cronograma

| Inicio | Fin | Qué | Contenido | Expone | Dura |
| --- | --- | --- | --- | --- | --- |
| 0:00 | 0:25 | Diap. 1 | Portada | Jordy | 0:25 |
| 0:25 | 0:45 | Diap. 2 | Ruta de la exposición | Jordy | 0:20 |
| 0:45 | 1:35 | Diap. 3 | La familia ISO/IEC 29110 y su audiencia | Julio | 0:50 |
| 1:35 | 2:25 | Diap. 4 | Equipo y roles | Jordy | 0:50 |
| 2:25 | 3:15 | Diap. 5 | Organización inicial y metodología | Jordy | 0:50 |
| 3:15 | 3:55 | Diap. 6 | Planificación y control | Jordy | 0:40 |
| 3:55 | 4:40 | Diap. 7 | Análisis: usuarios y requisitos | Julio | 0:45 |
| 4:40 | 5:30 | Diap. 8 | Diseño: arquitectura y modelo de datos | Ricardo | 0:50 |
| 5:30 | 6:10 | Diap. 9 | Tecnologías y por qué | Ricardo | 0:40 |
| 6:10 | 7:00 | Diap. 10 | Calidad en el proceso | Andrés | 0:50 |
| 7:00 | 7:50 | Diap. 11 | Calidad en el sistema: pruebas | Andrés | 0:50 |
| 7:50 | 8:25 | Diap. 12 | Módulos del sistema | Ricardo | 0:35 |
| 8:25 | 8:45 | Diap. 13 | Ruta de la demostración | Julio | 0:20 |
| 8:45 | 11:15 | Demo | Parada 1 · Biblioteca, mapa y ficha (M1 · M2 · M3) | Julio | 2:30 |
| 11:15 | 14:15 | Demo | Parada 2 · Organización, lista y evidencias (M4) | Andrés | 3:00 |
| 14:15 | 17:15 | Demo | Parada 3 · Tablero, brechas e historial (M5) | Andrés | 3:00 |
| 17:15 | 18:45 | Demo | Parada 4 · Reporte en PDF (M6) | Jordy | 1:30 |
| 18:45 | 21:15 | Demo | Parada 5 · Usuarios, roles y nueva familia (M7) | Ricardo | 2:30 |
| 21:15 | 22:15 | Diap. 14 | Entregables | Jordy | 1:00 |
| 22:15 | 23:10 | Diap. 15 | Resultados en cifras | Andrés | 0:55 |
| 23:10 | 24:05 | Diap. 16 | Consideraciones: reglas para calcular el estado | Andrés | 0:55 |
| 24:05 | 24:55 | Diap. 17 | Cambio solicitado | Ricardo | 0:50 |
| 24:55 | 29:05 | Diap. 18 | Flujo general del sistema (en vivo) | Julio (con Jordy y Ricardo) | 4:10 |
| 29:05 | 29:45 | Diap. 19 | Conclusiones y aprendizajes | Ricardo | 0:40 |
| 29:45 | 30:00 | Diap. 20 | Cierre | Jordy | 0:15 |

**Total 30:00.** Demostración en vivo: paradas 1 a 5 (12:30) más el flujo general (4:10) = **16:40**.

**Si vas retrasado:** en la diapositiva 9 nombra solo FastAPI, SQLite y Docker; en la 6 omite las acciones correctivas; en la 14 abre solo el índice de evidencias y el informe de pruebas. **Si sobra tiempo:** en la parada 3 muestra el historial con dos evaluaciones y en la parada 5 intenta eliminar una norma con historial para mostrar la protección (409).

## 4. Guion por integrante

Cada texto está pensado para decirse en el tiempo indicado (unas 130 palabras por minuto). Memoriza las ideas y las cifras, no las frases. La línea **Pase** es la frase para dar la palabra al siguiente.

### 4.1 Jordy Viscaino (GP) · 6:30

#### Diapositiva 1 · Portada (0:25)

Buenos días. Somos el Grupo 5 y les presentamos ISO-Guía 29110: una biblioteca digital de la familia ISO/IEC 29110, con una herramienta para medir cuánto cumple una organización. Yo soy Jordy, gestor del proyecto. Con Ricardo, Julio y Andrés les contaremos cómo lo construimos y lo veremos funcionar.

#### Diapositiva 2 · Ruta de la exposición (0:20)

La exposición tiene cuatro partes: el planteamiento, el desarrollo, el sistema en vivo, y los resultados con el cierre. Son treinta minutos, y más de quince son demostración con comentarios.

**Pase:** Para empezar, Julio nos cuenta de qué trata la familia ISO/IEC 29110.

#### Diapositiva 4 · Equipo y roles (0:50)

Con cuatro personas combinamos los roles del Perfil Básico. Yo soy gestor: llevo el plan, integro las ramas y presido el comité de cambios. Ricardo es líder técnico y diseñador, y además hace de cliente simulado: valida y firma, pero no implementa ni verifica lo que él mismo pide. Julio es analista y programador, y cuida la usabilidad y la accesibilidad. Andrés programa el motor de cálculo y diseña las pruebas, y lo crítico lo repite otra persona. La regla común: quien escribe o pide un cambio no es el único que lo verifica.

#### Diapositiva 5 · Organización inicial y metodología (0:50)

Antes de programar, los cuatro acordamos un contrato común, la Fase 0: el stack tecnológico, las reglas del cálculo, el contrato de la API en OpenAPI y el esquema JSON de las fichas. Así interfaz, servidor y contenido avanzaron en paralelo. Aplicamos el Perfil Básico de ISO 29110 a nuestro propio proyecto: procesos de gestión e implementación, con ciclo ágil incremental. Cada tarea es una rama, un pull request y una revisión cruzada, y la integración continua corre las pruebas antes de fusionar.

#### Diapositiva 6 · Planificación y control (0:40)

El plazo fue de dos semanas, diez días hábiles, con cuatro hitos: contrato de Fase 0, requisitos validados, módulos uno a cinco integrados y aceptación. Cada tres días emitimos un reporte de avance que cierra un ciclo PDCA: planificar, hacer, verificar y actuar. Planificamos casi ciento veinte horas y registramos ciento treinta y siete reales. Las desviaciones dieron cinco acciones correctivas, todas cerradas; por ejemplo, retirar las pruebas automáticas de extremo a extremo para no poner en riesgo el alcance.

**Pase:** Julio explica cómo pasamos de la guía a los requisitos.

#### Parada 4 · Reporte en PDF · M6 (1:30)

**Qué haces:**

1. En el detalle de la norma, pulsar «Descargar reporte PDF» y abrir el archivo descargado.
2. Recorrer: datos de la organización y la norma, fecha y responsable, ítems evaluados, brechas y acciones de mejora.
3. Abrir también el reporte de ejemplo E19 de SoftAndes (72 ítems: 59 C, 8 P, 3 NC, 2 NA → 90,0 %, Casi conforme, 11 brechas).

**Qué comentas mientras lo haces:**

- ReportLab genera el PDF en memoria, sin navegador ni librerías nativas (ADR 0003).
- Con porcentaje nulo (todo No aplica) el reporte muestra «—»: fue el defecto D-01/D-02 que corregimos.
- La hoja de cálculo quedó fuera del alcance: la guía acepta PDF o Excel y elegimos PDF.

**Pase:** Ricardo continúa con la administración.

#### Diapositiva 14 · Entregables (1:00)

Estos son los entregables. El sistema, con instalador Docker y una instancia en Railway. El informe técnico D01, en formato APA. La carpeta de evidencias: veintisiete documentos de gestión e implementación, ordenados por fase PDCA. El manual de usuario, de ciento nueve páginas, y el manual técnico. Y el reporte de ejemplo de SoftAndes. Los abro en vivo: en la vista de evidencias filtro por fase, abro el acta de aceptación y el informe de pruebas, y muestro que cada afirmación apunta a un archivo del repositorio.

**En vivo:**

1. Abrir la vista de evidencias por fase PDCA (docs/evidencias/estado-pdca.html) y filtrar por «Verificar».
2. Abrir el PDF del informe de pruebas E15 y señalar la tabla «Resultados por nivel».
3. Abrir el acta de aceptación E20 y mostrar «Aceptado con observaciones menores» y las firmas.
4. Abrir el índice de evidencias y el manual de usuario E17 (109 páginas) solo por su tabla de contenido.

**Pase:** Andrés resume los resultados.

#### Diapositiva 18 · Flujo general del sistema (en vivo): tu relevo (0:40)

Paso seis, el reporte. Lo genera el servidor con ReportLab, sin navegador, y trae los mismos valores del tablero: porcentaje, estado, fecha y responsable, los ítems evaluados y las brechas con su acción de mejora. Es el producto que se entrega a la organización; el de SoftAndes, sobre las setenta y dos tareas, es el reporte E19.

#### Diapositiva 20 · Cierre (0:15)

Gracias por su atención. El repositorio y el sistema en línea están en pantalla. Quedamos atentos a sus preguntas.

### 4.2 Ricardo Lainez (LT + DIS) · 6:45

#### Diapositiva 8 · Diseño: arquitectura y modelo de datos (0:50)

Diseñamos en tres capas, como pide la guía: la interfaz en React, la lógica en FastAPI y los datos en SQLAlchemy con SQLite. La interfaz nunca consulta la base de datos ni calcula el cumplimiento: ese cálculo vive en un solo servicio. En el modelo de datos la familia es la raíz: cada norma publica versiones, con apartados e ítems. Una evaluación queda fija a la versión con la que se creó, así que editar una ficha no altera resultados anteriores. Y no guardamos el porcentaje: se calcula cada vez, para que nunca quede desactualizado.

#### Diapositiva 9 · Tecnologías y por qué (0:40)

Cada tecnología responde a un requisito. React y Vite dan una interfaz por módulos. FastAPI valida las entradas y genera el contrato OpenAPI. SQLite con SQLAlchemy evita instalar un servidor de base de datos, lo que facilita instalar el sistema en otro equipo. Las contraseñas usan bcrypt, la sesión es un token firmado y los roles se comprueban en el servidor. ReportLab genera el PDF sin librerías nativas; descartamos WeasyPrint por eso. Y Docker empaqueta todo: la misma imagen corre en local y en Railway.

**Pase:** Andrés explica cómo aseguramos la calidad.

#### Diapositiva 12 · Módulos del sistema (0:35)

El sistema tiene siete módulos. Julio construyó biblioteca, ficha y acceso al documento oficial. Andrés, las listas de verificación y el tablero. Jordy, los reportes en PDF. Yo, la administración de usuarios, familias e importación. Además es extensible: se puede registrar otra familia de normas, como ISO/IEC 25010, sin tocar el código.

**Pase:** Julio abre la ruta de la demostración.

#### Parada 5 · Usuarios, roles y nueva familia · M7 (2:30)

**Qué haces:**

1. Cerrar sesión e iniciar como administrador. Abrir Administración.
2. «Crear usuario» con rol consultor. Mostrar «Deshabilitar»: el acceso se retira, la cuenta no se borra para conservar la autoría. El administrador no puede deshabilitarse a sí mismo.
3. «Crear familia» (por ejemplo ISO/IEC 25010) y «Importar o actualizar una ficha» (JSON o YAML validado contra el esquema).
4. Volver a Biblioteca: la familia nueva aparece en el selector sin reiniciar el servidor.
5. Mostrar la protección al editar o eliminar contenido: una norma no puede quedar con menos de cinco ítems y no se borra contenido con historial.

**Qué comentas mientras lo haces:**

- Extensibilidad (RF-16): lo verifican las pruebas CP-BASE-12 y CP-BASE-19, que buscan «29110» fuera del nombre del sistema.
- Seguridad: contraseñas con bcrypt, sesión con JWT que vence y roles comprobados en el servidor: 401 sin sesión, 403 sin permiso.
- Entrega: iniciar.bat levanta Docker en local; la misma imagen está desplegada en Railway Free.

**Pase:** Jordy presenta los entregables (diapositiva 14).

#### Diapositiva 17 · Cambio solicitado (0:50)

Durante el desarrollo, el cliente pidió un cambio: filtrar las brechas del tablero por proceso y responsable, y exportarlas a Excel. El comité de cambios lo evaluó por esfuerzo y por calendario, no por costo económico. El filtro costaba una o dos horas y encajaba. El Excel, tres o cuatro, contradecía el alcance de solo PDF y competía con los módulos de mayor prioridad. Decisión: aceptada en parte. Se implementó el filtro, verificado por otra persona, y el Excel se difirió. Hubo otras dos solicitudes: el acceso con Google se rechazó y el acceso directo «Evaluar esta norma» se implementó. Todo está registrado en el entregable E12.

**Pase:** Julio cierra con el flujo general del sistema, en vivo, y Jordy y yo lo acompañamos.

#### Diapositiva 18 · Flujo general del sistema (en vivo): tu relevo (0:40)

Y para terminar, entra un consultor. Ve los mismos datos, pero los botones de respuesta están deshabilitados, y si intentara escribir por la API el servidor respondería 403: el permiso se comprueba en el servidor, no solo en la pantalla. Así se cierra el flujo: consultar, evaluar, medir, reportar y administrar, cada uno con su rol.

#### Diapositiva 19 · Conclusiones y aprendizajes (0:40)

Tres aprendizajes. Primero, los contratos antes que el código: OpenAPI, el esquema y las reglas del cálculo permitieron trabajar en paralelo sin choques. Segundo, datos en lugar de código: las normas son datos validados, y por eso otra familia entra sin tocar la aplicación. Tercero, calidad trazable: cada requisito llega hasta una prueba y una evidencia. Quedan pendientes: cotejar a mano las setenta y dos tareas con el texto de la norma, exportar a hoja de cálculo y medir el contraste en evaluaciones y tablero.

**Pase:** Jordy cierra.

### 4.3 Julio Blacio (AN + PR) · 7:15

#### Diapositiva 3 · La familia ISO/IEC 29110 y su audiencia (0:50)

La familia ISO/IEC 29110 está pensada para entidades muy pequeñas, de hasta veinticinco personas, que desarrollan software. Son catorce documentos en cuatro grupos, según a quién se dirigen. La visión general y el vocabulario sirven a todos. Los perfiles dicen qué hay que hacer. Las guías explican cómo hacerlo, perfil por perfil. Y los documentos de evaluación y certificación son para evaluadores y auditores. Los perfiles crecen de Entrada a Básico, Intermedio y Avanzado. Siete documentos son gratuitos y siete son de pago, y eso condiciona cómo los enlazamos.

**Pase:** Jordy les cuenta quiénes somos y cómo nos organizamos.

#### Diapositiva 7 · Análisis: usuarios y requisitos (0:45)

Partimos de la guía del docente y del enunciado del cliente. Identificamos tres usuarios: el consultor, que consulta; el evaluador, que registra organizaciones y responde las listas; y el administrador, que gestiona usuarios, familias e importación. De ahí salieron dieciséis requisitos funcionales y siete no funcionales: usabilidad, persistencia, seguridad, rendimiento, mantenibilidad, portabilidad y accesibilidad. Los redacté con criterios de aceptación; Andrés los verificó y el cliente los validó antes de diseñar.

**Pase:** Ricardo presenta el diseño.

#### Diapositiva 13 · Ruta de la demostración (0:20)

Esta es la ruta de la demostración: cinco paradas, una por módulo, cada una explicada por quien lo construyó. Al final haremos el recorrido completo, de punta a punta.

**Pase:** Primera parada: biblioteca, mapa y ficha (Julio).

#### Parada 1 · Biblioteca, mapa y ficha · M1 · M2 · M3 (2:30)

**Qué haces:**

1. Iniciar sesión como evaluador (cuenta de demostración; sin mostrar la contraseña).
2. Biblioteca: abrir el selector de familia y volver a ISO/IEC 29110. Mostrar el Índice agrupado por tipo de documento.
3. Buscar «visión» o «29110-1-1». Cambiar a «Mapa» y abrir la ficha desde su grupo.
4. Ficha: propósito, audiencia, perfiles, normas vinculadas y fuentes. Mostrar «Descargar o consultar norma» y la etiqueta de acceso (gratuito o de pago).
5. Abrir una norma de pago (por ejemplo 29110-4-1) y mostrar que solo enlaza al catálogo oficial.
6. Dejar a la vista el botón «Evaluar esta norma» (SC-03) y entregar el turno a Andrés.

**Qué comentas mientras lo haces:**

- Los textos son paráfrasis propia con fuentes en APA 7: no se copian documentos protegidos de ISO.
- Las fichas son datos (JSON) validados contra un esquema; por eso se pueden revisar sin recompilar.
- Accesibilidad (RNF-07): operación con teclado, foco visible y contraste medido de al menos 4,6:1 en M1 a M3.

**Pase:** Andrés continúa con la organización y la lista de verificación.

#### Diapositiva 18 · Flujo general del sistema (en vivo) (2:50)

Cerramos con el flujo general. Un evaluador inicia sesión, elige una norma en la biblioteca, registra su organización, responde la lista y adjunta evidencias. El tablero calcula el porcentaje y el estado, las brechas llevan acción de mejora y se descarga el reporte en PDF. Cada nueva evaluación conserva el historial. Lo recorremos ahora de principio a fin: yo conduzco, Jordy comenta el reporte y Ricardo cierra con los permisos.

**En vivo:**

1. Julio · Iniciar sesión como evaluador (cuenta de demostración; no mostrar la contraseña en pantalla).
2. Julio · Biblioteca: buscar «29110-1-1», abrir la ficha y pulsar «Evaluar esta norma». Con una sola organización registrada, abre la evaluación más reciente de esa norma (déjala creada y sin responder antes de exponer). Son 2 clics (RNF-01).
3. Julio · Responder 5 ítems con las cuatro opciones (Cumple, Parcial, No cumple, No aplica) y mostrar que el porcentaje cambia sin recargar.
4. Julio · Abrir «Detalle y evidencias» de un ítem Parcial: responsable, observación, acción de mejora y un enlace como evidencia.
5. Julio · «Ver tablero»: porcentaje, estado, brecha con su acción de mejora e historial. Comparar con la regla de la diapositiva 16.
6. Jordy comenta · «Descargar reporte PDF» y abrirlo: mismos valores que el tablero.
7. Ricardo comenta · Cerrar sesión e iniciar como consultor: botones de respuesta deshabilitados y aviso «Tu rol es de consulta…». Pasar a la diapositiva 19.

### 4.4 Andrés Cedeño (PR + QA) · 9:30

#### Diapositiva 10 · Calidad en el proceso (0:50)

El aseguramiento de calidad no se dejó para el final. Primero, verificamos la especificación antes de construir: yo la verifiqué y el cliente la validó. Segundo, revisión cruzada: cada pull request lo revisa otra persona, y quien implementa no cierra el cambio. Tercero, integración continua: cada PR corre las pruebas, valida las catorce fichas y compila la interfaz. Cuarto, trazabilidad: veintitrés requisitos enlazados a sus casos de prueba, y acciones correctivas cuando algo se desvía. Un ejemplo: revisando mi filtro de brechas, Julio encontró un defecto; lo corregimos y él repitió la prueba.

#### Diapositiva 11 · Calidad en el sistema: pruebas (0:50)

En el producto aplicamos tres niveles de prueba. Unitarias: la fórmula, los estados y los valores límite del cálculo, más la lógica de la interfaz. De integración: la API con una base de datos temporal, con roles, evidencias, resúmenes y reportes; son las más numerosas. Y recorridos de extremo a extremo, hechos a mano con los tres roles. Una práctica clave: rompimos el código a propósito para comprobar que las pruebas fallan cuando deben. Todo se repite en cada pull request.

**Pase:** Ricardo presenta los módulos del sistema.

#### Parada 2 · Organización, lista y evidencias · M4 (3:00)

**Qué haces:**

1. Evaluaciones → sección Organización: elegir SoftAndes S.A.S. (4 personas, perfil Básico). Mostrar «Registrar organización» y el error al poner 0 personas.
2. Nueva evaluación de 29110-5-4 (17 ítems) y «Crear evaluación»: se abre la lista de verificación.
3. Señalar el encabezado, el porcentaje, el estado y la barra de colores. Responder ítems: Cumple, Parcial, No cumple y No aplica. Se guarda solo y el porcentaje cambia sin recargar.
4. «Detalle y evidencias» de un ítem: responsable, fecha, observación y acción de mejora. Agregar un enlace como evidencia y mostrar el error si no empieza con http o https.
5. Pulsar «Solo pendientes» para ver lo que falta.

**Qué comentas mientras lo haces:**

- Parcial suma 0,5 y es una brecha; No aplica no entra en el denominador.
- Calidad: el estado se calcula con fracciones exactas; el cálculo tiene 22 pruebas unitarias.
- Seguridad: un consultor vería los mismos datos sin poder cambiarlos (lo mostramos al final).

**Pase:** Sigue el tablero, con los datos que acabamos de registrar.

#### Parada 3 · Tablero, brechas e historial · M5 (3:00)

**Qué haces:**

1. Tablero → elegir la organización: porcentaje de la organización y estado.
2. «Cumplimiento por norma»: gráfico y tabla alternativa. Pulsar «Ver detalle» de una norma.
3. En el detalle: avance por apartado y, si aplica, el aviso «Cumple sin evidencia» (decisión B1 del cliente).
4. Lista de brechas con su acción de mejora. Usar los filtros por proceso y por responsable (SC-01) y «Quitar filtros».
5. Mostrar el historial: dos evaluaciones de una misma norma para comparar el avance.

**Qué comentas mientras lo haces:**

- El tablero solo presenta: el cálculo vive en un servicio del servidor, y el reporte PDF muestra los mismos valores.
- La organización es el promedio simple de la evaluación más reciente de cada norma evaluada.
- B1 solo avisa: no cambia el porcentaje; así lo decidió el cliente.

**Pase:** Jordy muestra el reporte en PDF.

#### Diapositiva 15 · Resultados en cifras (0:55)

Los resultados. Ciento setenta y nueve pruebas automáticas en verde y noventa y seis por ciento de cobertura en el servidor. Las catorce normas están cargadas y validadas contra el esquema. La organización de ejemplo, SoftAndes, obtuvo noventa por ciento, Casi conforme, sobre las setenta y dos tareas de la guía del Perfil Básico. Cargar la ficha, la lista y el tablero tarda entre cuarenta y doscientos treinta y siete milisegundos, contra un límite de dos segundos. Registramos doce defectos y ninguno quedó abierto con gravedad alta o media. Y somos claros con las limitaciones: la portabilidad se aprobó con una desviación aceptada por el cliente, y la accesibilidad quedó parcial.

#### Diapositiva 16 · Consideraciones: reglas para calcular el estado (0:55)

Las reglas del cálculo. El porcentaje es cumple, más medio por cada parcial, dividido entre el total menos los que no aplican. Con SoftAndes: cincuenta y nueve cumple y ocho parciales dan sesenta y tres, entre setenta aplicables: noventa por ciento. El estado sale de ese porcentaje: menos de cuarenta, En inicio; de cuarenta a menos de ochenta, En progreso; de ochenta a menos de cien, Casi conforme; cien, Conforme. Sin respuestas, No iniciado. Decisiones de borde: lo no respondido cuenta como no cumplido; si todo es No aplica no hay porcentaje; el estado usa el valor exacto y el porcentaje solo se trunca a un decimal. La organización es el promedio de la última evaluación de cada norma.

**Pase:** Ricardo cuenta el cambio que nos pidieron.

## 5. La demostración paso a paso

Va entre la diapositiva 13 y la 14. Mientras se demuestra, la presentación queda en segundo plano. Cada parada dura lo indicado; si te alargas, recorta comentarios, no pasos.

### Parada 1 · Biblioteca, mapa y ficha (M1 · M2 · M3) · Julio · 2:30

1. Iniciar sesión como evaluador (cuenta de demostración; sin mostrar la contraseña).
2. Biblioteca: abrir el selector de familia y volver a ISO/IEC 29110. Mostrar el Índice agrupado por tipo de documento.
3. Buscar «visión» o «29110-1-1». Cambiar a «Mapa» y abrir la ficha desde su grupo.
4. Ficha: propósito, audiencia, perfiles, normas vinculadas y fuentes. Mostrar «Descargar o consultar norma» y la etiqueta de acceso (gratuito o de pago).
5. Abrir una norma de pago (por ejemplo 29110-4-1) y mostrar que solo enlaza al catálogo oficial.
6. Dejar a la vista el botón «Evaluar esta norma» (SC-03) y entregar el turno a Andrés.

*Comentarios:* Los textos son paráfrasis propia con fuentes en APA 7: no se copian documentos protegidos de ISO. Las fichas son datos (JSON) validados contra un esquema; por eso se pueden revisar sin recompilar. Accesibilidad (RNF-07): operación con teclado, foco visible y contraste medido de al menos 4,6:1 en M1 a M3.

*Pase:* Andrés continúa con la organización y la lista de verificación.

### Parada 2 · Organización, lista y evidencias (M4) · Andrés · 3:00

1. Evaluaciones → sección Organización: elegir SoftAndes S.A.S. (4 personas, perfil Básico). Mostrar «Registrar organización» y el error al poner 0 personas.
2. Nueva evaluación de 29110-5-4 (17 ítems) y «Crear evaluación»: se abre la lista de verificación.
3. Señalar el encabezado, el porcentaje, el estado y la barra de colores. Responder ítems: Cumple, Parcial, No cumple y No aplica. Se guarda solo y el porcentaje cambia sin recargar.
4. «Detalle y evidencias» de un ítem: responsable, fecha, observación y acción de mejora. Agregar un enlace como evidencia y mostrar el error si no empieza con http o https.
5. Pulsar «Solo pendientes» para ver lo que falta.

*Comentarios:* Parcial suma 0,5 y es una brecha; No aplica no entra en el denominador. Calidad: el estado se calcula con fracciones exactas; el cálculo tiene 22 pruebas unitarias. Seguridad: un consultor vería los mismos datos sin poder cambiarlos (lo mostramos al final).

*Pase:* Sigue el tablero, con los datos que acabamos de registrar.

### Parada 3 · Tablero, brechas e historial (M5) · Andrés · 3:00

1. Tablero → elegir la organización: porcentaje de la organización y estado.
2. «Cumplimiento por norma»: gráfico y tabla alternativa. Pulsar «Ver detalle» de una norma.
3. En el detalle: avance por apartado y, si aplica, el aviso «Cumple sin evidencia» (decisión B1 del cliente).
4. Lista de brechas con su acción de mejora. Usar los filtros por proceso y por responsable (SC-01) y «Quitar filtros».
5. Mostrar el historial: dos evaluaciones de una misma norma para comparar el avance.

*Comentarios:* El tablero solo presenta: el cálculo vive en un servicio del servidor, y el reporte PDF muestra los mismos valores. La organización es el promedio simple de la evaluación más reciente de cada norma evaluada. B1 solo avisa: no cambia el porcentaje; así lo decidió el cliente.

*Pase:* Jordy muestra el reporte en PDF.

### Parada 4 · Reporte en PDF (M6) · Jordy · 1:30

1. En el detalle de la norma, pulsar «Descargar reporte PDF» y abrir el archivo descargado.
2. Recorrer: datos de la organización y la norma, fecha y responsable, ítems evaluados, brechas y acciones de mejora.
3. Abrir también el reporte de ejemplo E19 de SoftAndes (72 ítems: 59 C, 8 P, 3 NC, 2 NA → 90,0 %, Casi conforme, 11 brechas).

*Comentarios:* ReportLab genera el PDF en memoria, sin navegador ni librerías nativas (ADR 0003). Con porcentaje nulo (todo No aplica) el reporte muestra «—»: fue el defecto D-01/D-02 que corregimos. La hoja de cálculo quedó fuera del alcance: la guía acepta PDF o Excel y elegimos PDF.

*Pase:* Ricardo continúa con la administración.

### Parada 5 · Usuarios, roles y nueva familia (M7) · Ricardo · 2:30

1. Cerrar sesión e iniciar como administrador. Abrir Administración.
2. «Crear usuario» con rol consultor. Mostrar «Deshabilitar»: el acceso se retira, la cuenta no se borra para conservar la autoría. El administrador no puede deshabilitarse a sí mismo.
3. «Crear familia» (por ejemplo ISO/IEC 25010) y «Importar o actualizar una ficha» (JSON o YAML validado contra el esquema).
4. Volver a Biblioteca: la familia nueva aparece en el selector sin reiniciar el servidor.
5. Mostrar la protección al editar o eliminar contenido: una norma no puede quedar con menos de cinco ítems y no se borra contenido con historial.

*Comentarios:* Extensibilidad (RF-16): lo verifican las pruebas CP-BASE-12 y CP-BASE-19, que buscan «29110» fuera del nombre del sistema. Seguridad: contraseñas con bcrypt, sesión con JWT que vence y roles comprobados en el servidor: 401 sin sesión, 403 sin permiso. Entrega: iniciar.bat levanta Docker en local; la misma imagen está desplegada en Railway Free.

*Pase:* Jordy presenta los entregables (diapositiva 14).

### Flujo general (diapositiva 18) · Julio conduce, con Jordy y Ricardo · 4:10

1. Julio · Iniciar sesión como evaluador (cuenta de demostración; no mostrar la contraseña en pantalla).
2. Julio · Biblioteca: buscar «29110-1-1», abrir la ficha y pulsar «Evaluar esta norma». Con una sola organización registrada, abre la evaluación más reciente de esa norma (déjala creada y sin responder antes de exponer). Son 2 clics (RNF-01).
3. Julio · Responder 5 ítems con las cuatro opciones (Cumple, Parcial, No cumple, No aplica) y mostrar que el porcentaje cambia sin recargar.
4. Julio · Abrir «Detalle y evidencias» de un ítem Parcial: responsable, observación, acción de mejora y un enlace como evidencia.
5. Julio · «Ver tablero»: porcentaje, estado, brecha con su acción de mejora e historial. Comparar con la regla de la diapositiva 16.
6. Jordy comenta · «Descargar reporte PDF» y abrirlo: mismos valores que el tablero.
7. Ricardo comenta · Cerrar sesión e iniciar como consultor: botones de respuesta deshabilitados y aviso «Tu rol es de consulta…». Pasar a la diapositiva 19.

## 6. Notas de estudio para las preguntas

Respuestas cortas, con la cifra y el documento donde se comprueba. Entre paréntesis va el entregable: «E» son los de gestión e implementación, «D01» el informe técnico, «ADR» las decisiones de arquitectura.

### 6.1 La familia ISO/IEC 29110

**¿Qué es ISO/IEC 29110 y para quién es?** Es una serie de normas y guías de ciclo de vida para entidades muy pequeñas (VSE: organizaciones, departamentos o proyectos de hasta 25 personas) que desarrollan software o sistemas. Ofrece perfiles progresivos que se adaptan a su tiempo, presupuesto y conocimiento (D01 §2).

**¿Cómo se organiza?** Por destinatario, en cuatro grupos:

| Grupo | Documentos | A quién sirve |
| --- | --- | --- |
| Visión general | 1-1, 1-2 | A todos los interesados |
| Perfiles (especificaciones) | 2-1, 4-1 | A quien define o revisa perfiles; dicen *qué* hay que hacer |
| Evaluación y certificación | 3-1, 3-2 | A evaluadores, auditores y organismos certificadores |
| Guías | 5-1-1, 5-1-2, 5-1-3, 5-1-4, 5-3, 5-4, 5-6-1, 5-6-2 | A las VSE; explican *cómo* aplicar cada perfil |

**¿Qué significa «IS» y «TR» en las fichas?** Es el tipo de documento ISO: IS es norma internacional y TR es informe técnico. No confundir con «IS» de las actividades del Perfil Básico (Implementación de Software).

**Las 14 normas de la Tabla 6, qué trata cada una** (datos de las fichas de `contenido/normas/`):

| Código | Grupo | Tipo | Edición | Acceso | Ítems | De qué trata |
| --- | --- | --- | --- | --- | --- | --- |
| 29110-1-1 | Visión general | IS | 2024 | gratuito | 5 | Presenta la familia: cómo son las VSE, cómo se organizan los perfiles y documentos y cómo se relacionan especificación y guía. |
| 29110-1-2 | Visión general | IS | 2024 | gratuito | 5 | Vocabulario: términos y definiciones comunes para leer todos los demás documentos. |
| 29110-2-1 | Perfiles | IS | 2015 con enmienda 1:2022 | pago | 5 | Marco y taxonomía de perfiles: criterios para definir y revisar perfiles, su estructura común, conformidad y evaluación. |
| 29110-3-1 | Evaluación y certificación | TR | 2020 (2.ª edición; reemplaza a la de 2015) | pago | 6 | Guía de evaluación: cómo evaluar los procesos de una VSE (conformidad con un perfil y capacidad de un proveedor); compatible con ISO/IEC 33002. |
| 29110-3-2 | Evaluación y certificación | IS | 2018 + Amd 1:2025 (la edición de 2018 fue confirmada por ISO en 2024) | pago | 6 | Esquema de certificación: reglas para certificar la implementación de perfiles 4-m y requisitos para los organismos certificadores (apoyados en ISO/IEC 17065). |
| 29110-4-1 | Perfiles | IS | 2018 | pago | 5 | Especifica el contenido del Perfil Básico de software: alcance, elementos de gestión del proyecto e implementación y correspondencia con ISO/IEC/IEEE 12207. |
| 29110-5-1-1 | Guías | IS | 2025 (1.ª edición) | gratuito | 41 | Guía del Perfil de Entrada: para VSE recientes o con proyectos pequeños; dos procesos (gestión del proyecto e implementación), 17 + 24 tareas. |
| 29110-5-1-2 | Guías | IS | 2025 (1.ª edición) | gratuito | 72 | Guía del Perfil Básico: dos procesos (gestión del proyecto, 29 tareas; implementación, 43 tareas), siete roles y productos de trabajo con estados. |
| 29110-5-1-3 | Guías | TR | 2017 | pago | 6 | Perfil Intermedio: gestión de varios proyectos y equipos, adquisición, reutilización y mejora. |
| 29110-5-1-4 | Guías | TR | 2018 | pago | 6 | Perfil Avanzado: sostenibilidad del negocio, evaluación continua, reutilización y transición. |
| 29110-5-3 | Guías | TR | 2018 (1.ª edición; ISO anuncia una nueva edición) | pago | 6 | Prestación de servicios: cuatro procesos (gobierno, control, relación e incidentes del servicio) y roles propios del servicio. |
| 29110-5-4 | Guías | IS | 2025 (1.ª edición) | gratuito | 17 | Desarrollo ágil: procesos de gestión e implementación ágiles, siete eventos ágiles y la relación de los roles ágiles con los del Perfil Básico. |
| 29110-5-6-1 | Guías | TR | 2015 | gratuito | 6 | Ingeniería de sistemas, perfil Entrada: gestión del proyecto y definición y realización de sistemas. |
| 29110-5-6-2 | Guías | TR | 2014 | gratuito | 6 | Ingeniería de sistemas, perfil Básico: gestión del proyecto, requisitos del adquirente y definición y realización. |

Suman 192 ítems de verificación. Siete documentos son gratuitos y siete de pago; por eso el sistema **enlaza al catálogo oficial y no redistribuye** documentos de pago.

**¿Qué son los perfiles de la organización (Entrada, Básico, Intermedio, Avanzado)?** Son niveles de ciclo de vida según el tamaño y la madurez de la VSE. En el sistema el perfil objetivo es un dato de la organización (RF-05).

| Perfil | Para quién | Guía | Qué cubre |
| --- | --- | --- | --- |
| Entrada | VSE de menos de tres años o proyectos de menos de seis personas-mes | 5-1-1 | Gestión del proyecto (17 tareas) e implementación de software (24 tareas): 41 ítems |
| Básico | VSE que desarrollan software no crítico para la seguridad | 5-1-2 | Gestión del proyecto (29 tareas) e implementación (43 tareas): 72 ítems y siete roles |
| Intermedio | VSE con varios proyectos y equipos | 5-1-3 | Gestión de varios proyectos, adquisición, reutilización y mejora |
| Avanzado | VSE que quieren sostenerse y crecer como negocio | 5-1-4 | Sostenibilidad del negocio, evaluación continua, reutilización y transición |

Hay además guías para otros contextos: prestación de servicios (5-3), ingeniería de sistemas (5-6-1 y 5-6-2) y desarrollo ágil (5-4, para quien quiere aplicar el Perfil Básico con métodos ágiles).

**¿Qué incluye el Perfil Básico?** Dos procesos. Gestión del proyecto: GP.1 Planificación, GP.2 Ejecución del plan, GP.3 Evaluación y control y GP.4 Cierre. Implementación de software: IS.1 Inicio, IS.2 Análisis de requisitos, IS.3 Diseño de la arquitectura y detallado, IS.4 Construcción, IS.5 Integración y pruebas e IS.6 Entrega (D01 §9).

**¿Por qué usamos el Perfil Básico?** Cubre un equipo pequeño que trabaja un proyecto de software no crítico, que es nuestro caso y el de SoftAndes S.A.S. (cuatro personas, perfil Básico). Además, 29110-5-1-2 es la norma con más tareas (72) y sirvió para probar el sistema con una evaluación completa.

**¿Qué cambió en la serie recientemente?** En 2024 se publicaron nuevas versiones de las partes 1-1 y 1-2; en 2025 se agregaron la guía de desarrollo ágil (5-4) y las guías de los perfiles de Entrada y Básico, y una enmienda a 3-2 que elimina la recertificación cada tres años (fichas y D01 §2).

### 6.2 Proceso, roles y planificación

**¿Qué metodología usaron?** Aplicamos el Perfil Básico de ISO/IEC 29110 (procesos GP e IS) a nuestro propio proyecto, con ciclo de vida ágil incremental: entregas por pull request y revisión por hitos (E02 §1).

**¿Cómo se relaciona PDCA con el Perfil Básico?** La guía no pide un plan PDCA aparte porque el ciclo ya está dentro del perfil (E02 §14):

| PDCA | Perfil Básico | Evidencia |
| --- | --- | --- |
| Planificar | GP.1 Planificación | E01, E02 |
| Hacer | GP.2 Ejecución del plan + IS.1 a IS.6 | E03 a E09, E14, código |
| Verificar | GP.3 Evaluación y control | E10 (reportes de avance), E15 |
| Actuar | Acciones correctivas, cambios y GP.4 Cierre | E11, E12, E20 |

En la práctica el ciclo se repitió cada tres días con el reporte de avance (RA-01 a RA-03).

**¿Por qué esos roles?** El Perfil Básico pide cubrir, entre otros, gestión (GP), liderazgo técnico (LT), análisis (AN), diseño (DIS), programación (PR) y cliente (CL). En el equipo, «QA» es el rol de pruebas y calidad de Andrés (verificación de requisitos, plan y casos de prueba, informe de pruebas). Con cuatro personas se combinan roles, siguiendo una regla de separación (E00 §4.1): **quien pide un cambio o valida requisitos no lo implementa ni lo verifica** (Ricardo como CL), y **quien programa no es el único que verifica** (Andrés tiene PR y QA, así que lo crítico lo repite otra persona). Cada integrante tiene además un carril propio de módulos, lo que permitió trabajar en paralelo. *El reparto concreto de roles está en el README y en E00; los motivos de cada asignación los hemos resumido aquí, no están redactados persona por persona en los documentos.*

**¿Quién hizo qué?**

| Integrante | Módulos | Documentos principales |
| --- | --- | --- |
| Jordy (GP) | M6 reportes PDF | E00 acta de arranque, E02 plan, E10 reportes de avance, E11 acciones correctivas, E13 respaldos, E20 acta de aceptación; consolida D01, D02 y E17; genera el reporte E19 con M6 |
| Ricardo (LT + DIS, CL) | M7 administración y familias; instalador Docker | E01 enunciado (como CL), E04, E07a arquitectura, E07b modelo ER, OpenAPI, ADR 0001, E16 configuración, E18 manual técnico; como CL valida los requisitos, decide los cambios (E12) y firma E20 |
| Julio (AN + PR) | M1, M2 y M3 (biblioteca, ficha, acceso al documento) | E05 especificación de requisitos, E06 validación, D04 presentación y demo, sección de M1–M3 del manual E17; SC-03 |
| Andrés (PR + QA) | M4 y M5 (listas y tablero); motor de cálculo | ADR 0002, E08 trazabilidad, E09 plan y casos de prueba, E14 y E15 informe de pruebas, verificación de E05; carga la evaluación del reporte E19 |

**¿Cuál fue el calendario?** Dos semanas hábiles (D1 = 30-nov a D10 = 11-dic) con cuatro hitos: H1 Contrato de Fase 0 (D2, 01-dic), H2 Requisitos validados (D4, 03-dic), H3 Módulos M1–M5 integrados (D7, 08-dic) y H4 Aceptación (D10, 11-dic) (E02 §6).

**¿Cuántas horas fueron?** La capacidad era de 120 horas-persona (4 integrantes × 2 semanas × 15 h) y se estimaron 119,5 h. Las bitácoras registran **137,0 h reales** (E02 v1.0, E20 O-05). En el reporte RA-01 la carga de Andrés estaba en 43 h (143 % de lo planificado) porque el plan inicial no contaba 8 tareas; se recortó (AC-01) y quedó en 36,5 h.

**¿Qué riesgos identificaron?** R1 subestimar la carga del contenido de las normas (se repartió desde la semana 1); R2 integración tardía de interfaz y servidor (contrato OpenAPI y datos simulados desde la Fase 0); R6 que el plazo no alcanzara (se priorizó M1–M5 y M6 solo en PDF); R7 el doble rol de Ricardo; R8 contenido copiado de las normas (paráfrasis y revisión cruzada); R9 no poder leer normas de pago; R10 librerías nativas que fallen en otro equipo (ReportLab, ADR 0003).

**¿Qué acciones correctivas hubo?** Cinco, todas cerradas (E11): AC-01 carga de Andrés; AC-02 hitos H1 y H2 sin cerrar al inicio (se integraron OpenAPI, ER, ADR 0002 y E06); AC-03 coordinación (se consolidó con reuniones, chat, PR con revisión obligatoria y reportes); AC-04 retiro de las pruebas E2E automatizadas con Playwright por tiempo (se hicieron tres recorridos manuales); AC-05 faltaban 2 de 14 fichas al inicio del D7 (se entregaron en el PR #53).

**¿Cómo controlaron las versiones?** Ramas por tarea, un pull request por tarea hacia `develop`, `main` protegida, revisión cruzada y integración continua en cada PR; etiquetas por hito y v1.0 en la entrega. Se hicieron dos respaldos del repositorio con `git bundle` y huella SHA-256 (E13). La coordinación diaria era por chat y el registro oficial de decisiones, GitHub (E00).

### 6.3 Requisitos, arquitectura y tecnologías

**¿Cuántos requisitos hay y de qué tipo?** 23: **16 funcionales** (RF-01 a RF-15 de la guía y RF-16, selección de la familia activa, del equipo) y **7 no funcionales** (RNF-01 usabilidad, 02 persistencia, 03 seguridad, 04 rendimiento, 05 mantenibilidad, 06 portabilidad, 07 accesibilidad). Todos están en la matriz de trazabilidad E08 con su caso de prueba.

**¿Cómo se garantizó la extensibilidad?** La familia es la raíz del modelo de datos y los tipos de documento son datos; el contenido de cada norma sale de JSON o YAML validado contra un esquema (v1.0). Dos pruebas lo comprueban: CP-BASE-19 (el código no contiene «29110» fuera del nombre del sistema) y CP-BASE-12 (se registra la familia ISO/IEC 25010 desde administración y aparece en el índice sin reiniciar).

**¿Cómo es la arquitectura?** Tres capas: presentación (React 19 + Vite), lógica de negocio (FastAPI: rutas, servicios, autenticación) y datos (SQLAlchemy 2 + SQLite, más las fichas JSON). La interfaz nunca consulta la base de datos ni calcula el cumplimiento; el cálculo vive solo en `cumplimiento.py`, independiente de FastAPI (E07a).

**¿Cómo es el modelo de datos?** Familia → Norma → Versión de norma → Apartado → Ítem; Organización → Evaluación → Respuesta → Evidencia. Una evaluación queda fija a la versión de la norma con que se creó (RF-14), por eso editar una ficha no altera resultados anteriores. **El porcentaje y el estado no se guardan**: se calculan cada vez, porque un valor guardado puede quedar desactualizado (E07b).

**¿Cómo es la seguridad?** Contraseñas con bcrypt; sesión con un token JWT firmado con una clave fuera del repositorio que vence (480 minutos por defecto); el rol se comprueba en el servidor en cada ruta. Sin sesión, 401; sin permiso, 403. Un usuario se deshabilita, no se borra, para conservar la autoría de sus evaluaciones, y el administrador no puede quitarse su propio acceso.

| Operación | Sin sesión | Consultor | Evaluador | Administrador |
| --- | --- | --- | --- | --- |
| Biblioteca y ficha | Sí | Sí | Sí | Sí |
| Resumen, historial y reporte | 401 | Sí | Sí | Sí |
| Escribir organizaciones, evaluaciones, respuestas y evidencias | 401 | 403 | Sí | Sí |
| Administración e importación | 401 | 403 | 403 | Sí |

**¿Por qué estas tecnologías?** React + Vite: componentes por módulo. FastAPI: valida con tipos y genera el contrato OpenAPI. SQLAlchemy + SQLite: sin servidor aparte, lo que facilita instalar en otro equipo (RNF-06) y conserva los datos (RNF-02). ReportLab: PDF sin navegador ni librerías nativas. Recharts: gráficos con tabla alternativa (accesibilidad). Pytest y `node --test`: pruebas del cálculo y de la interfaz. GitHub Actions: pruebas en cada PR (ADR 0001, ADR 0003).

**¿Qué alternativas descartaron?** WeasyPrint para el PDF (requiere bibliotecas nativas difíciles en Windows); PostgreSQL (agrega un servicio sin aportar con pocos usuarios simultáneos); Playwright para pruebas de extremo a extremo (AC-04, por tiempo).

**¿Por qué PDF y no hoja de cálculo?** La guía acepta una de las dos; el alcance acordado fijó PDF (E01 §3, ADR 0003). La exportación a Excel que pidió el cliente en SC-01 se difirió.

**¿Cómo se despliega?** Un contenedor Docker sirve interfaz y API en el mismo origen y guarda SQLite y evidencias en `/data`. En local: `iniciar.bat` y `http://127.0.0.1:8080`. También hay una instancia en Railway Free con la misma imagen (E16, E18).

### 6.4 El cálculo del cumplimiento

**Fórmula.** Cumplimiento (%) = (C + 0,5 × P) ÷ (T − NA) × 100. C cumple, P parcial, NC no cumple, NA no aplica y T el total de ítems de la lista, estén respondidos o no (ADR 0002).

**Ejemplos.** SoftAndes sobre 29110-5-1-2: C = 59, P = 8, NC = 3, NA = 2, T = 72 → (59 + 4) ÷ 70 = 90,0 % «Casi conforme». Ejemplo del manual con 17 ítems: 6 C, 4 P, 5 NC y 2 NA → (6 + 2) ÷ 15 = 53,3 % «En progreso».

| Estado | Condición |
| --- | --- |
| No iniciado | Ningún ítem tiene respuesta (ni siquiera NA): 0 % |
| No aplica | Todos los ítems son NA: sin porcentaje (se muestra «—») |
| En inicio | Menos de 40 % |
| En progreso | De 40 % a menos de 80 % |
| Casi conforme | De 80 % a menos de 100 % |
| Conforme | 100 % |

**Casos que la guía no define y decidimos (ADR 0002, aprobados por el CL):** un ítem sin responder cuenta en T y equivale a NC; evaluado con 0 % es «En inicio»; si solo hay NA y el resto sin responder es 0 % «En inicio»; un valor distinto de C, P, NC o NA es un error de validación.

**¿Por qué el estado usa el valor exacto y el porcentaje se trunca?** El cálculo usa fracciones, no coma flotante, y el estado sale del valor exacto; el porcentaje que se entrega se **trunca** a un decimal, no se redondea. Así «En inicio» nunca aparece junto a «40,0 %» (por ejemplo, 39,96 % se muestra como 39,9 %). El tablero y el reporte muestran ese valor tal cual y no lo recalculan.

**¿Cómo se agrega?** El porcentaje de una norma se calcula sobre todos sus ítems (pondera por ítem, no promedia apartados). El de la organización es el **promedio simple** de los porcentajes de las normas evaluadas, tomando de cada norma su **evaluación más reciente** (por fecha y, si empatan, por ID mayor), aunque esté vacía (aporta 0 % «No iniciado»). Una norma «No aplica» se excluye. Las evaluaciones anteriores siguen en el historial.

**¿Qué es una brecha?** Un ítem Parcial o No cumple, con su acción de mejora; se ordenan primero los NC y luego los P. Un ítem sin responder cuenta como no cumplido en el porcentaje pero no aparece como brecha. Se pueden filtrar por proceso y por responsable (SC-01).

**¿Qué es el aviso «Cumple sin evidencia» (B1)?** Una decisión del cliente: el tablero avisa cuando hay ítems en «Cumple» sin evidencia adjunta. Solo avisa: no cambia la fórmula, la API ni el PDF.

**¿Cómo funcionan las evidencias?** Cada respuesta puede tener evidencias por enlace (http o https, con descripción obligatoria) o por archivo (hasta 10 MiB; si no tiene descripción se guarda con su nombre). Los archivos quedan en el servidor, pero la lista no permite descargarlos todavía (manual E17 §5.5).

### 6.5 Calidad y pruebas

**¿Cómo aplicaron el aseguramiento de calidad?** En el **proceso**: verificación y validación de requisitos antes de diseñar (E05 → E06), revisión cruzada de cada PR, integración continua, trazabilidad (E08) y acciones correctivas. En el **producto**: pruebas unitarias, de integración y de extremo a extremo, más mediciones de requisitos no funcionales.

| Nivel | Pruebas | Herramienta |
| --- | --- | --- |
| Unitaria · backend (cálculo y estados) | 22 | Pytest |
| Unitaria · frontend (cliente, formato, descarga, mock) | 42 | `node --test` |
| Integración · API con base de datos temporal | 115 | Pytest con TestClient |
| Extremo a extremo manual (CP-E2E-01 a 03) | 3 | Navegador |
| **Automáticas en total** | **179** (137 backend + 42 frontend) | |

**Cobertura.** Backend: **96 %** de sentencias (1160 sentencias, 47 sin cubrir) y 95,5 % en `services/`, contra el criterio de al menos 80 %. Frontend: 99,46 % de líneas, **pero la cifra engaña**: solo cuenta los 4 archivos que las pruebas importan; los otros 14 archivos (los componentes `.jsx` y tres módulos) se comprobaron a mano (E15 §3).

**Requisitos no funcionales (E15 §5, E20):**

| RNF | Resultado |
| --- | --- |
| RNF-01 Usabilidad | Dos clics de la ficha a la respuesta guardada (SC-03), verificado por el GP |
| RNF-02 Persistencia | Respuesta, evidencia y sesión siguen tras reiniciar el servicio en Docker |
| RNF-03 Seguridad | bcrypt, JWT y roles; como consultor, 403 a 7 escrituras y 401 sin sesión |
| RNF-04 Rendimiento | Medianas de 40 ms (ficha), 124 ms (lista) y 164,5 ms (tablero) con 72 ítems; máximos de 63, 171 y 237 ms, contra el límite de 2 s. Medido en el equipo de Andrés, no en el de laboratorio que pide el caso |
| RNF-05 Mantenibilidad | READMEs, docstrings en 16 módulos del backend, comentarios en el frontend y CI en verde; sin linter en la CI (D-08) |
| RNF-06 Portabilidad | **Cumple con desviación aprobada por el CL**: Jordy lo instaló en otro equipo siguiendo E18, pero escribió código del sistema, así que no cumple «persona que no escribió el código». Se aprobó la opción B: ejecución en segundo equipo más instancia en Railway Free (E15 §7.1, E20 A-10) |
| RNF-07 Accesibilidad | **Parcial**: contraste ≥ 4,6:1 en M1–M3 y ≥ 8,26:1 en Administración, teclado y foco visibles; falta medir Evaluaciones y Tablero |

**¿Qué defectos hubo?** Doce (D-01 a D-12), ninguno abierto con gravedad alta o media. Los más ilustrativos: D-01 el PDF fallaba con porcentaje nulo (todo No aplica); D-04 al integrar los PR #39 y #38 desaparecía la barra de Administración (gravedad alta, corregido antes de fusionar); D-05 el filtro de brechas se reactivaba solo (lo encontró Julio al verificar el PR #54).

**¿Quién verificó qué?** Las suites automáticas, la cobertura, RNF-04 y RNF-05 y los tres recorridos E2E los ejecutó Andrés, que también es autor de M4 y M5. La **verificación independiente** la hicieron Julio (SC-01, B1 y RF-08) y Jordy (SC-03, el reporte E19 y RNF-06). El instalador, la persistencia y el alta de otra familia los ejecutó Ricardo, que es su autor, así que esas pruebas no son independientes.

**¿Cómo saben que las pruebas sirven?** Rompiendo el código a propósito. En SC-01 se rompió el filtro (combinar con «o» en lugar de «y» y no recortar espacios) y fallaron 4 y 3 pruebas; en RF-08 se rompió cada regla y fallaron las dos pruebas de CP-EVAL-19.

**¿Qué NO se probó o queda pendiente?** (a) El cotejo manual de las 72 tareas de 29110-5-1-2 con el texto de la norma (CP-CONT-01, parte 3). (b) Las pantallas del frontend no tienen pruebas automáticas directas. (c) RNF-04 en otro equipo. (d) Pruebas E2E automatizadas (retiradas por AC-04). (e) Contraste en Evaluaciones y Tablero. (f) La limitación del crédito del plan gratuito de Railway (E20 O-06).

**¿Qué es la integración continua del proyecto?** GitHub Actions en cada PR y push: Pytest del backend (Python 3.12), validación de las 14 fichas contra el esquema y pruebas más compilación del frontend (Node 22), en Ubuntu.

### 6.6 Cambios solicitados

| Cambio | Qué se pidió | Decisión | Por qué |
| --- | --- | --- | --- |
| SC-01 (2026-12-07) | Filtrar las brechas por proceso y responsable (parte A) y exportarlas a hoja de cálculo (parte B) | **Aceptada en parte**: se implementó el filtro (PR #54, verificado por Julio); el Excel se difirió | El filtro costaba 1–2 h y solo tocaba el frontend. El Excel, 3–4 h, contradecía el alcance de solo PDF (E01 §3, ADR 0003) y competía con M4 y M5, de prioridad alta |
| SC-02 (2026-12-07) | Acceso con Google | **Rechazada** para esta entrega | Costaba 8–12 h, quedaba fuera del alcance (RNF-03 pide usuario y contraseña con hash), sumaba riesgo de seguridad y no cabía en el calendario |
| SC-03 (2026-12-08) | Acceso directo «Evaluar esta norma» desde la ficha y coherencia visual (RNF-01) | **Implementada** (PR #58, verificada por el GP) | Reduce los clics a dos |

**Criterio de decisión:** se evaluó por **esfuerzo y calendario**, no por costo económico. Cada solicitud sigue el ciclo propuesta → evaluación de impacto → decisión → implementación → verificación independiente → cierre, y **quien implementa no cierra el cambio** (lo cierra el GP). Otras decisiones: B1 (aviso «Cumple sin evidencia») y la corrección de RF-08 (el código ya era correcto; el error estaba en el texto de E05).

### 6.7 Inteligencia artificial y derechos de autor

**¿Usaron IA?** Sí, y está declarado (D02, 50 entradas con fecha, integrante, herramienta y revisión humana). Claude (Jordy y Andrés), Codex (Julio y Ricardo) y Gemini/Antigravity (Julio y Jordy). La herramienta propuso borradores; cada integrante los revisó, corrigió y comprobó con pruebas o revisión cruzada antes de integrarlos.

**¿Copiaron texto de las normas ISO?** No. Las introducciones son paráfrasis propia a partir de fuentes públicas citadas en APA 7. Los documentos de pago no se redistribuyen: la ficha enlaza a la página oficial e indica el tipo de acceso.

### 6.8 Preguntas incómodas

- **«¿Por qué la portabilidad (RNF-06) no está plenamente aprobada?»** Porque quien la ejecutó también escribió código del sistema y E05 exige a alguien que no lo escribió. El cliente aprobó una desviación documentada (opción B) con una segunda instalación y la instancia en Railway. Lo decimos abiertamente en E15 y E20.
- **«¿Por qué el cliente es del mismo equipo?»** Lo indicó el docente; para evitar conflicto de intereses (R7) Ricardo firma como «CL (simulado)», no implementa ni verifica lo que pide, y otra persona verifica lo que él construye.
- **«¿Por qué 137 horas si planificaron 119,5?»** El plan inicial no contaba 8 tareas de Andrés y el trabajo de integración y cierre; se detectó en RA-01, se recortó alcance técnico (AC-01) y el plazo se cumplió.
- **«¿Por qué no hay pruebas E2E automatizadas?»** No cabían antes del cierre (AC-04). Los recorridos se comprobaron por API con TestClient y a mano (CP-E2E-01 a 03).
- **«¿Por qué el 96 % de cobertura es solo del backend?»** Porque la herramienta del frontend solo cuenta los archivos que las pruebas importan; 14 archivos de interfaz no tienen pruebas automáticas y se verificaron a mano.
- **«¿Qué pasa con una norma de pago?»** El sistema no la distribuye: muestra la ficha, el tipo de acceso y el enlace al catálogo oficial.
- **«¿Y si hay dos evaluaciones de la misma norma?»** Para el porcentaje de la organización cuenta la más reciente (por fecha y luego por ID); la anterior queda en el historial.
- **«¿Qué mejorarían con más tiempo?»** Exportar a hoja de cálculo, cotejar las 72 tareas con la norma, medir el contraste en Evaluaciones y Tablero, automatizar los recorridos E2E, agregar un linter a la CI y valorar PostgreSQL si crecen los usuarios.

### 6.9 Glosario

| Sigla | Significado |
| --- | --- |
| VSE | Entidad muy pequeña (*very small entity*): hasta 25 personas |
| GP / IS | Procesos del Perfil Básico: Gestión del Proyecto e Implementación de Software |
| LT, AN, DIS, PR, CL, QA | Roles: líder técnico, analista, diseñador, programador, cliente (simulado) y pruebas/calidad |
| PDCA | Planificar, Hacer, Verificar, Actuar |
| C · P · NC · NA | Cumple, Parcial, No cumple, No aplica |
| RF / RNF | Requisito funcional / no funcional |
| ADR | Registro de decisión de arquitectura (0001 stack, 0002 reglas del cálculo, 0003 librerías de M6) |
| PR | Pull request (solicitud de integración en GitHub); no confundir con el rol PR (programador) |
| CI | Integración continua (GitHub Actions) |
| OpenAPI | Descripción del contrato de la API REST |
| JWT / bcrypt | Token de sesión firmado / algoritmo de hash de contraseñas |
| RA / AC / SC | Reporte de avance / acción correctiva / solicitud de cambio |
| CP | Caso de prueba (por ejemplo CP-CALC-01) |
| E2E | Prueba de extremo a extremo |
| B1 | Decisión del cliente: aviso «Cumple sin evidencia» |

