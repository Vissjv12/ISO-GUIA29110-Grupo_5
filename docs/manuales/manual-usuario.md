# E17 · Manual de usuario

| Campo | Valor |
| --- | --- |
| ID | E17 |
| Versión | 0.2 |
| Elabora | Cada dueño escribe la sección de su módulo |
| Revisa | Jordy consolida |
| Aprueba | Jordy (GP) |
| Estado | Consolidado (edición completa ilustrada en Quarto: [`docs/manuales/usuario/`](usuario/index.qmd)) |
| Fecha | 2026-12-09 |
| Base en la guía | Tabla 7 (IS: guía de usuario); Tabla 9 |

**Historial de versiones**

| Versión | Fecha | Autor | Cambio |
| --- | --- | --- | --- |
| 0.1 | 2026-12-01 | Equipo | Borradores iniciales por módulo (M1–M7) |
| 0.2 | 2026-12-09 | Jordy (GP) | Enlace a la edición completa en Quarto (9 capítulos, 58 capturas, SC-01, SC-03 y ejemplo E19 de SoftAndes S.A.S.) y actualización del resumen rápido |

---

> **Edición completa ilustrada (Quarto).** El manual de usuario completo, con 9 capítulos numerados, referencias APA 7 y **58 capturas de pantalla** de todos los módulos (`M1` a `M7`), se encuentra en [`docs/manuales/usuario/`](usuario/index.qmd) (`_quarto.yml`). Este archivo conserva la guía rápida integrada por módulo.

## 1. Ingreso al sistema y roles *(Ricardo / Jordy)*

1. Abre la dirección del sistema en el navegador e ingresa tu **Correo electrónico** y **Contraseña**, luego selecciona **Entrar** ([capítulo 2 del manual Quarto](usuario/02-acceso-y-roles.qmd)).
2. El sistema admite tres roles con control de acceso en interfaz y servidor (`RF-15`):
   - **Administrador (`admin`):** consulta toda la biblioteca, crea organizaciones y evaluaciones, adjunta evidencias, descarga reportes PDF y gestiona cuentas, familias y fichas en **Administración**.
   - **Evaluador (`evaluador`):** consulta la biblioteca, registra organizaciones, crea y responde evaluaciones (incluyendo **Evaluar esta norma** desde la ficha), adjunta evidencias y descarga reportes PDF.
   - **Consultor (`consultor`):** acceso de solo lectura a **Biblioteca**, **Evaluaciones** y **Tablero**, con descarga de reportes PDF habilitada.
3. Para finalizar la sesión en cualquier momento, selecciona **Cerrar sesión** en la barra superior.
## 2. Biblioteca, fichas y acceso a documentos (M1–M3) *(Julio)*

1. Ingresa con el correo y la contraseña de tu cuenta. Para la demostración local, usa `demo@example.com` y `iso-demo`.
2. Selecciona una familia de normas. En **Índice**, busca por código o título y abre una parte desde su grupo. Usa **Limpiar búsqueda** para volver a ver todas las partes.
3. En **Mapa**, selecciona una parte dentro de su grupo para abrir la misma ficha.
4. En la ficha, consulta el propósito, la introducción, el contenido, las relaciones y las fuentes. Los códigos de las partes disponibles dentro de la familia abren sus fichas.
5. Selecciona **Descargar o consultar norma** para abrir el catálogo oficial. La etiqueta junto al enlace indica el tipo de acceso. Los usuarios con rol administrador o evaluador también disponen del botón **Evaluar esta norma** (`SC-03`, `RNF-01`), que abre directamente la lista de verificación cuando existe una evaluación identificada. Para volver, usa **Volver al catálogo**.
## 3. Organizaciones y listas de verificación (M4) *(Andrés)*

Esta sección y el tablero necesitan el backend. Para evaluar hay que ingresar con una cuenta de **evaluador** o **administrador**; el **consultor** puede ver todo, pero no cambiar nada.

1. Abre **Evaluaciones**. Elige la organización en la lista o, si todavía no existe, selecciona **Registrar organización** y escribe su nombre, el número de personas y el perfil objetivo. Si solo hay una organización, se elige sola.
2. En **Nueva evaluación**, elige la norma y selecciona **Crear evaluación**. Cada evaluación es nueva: las anteriores de la misma organización y norma no cambian, y así queda el historial.
3. Se abre la **lista de verificación** de la norma, ordenada por apartados. En cada ítem elige **Cumple**, **Parcial**, **No cumple** o **No aplica**. La respuesta se guarda sola y el avance de la parte superior se actualiza sin recargar la página. **Quitar respuesta** deja el ítem sin responder. **Solo pendientes** oculta los ítems ya respondidos.
4. Abre **Detalle y evidencias** de un ítem respondido para anotar el responsable, la fecha, la observación y la acción de mejora, y selecciona **Guardar detalle**. La acción de mejora aparece en las brechas del tablero.
5. En ese mismo detalle, agrega evidencias: un **enlace** que empiece con `http://` o `https://` y una descripción, o un **archivo** de hasta 10 MiB. Por ahora la aplicación no permite descargar los archivos adjuntos.
6. **Ver tablero** lleva al resultado de la organización y **Cerrar lista** vuelve a la lista de evaluaciones.

Cómo se interpretan las cifras: el porcentaje y el estado los calcula el sistema con la fórmula del ADR 0002. Los ítems que quedan sin responder cuentan como no cumplidos en el porcentaje, pero no son brechas. Si todos los ítems de una norma están en **No aplica**, no hay porcentaje y se muestra **—**. La sesión se cierra al recargar la página, pero las respuestas guardadas no se pierden.
## 4. Tablero de estado (M5) *(Andrés)*

1. Abre **Tablero** y elige la organización (y la familia de normas, si hay más de una).
2. En la parte superior ves el **cumplimiento de la organización**: es el promedio simple de las normas evaluadas, tomando la evaluación más reciente de cada una. Una norma «No aplica» no entra al promedio y una norma sin respuestas cuenta como 0. Junto al porcentaje, el estado se escribe con un símbolo y su nombre (por ejemplo, «◑ En progreso»), y debajo se cuentan los ítems por respuesta.
3. El gráfico **Cumplimiento por norma** y su tabla muestran cada norma evaluada. Selecciona **Ver detalle**, o una barra del gráfico, para ver esa norma.
4. En el detalle de la norma ves su porcentaje y su estado, el gráfico **Cumplimiento por apartado** y la lista de **brechas**: los ítems en «Parcial» o «No cumple», primero los no conformes, con su responsable y su acción de mejora, filtrables por **Proceso** y por **Responsable** (`SC-01`). Si no hay brechas, el tablero lo dice.
5. El **historial de la norma** compara sus evaluaciones, de la más antigua a la más reciente, con un gráfico y una tabla. Selecciona **Ver este resultado** para abrir otra evaluación.
6. **Abrir lista de verificación** lleva a esa evaluación para corregir respuestas. Cada gráfico tiene una tabla con los mismos datos en **Ver los datos del gráfico en una tabla**.

Los estados son «No iniciado», «En inicio», «En progreso», «Casi conforme» y «Conforme». «No aplica» se muestra con **—** en lugar del porcentaje.
## 5. Reportes (M6) *(Jordy)*

El módulo **M6 (Reportes)** permite exportar el resultado de una evaluación a un archivo **PDF** descargable (`reporte-<codigo-norma>-<AAAA-MM-DD>.pdf`), conforme al alcance aprobado (solo PDF, según ADR 0003 y E02 v0.2).

### Contenido del reporte PDF

1. **Resumen general:** nombre de la organización, código y título resumido de la norma evaluada, fecha de la evaluación, fecha de emisión del reporte, evaluador o responsable, porcentaje de cumplimiento y estado de aplicación.
2. **Ítems evaluados:** tabla agrupada por apartado con código, enunciado, respuesta (`C`, `P`, `NC`, `NA`), responsable y fecha. Si aún no existen respuestas registradas, muestra el aviso *«Sin ítems evaluados.»*.
3. **Brechas y acciones de mejora:** listado de ítems con estado `NC` o `P` junto con su acción de mejora. Si no existen brechas, muestra *«No se registran brechas pendientes.»*.

### Reglas de presentación

- El reporte **no recalcula** el cumplimiento ni el estado: presenta los valores entregados por el módulo M5.
- El porcentaje se muestra truncado a un decimal con coma decimal (por ejemplo, `39,9 %`), evitando que un redondeo alcance un umbral que la evaluación no cumplió.
- Cuando todos los ítems de la norma son **No aplica (`NA`)**, el campo de cumplimiento se muestra como **—** (sin porcentaje) y el estado como **No aplica**.
- Si una evaluación no tiene respuestas registradas, se muestra `0,0 %` y estado **No iniciado**.

Para descargarlo, abre **Tablero**, pulsa **Ver detalle** en la norma evaluada y selecciona **Descargar reporte PDF** ([capítulo 7 del manual Quarto](usuario/07-reportes.qmd)). El reporte completo de demostración generado para **SoftAndes S.A.S.** sobre `29110-5-1-2` (72 ítems: `59 C`, `8 P`, `3 NC`, `2 NA` → `90,0 %`, **Casi conforme**) se entrega en [`docs/entrega/reporte-softandes-29110-5-1-2.pdf`](../entrega/reporte-softandes-29110-5-1-2.pdf).

## 6. Administración y familias de normas (M7) *(Ricardo)*

Con una cuenta de administrador conectada al servidor, abre **Administración** en la barra de módulos.
Los usuarios evaluador y consultor no tienen ese acceso.

1. En **Usuarios**, completa nombre, correo, contraseña y rol. La contraseña requiere al menos ocho
   caracteres y un máximo de 72 bytes UTF-8. Pulsa **Guardar usuario**.
2. Usa **Editar** para cambiar nombre, correo, rol o habilitación. Deja la contraseña vacía para conservarla.
3. **Deshabilitar** retira el acceso sin borrar la identidad de las evaluaciones previas. Puedes reactivar
   la cuenta editándola. No puedes deshabilitarte ni retirarte tu propio rol de administrador.
4. En **Crear familia**, registra nombre y descripción. Después selecciónala para importar fichas.
5. Pega una ficha completa v1.0, selecciona JSON o YAML y pulsa **Validar y publicar ficha**. Se exigen
   al menos cinco ítems y la misma familia seleccionada. Los errores aparecen en pantalla; una ficha
   inválida no se guarda parcialmente. Reimportar sin cambios devuelve un aviso de conflicto.
6. Para modificar una norma o sus apartados/ítems, publica su ficha completa editada. Se crea una nueva
   versión y las evaluaciones existentes conservan la anterior. Vuelve a **Biblioteca** para consultarla.

La edición y eliminación de familias y contenido se integraron en el PR #45. Los pasos adicionales
y restricciones de integridad se describen a continuación.


### M7: edición y eliminación (Ricardo, 2026-12-07)

Selecciona la familia en Administración. Usa Guardar familia para editar nombre/descripción. Renombrarla
publica las fichas vigentes con el nombre nuevo y conserva las versiones históricas. Eliminar familia
retira su contenido solo si ninguna norma tiene evaluaciones; de lo contrario muestra 409 y no borra nada.

En Contenido, Editar carga la ficha en el editor. Cambia campos, apartados e ítems y publica una versión;
la evaluación anterior conserva sus datos. Los botones Eliminar de norma, apartado o ítem piden confirmación.
El servidor rechaza retirar contenido evaluado. Retirar un ítem/apartado también debe dejar una ficha válida
con al menos cinco ítems: un error 422 no cambia el catálogo. No hay borrado silencioso de evaluaciones.
