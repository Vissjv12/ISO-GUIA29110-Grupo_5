"""Exporta documentos Markdown de docs/ a Word con el formato del documento de referencia del equipo
(portada ESPE centrada con logo, índice de Word, títulos numerados y tablas con bordes y sombreado).

Uso (desde la raíz del repositorio):
    python scripts/word/exportar_word.py <referencia.docx> <salida_dir> <archivo.md> [<archivo.md> ...]

Ejemplo:
    python scripts/word/exportar_word.py "docs/EJEMPLO/TurnoSalud_G5_V2_4_integrantes_760_horas (1).docx" \
        docs/gestion/word docs/gestion/actas/E00-acta-arranque.md docs/gestion/02-plan-proyecto.md

Requiere pandoc (o Quarto, que lo incluye). Al abrir el .docx, Word pide actualizar el índice: aceptar.
"""
import os
import shutil
import subprocess
import sys
import tempfile
import zipfile

AQUI = os.path.dirname(os.path.abspath(__file__))


def comando_pandoc():
    if shutil.which("pandoc"):
        return ["pandoc"]
    if shutil.which("quarto"):
        return ["quarto", "pandoc"]
    sys.exit("No se encontró pandoc ni quarto en el PATH.")


def extraer_logo(referencia, destino):
    """El logo de la portada es la imagen más grande del documento de referencia."""
    with zipfile.ZipFile(referencia) as z:
        imagenes = [i for i in z.infolist() if i.filename.startswith("word/media/")]
        if not imagenes:
            return None
        logo = max(imagenes, key=lambda i: i.file_size)
        ruta = os.path.join(destino, os.path.basename(logo.filename))
        with open(ruta, "wb") as f:
            f.write(z.read(logo))
        return ruta


def main():
    if len(sys.argv) < 4:
        sys.exit(__doc__)
    referencia, salida, archivos = sys.argv[1], sys.argv[2], sys.argv[3:]
    os.makedirs(salida, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        entorno = dict(os.environ)
        logo = extraer_logo(referencia, tmp)
        if logo:
            entorno["LOGO_ESPE"] = logo
        for md in archivos:
            docx = os.path.join(salida, os.path.splitext(os.path.basename(md))[0] + ".docx")
            subprocess.run(comando_pandoc() + [
                md, "-f", "markdown-auto_identifiers", "-t", "docx",
                "--reference-doc", referencia,
                "--lua-filter", os.path.join(AQUI, "turnosalud.lua"),
                "-o", docx,
            ], check=True, env=entorno)
            subprocess.run([sys.executable, os.path.join(AQUI, "postproceso.py"), docx], check=True)
            print("Generado:", docx)


if __name__ == "__main__":
    main()
