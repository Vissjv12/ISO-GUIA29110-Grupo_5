# E17 · Manual de usuario (Quarto)

Fuente del manual de usuario del sistema ISO-Guía 29110. Es un libro de Quarto con salida HTML (para revisar)
y PDF (entregable 5 de la Tabla 9, formato APA 7).

## Revisar mientras se redacta

Desde esta carpeta:

```powershell
quarto preview
```

Se abre el manual en el navegador y se actualiza solo al guardar cualquier `.qmd`. Para salir: `Ctrl+C`.

## Generar el PDF y el HTML

```powershell
quarto render                 # HTML y PDF en _book/
quarto render --to pdf        # solo el PDF
```

El PDF queda en `_book/` y no se versiona; la versión de entrega se copia a `docs/manuales/` al cerrar.

## Estructura

| Archivo | Capítulo |
| --- | --- |
| `index.qmd` | 1. Introducción |
| `02-acceso.qmd` | 2. Acceso al sistema |
| `03-biblioteca.qmd` | 3. Biblioteca de normas (M1) |
| `04-ficha.qmd` | 4. Ficha de la norma y acceso al documento (M2, M3) |
| `05-evaluaciones.qmd` | 5. Evaluaciones y lista de verificación (M4) |
| `06-tablero.qmd` | 6. Tablero de estado de aplicación (M5) |
| `07-reportes.qmd` | 7. Reportes en PDF (M6) |
| `08-administracion.qmd` | 8. Administración (M7) |
| `09-problemas-glosario.qmd` | 9. Problemas frecuentes y glosario |
| `referencias.qmd` | Referencias |

`_quarto.yml` (configuración), `preamble.tex` (encabezado y pie del PDF), `before-body.tex` (portadas),
`custom.scss` (estilos del HTML), `imagenes/` (logo) y `capturas/` (capturas de pantalla).

## Capturas

Nombre: `capturas/<capítulo>-<número>-<descripción>.png`, por ejemplo `capturas/02-01-inicio-sesion.png`.
Se toman con la ventana del navegador maximizada y sin datos personales reales.

## Partes pendientes

Las funciones que aún no están integradas se marcan en el texto con un recuadro «Pendiente» y en el título con
«(pendiente)». Se completan cuando el dueño del módulo integre su PR.
