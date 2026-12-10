# Informe técnico (D01) — PDF, APA 7

Secciones exigidas (Tabla 9, entregable 3): introducción, requisitos, arquitectura, modelo de datos, justificación
tecnológica y pruebas. La sección 10 de la guía pide además declarar el uso de IA en el informe.

| Archivo | Contenido |
| --- | --- |
| [informe-tecnico.md](informe-tecnico.md) | Informe completo, en un solo documento para exportarlo a Word y PDF |
| [declaracion-ia.md](declaracion-ia.md) | Registro detallado del uso de IA (D02); el informe resume su contenido en §11 |
| `word/informe-tecnico.docx` | Exportación a Word con el formato del equipo |

**Revisión por sección.** Jordy consolida y da formato. Cada autor revisa la suya en un PR: Julio §2 y §3,
Ricardo §4, §5 y §6, Andrés §7. Los `[PENDIENTE]` se completan cuando se integran M4, M5 y M7.

**Exportar a Word** (desde la raíz; requiere pandoc o Quarto y el documento de referencia del equipo, que no se sube):

```powershell
python scripts/word/exportar_word.py "docs/EJEMPLO/TurnoSalud_G5_V2_4_integrantes_760_horas (1).docx" docs/informe/word docs/informe/informe-tecnico.md
```

Al abrir el `.docx`, aceptar la actualización del índice. Luego, en Word: Archivo → Guardar como → PDF.
**Formato APA 7:** Times New Roman 12, interlineado 1,5, sangría de 1,27 cm, citas y referencias APA.
