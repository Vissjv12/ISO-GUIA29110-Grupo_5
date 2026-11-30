# Scripts

- `verificar_enlaces.py` (Julio): verifica los enlaces oficiales de `contenido/normas` y guarda un log fechado.
- `word/exportar_word.py` (Jordy): exporta documentos de `docs/` a Word con el formato de los trabajos del
  equipo (portada ESPE, índice, títulos numerados, tablas con bordes). Uso en la cabecera del script.
- `fichas/ficha_md_a_json.py` (Jordy): convierte las fichas de `docs/fuentes/*.md` a `contenido/normas/*.json`
  y las valida contra `contenido/schema/norma.schema.json` (con `--validar` revisa todas). Requiere `jsonschema`.
