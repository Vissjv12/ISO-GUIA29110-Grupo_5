# Informe técnico (D01) — PDF, APA 7

Secciones exigidas (Tabla 9): introducción, requisitos, arquitectura, modelo de datos, justificación
tecnológica y pruebas. Cada autor hace commit de su archivo; Jordy consolida y da formato.

| Archivo | Autor |
| --- | --- |
| 00-portada.md | Jordy |
| 01-introduccion.md | Julio |
| 02-requisitos.md | Julio |
| 03-arquitectura.md | Ricardo |
| 04-modelo-datos.md | Ricardo |
| 05-justificacion-tecnologica.md | Ricardo |
| 06-pruebas.md | Andrés |
| 07-gestion-proyecto.md | Jordy |
| declaracion-ia.md | Todos (Jordy consolida) |
| referencias.md | Todos |

**Formato APA 7:** Times New Roman 12, interlineado 1,5, sangría 1,27 cm, citas y referencias APA.
Exportación sugerida: `pandoc docs/informe/0*.md docs/informe/declaracion-ia.md docs/informe/referencias.md -o informe.docx --reference-doc=plantilla-apa.docx` y luego PDF.
