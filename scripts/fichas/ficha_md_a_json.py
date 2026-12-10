"""Convierte fichas de docs/fuentes/*.md a contenido/normas/*.json y las valida.

Uso:
    python scripts/fichas/ficha_md_a_json.py docs/fuentes/29110-5-4.md [más archivos .md]
    python scripts/fichas/ficha_md_a_json.py --validar            # solo valida contenido/normas/*.json

La ficha .md debe seguir la plantilla docs/fuentes/_plantilla-ficha.md (secciones 1 a 5).
Requiere: pip install jsonschema
"""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[2]
ESQUEMA = RAIZ / "contenido" / "schema" / "norma.schema.json"
SALIDA = RAIZ / "contenido" / "normas"
MIN_ITEMS = 5  # sección 6 de la guía

# Etiquetas de RF-01 para ISO/IEC 29110 (las mismas que usa M1). Otra familia puede usar las suyas.
GRUPOS = {
    "visión general": "Visión general",
    "perfiles": "Perfiles",
    "evaluación y certificación": "Evaluación y certificación",
    "guías": "Guías",
}


def limpiar(texto: str) -> str:
    """Quita el formato Markdown (negritas, cursivas, enlaces) y espacios sobrantes."""
    texto = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", texto)
    texto = texto.replace("**", "").replace("*", "")
    return re.sub(r"\s+", " ", texto).strip()


def secciones(md: str) -> dict[str, str]:
    """Divide el documento por encabezados '## N.'."""
    partes = re.split(r"^## (\d)\. .*$", md, flags=re.M)
    return {partes[i]: partes[i + 1] for i in range(1, len(partes) - 1, 2)}


def filas(bloque: str) -> list[list[str]]:
    """Filas de las tablas Markdown del bloque, sin encabezado ni separador."""
    resultado, en_tabla = [], False
    for linea in bloque.splitlines():
        if not linea.startswith("|"):
            en_tabla = False
            continue
        celdas = [c.strip() for c in linea.strip().strip("|").split("|")]
        if not en_tabla:  # encabezado
            en_tabla = True
            continue
        if set("".join(celdas)) <= set("-: "):
            continue
        resultado.append(celdas)
    return resultado


def tabla_campos(bloque: str) -> dict[str, str]:
    return {limpiar(f[0]): f[1] for f in filas(bloque) if len(f) >= 2}


def dividir(texto: str, sep: str = ";") -> list[str]:
    partes = [limpiar(p) for p in texto.split(sep) if limpiar(p)]
    return [p[0].upper() + p[1:] for p in partes]


def vinculadas(texto: str) -> list[dict[str, str]]:
    """'ISO/IEC 29110-4-1 (motivo), ISO/IEC 33002 (motivo)' -> [{codigo, relacion}]."""
    salida = []
    patron = r"(ISO(?:/IEC)?(?:/IEEE)?(?: TR)? [\d-]+(?::\d{4})?(?: y (?:ISO/IEC )?[\d-]+(?::\d{4})?)?)\s*\(([^)]*)\)"
    for m in re.finditer(patron, texto):
        prefijo = re.match(r"ISO(?:/IEC)?(?:/IEEE)?(?: TR)? ", m.group(1)).group(0)
        for parte in m.group(1).split(" y "):
            numero = parte.replace(prefijo, "").split(":")[0].strip()
            # Las partes de la familia usan el código corto (enlazan con su ficha); las demás, su designación ISO.
            codigo = numero if numero.startswith("29110") else f"{prefijo.strip()} {numero}"
            salida.append({"codigo": codigo, "relacion": limpiar(m.group(2))})
    return salida


class FichaIncompleta(Exception):
    pass


def buscar(patron: str, texto: str, que: str, grupo: int = 0) -> str:
    m = re.search(patron, texto)
    if not m:
        raise FichaIncompleta(f"falta {que}")
    return m.group(grupo).strip()


def parrafo_tras(bloque: str, marca: str, fin: str) -> str:
    inicio = bloque.index(marca) + len(marca)
    final = bloque.index(fin, inicio)
    return bloque[inicio:final]


def convertir(ruta_md: Path) -> dict:
    md = ruta_md.read_text(encoding="utf-8")
    sec = secciones(md)

    cabecera = re.search(r"^Autor: (.+?) · Revisión cruzada: (.+?) ·", md, flags=re.M)
    autor = cabecera.group(1).strip() if cabecera else ""
    revisor = cabecera.group(2).strip() if cabecera else ""

    tabla6 = filas(sec["1"])[0]
    acceso = tabla_campos(sec["2"])
    campos = tabla_campos(sec["3"])

    codigo_celda = limpiar(campos["Código"])
    tipo_doc = "TR" if "informe técnico" in codigo_celda or " TR " in codigo_celda else "IS"
    codigo_oficial = re.sub(r"\s*\(informe técnico\)$", "", codigo_celda)

    tipo_acceso = limpiar(acceso["Tipo de acceso para el botón (M3)"]).split(".")[0].strip().lower()
    verif = limpiar(acceso["Fecha de verificación del enlace"])
    fecha = buscar(r"\d{4}-\d{2}-\d{2}", verif, "fecha AAAA-MM-DD en «Fecha de verificación del enlace»")
    verificador = buscar(r"Verificó: ([^·]+)", verif, "«Verificó: Nombre» en «Fecha de verificación del enlace»", 1)
    enlace = buscar(r"https?://\S+", acceso["Enlace oficial"], "URL en «Enlace oficial»")

    intro = parrafo_tras(sec["3"], "**Introducción (borrador, paráfrasis propia).**", "**Contenido principal.**")
    intro = "\n\n".join(limpiar(p) for p in intro.strip().split("\n\n"))
    contenido = re.findall(r"^- (.+(?:\n  .+)*)", sec["3"].split("**Contenido principal.**")[1], flags=re.M)

    bloque4 = sec["4"]
    nota_lista = limpiar(bloque4.strip().split("\n\n")[0])
    tipo_lista = "conoce_prepara" if "conoce y prepara" in bloque4 else "tareas"
    apartados: list[dict] = []
    for f in filas(bloque4):
        apartado, codigo, enunciado, producto, rol = (limpiar(c) for c in f[:5])
        m = re.match(r"^(\S+)\s+(.+?)\s*\((\d+)\)$", apartado)
        if m:
            apartados.append({"codigo": m.group(1), "nombre": m.group(2), "orden": int(m.group(3)), "items": []})
        apartados[-1]["items"].append(
            {"codigo": codigo, "enunciado": enunciado, "producto_esperado": producto, "rol_responsable": rol}
        )

    fuentes = []
    for ref in re.split(r"\n\s*\n", sec["5"].strip()):
        ref = limpiar(ref)
        if not ref:
            continue
        url = re.search(r"https?://\S+$", ref)
        fuente = {"referencia_apa": ref}
        if url:
            fuente["url"] = url.group(0)
        fuentes.append(fuente)

    norma = {
        "version_esquema": "1.0",
        "familia": "ISO/IEC 29110",
        "codigo": ruta_md.stem,
        "codigo_oficial": codigo_oficial,
        "titulo": limpiar(campos["Título oficial"]),
        "titulo_resumido": limpiar(tabla6[1]),
        "grupo": GRUPOS.get(limpiar(campos["Grupo (RF-01)"]).lower(), limpiar(campos["Grupo (RF-01)"])),
        "tipo_documento": tipo_doc,
        "edicion": limpiar(campos["Edición vigente"]),
        "proposito": limpiar(campos["Propósito"]),
        "introduccion": intro,
        "audiencia": dividir(campos["Audiencia"]),
        "perfiles_relacionados": dividir(campos["Perfiles relacionados"]),
        "contenido_principal": [limpiar(c) for c in contenido],
        "normas_vinculadas": vinculadas(campos["Normas vinculadas"]),
        "enlace_oficial": enlace,
        "tipo_acceso": tipo_acceso,
        "verificacion_enlace": {"fecha": fecha, "verificado_por": verificador},
        "fuentes": fuentes,
        "tipo_lista": tipo_lista,
        "nota_lista": nota_lista,
        "apartados": apartados,
        "autor": autor,
    }
    if revisor and "PENDIENTE" not in revisor:
        norma["revisor"] = revisor
    return norma


MARCA_AVISO = ": aviso: "


def es_error(mensaje: str) -> bool:
    """Los avisos (por ejemplo, [PENDIENTE]) no impiden escribir el JSON; los errores sí."""
    return MARCA_AVISO not in mensaje


def validar(norma: dict, nombre: str) -> list[str]:
    import jsonschema

    esquema = json.loads(ESQUEMA.read_text(encoding="utf-8"))
    validador = jsonschema.Draft202012Validator(esquema, format_checker=jsonschema.FormatChecker())
    errores = [f"{nombre}: {'/'.join(map(str, e.path))}: {e.message}" for e in validador.iter_errors(norma)]
    total = sum(len(a["items"]) for a in norma.get("apartados", []))
    if total < MIN_ITEMS:
        errores.append(f"{nombre}: tiene {total} ítems; la guía pide al menos {MIN_ITEMS} (sección 6)")
    codigos = [i["codigo"] for a in norma.get("apartados", []) for i in a["items"]]
    repetidos = {c for c in codigos if codigos.count(c) > 1}
    if repetidos:
        errores.append(f"{nombre}: códigos de ítem repetidos: {sorted(repetidos)}")
    if "PENDIENTE" in json.dumps(norma, ensure_ascii=False):
        errores.append(f"{nombre}{MARCA_AVISO}contiene [PENDIENTE]")
    return errores


def main(argv: list[str]) -> int:
    errores: list[str] = []
    if argv == ["--validar"]:
        for ruta in sorted(SALIDA.glob("*.json")):
            if ruta.name.startswith("_"):
                continue
            errores += validar(json.loads(ruta.read_text(encoding="utf-8")), ruta.name)
    elif argv:
        for arg in argv:
            ruta_md = Path(arg)
            try:
                norma = convertir(ruta_md)
            except FichaIncompleta as e:
                errores.append(f"{ruta_md.name}: {e}")
                continue
            except (KeyError, ValueError, IndexError) as e:
                errores.append(f"{ruta_md.name}: no sigue la plantilla (revisa la sección o el campo {e})")
                continue
            errores_norma = validar(norma, ruta_md.name)
            errores += errores_norma
            destino = SALIDA / f"{ruta_md.stem}.json"
            if any(es_error(e) for e in errores_norma):
                # No se sobrescribe un JSON válido anterior con una ficha que no pasa la validación.
                print(f"{ruta_md.name}: no se escribió {destino.relative_to(RAIZ)} porque tiene errores de validación")
                continue
            destino.write_text(json.dumps(norma, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
            total = sum(len(a["items"]) for a in norma["apartados"])
            print(f"{ruta_md.name} -> {destino.relative_to(RAIZ)} ({len(norma['apartados'])} apartados, {total} ítems)")
    else:
        print(__doc__)
        return 2
    for e in errores:
        print("ERROR" if es_error(e) else "AVISO", e)
    return 1 if any(es_error(e) for e in errores) else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
