# E17 · Manual de usuario

| Campo | Valor |
| --- | --- |
| ID | E17 |
| Versión | 0.1 |
| Elabora | Cada dueño escribe la sección de su módulo |
| Revisa | Jordy consolida |
| Aprueba | — |
| Estado | Borrador |
| Fecha | AAAA-MM-DD |
| Base en la guía | Tabla 7 (IS: guía de usuario); Tabla 9 |

**Historial de versiones**

| Versión | Fecha | Autor | Cambio |
| --- | --- | --- | --- |
| 0.1 | AAAA-MM-DD | | Creación |

---


## 1. Ingreso al sistema y roles *(Ricardo)*
## 2. Biblioteca, fichas y acceso a documentos (M1–M3) *(Julio)*

1. Ingresa con el correo y la contraseña de tu cuenta. Para la demostración local, usa `demo@example.com` y `iso-demo`.
2. Selecciona una familia de normas. En **Índice**, busca por código o título y abre una parte desde su grupo. Usa **Limpiar búsqueda** para volver a ver todas las partes.
3. En **Mapa**, selecciona una parte dentro de su grupo para abrir la misma ficha.
4. En la ficha, consulta el propósito, la introducción, el contenido, las relaciones y las fuentes. Los códigos de las partes disponibles dentro de la familia abren sus fichas.
5. Selecciona **Descargar o consultar norma** para abrir el catálogo oficial. La etiqueta junto al enlace indica el tipo de acceso. Para volver, usa **Volver al catálogo**.
## 3. Organizaciones y listas de verificación (M4) *(Andrés)*
## 4. Tablero de estado (M5) *(Andrés)*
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

*Nota de integración:* los pasos de pantalla del botón **Exportar PDF** en el tablero de M5 y las capturas de uso se completarán cuando M5 y la ruta `GET /evaluaciones/{id}/reporte` se integren en `develop`.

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

Esta entrega cubre cuentas, alta de familias y publicación de versiones. La edición/eliminación de familias
existentes y la eliminación de contenido no están disponibles todavía. M7 sigue parcialmente implementado.
