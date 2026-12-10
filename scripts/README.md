# Scripts

Ejecuta los comandos desde la raíz del repositorio con Python 3.12, la versión que usa la CI.

## Conversión y validación de fichas

Instala `jsonschema` en tu entorno de Python y valida las fichas existentes:

```powershell
python -m pip install "jsonschema>=4.21,<5.0"
python scripts/fichas/ficha_md_a_json.py --validar
```

Para convertir una ficha Markdown basada en la [plantilla](../docs/fuentes/_plantilla-ficha.md), ejecuta:

```powershell
python scripts/fichas/ficha_md_a_json.py docs/fuentes/29110-5-4.md
```

El conversor comprueba el [esquema de normas](../contenido/schema/norma.schema.json) y escribe el JSON en `contenido/normas/`. El registro del cotejo de enlaces oficiales está en [T-J08](../docs/fuentes/verificacion/2026-12-09-repeticion-t-j08.md).

## Exportación a Word

Instala [Pandoc](https://pandoc.org/installing.html) o [Quarto](https://quarto.org/docs/get-started/) y comprueba que el ejecutable está en `PATH` con `pandoc --version` o `quarto --version`. El exportador usa la biblioteca estándar de Python, el filtro `word/turnosalud.lua` y el posprocesador `word/postproceso.py`.

Usa la ruta absoluta de tu documento Word de referencia. Para que Pandoc encuentre las imágenes del informe, ejecuta la exportación desde la carpeta del Markdown:

```powershell
Push-Location docs/informe
python ../../scripts/word/exportar_word.py "C:/ruta/plantilla.docx" "../../salida-word" "informe-tecnico.md"
Pop-Location
```

El archivo generado es `salida-word/informe-tecnico.docx`. Al abrirlo en Word, actualiza el índice.
