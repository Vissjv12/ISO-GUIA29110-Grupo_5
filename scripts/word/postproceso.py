"""Ajusta el .docx generado por pandoc al formato de tablas y portada de TurnoSalud."""
import re, sys, zipfile, shutil, os
src = sys.argv[1]; tmp = src + ".tmp"
TBLPR = ('<w:tblPr><w:tblStyle w:val="Table"/><w:tblW w:w="8790" w:type="dxa"/><w:jc w:val="center"/>'
         '<w:tblBorders>' + ''.join(f'<w:{s} w:color="000000" w:space="0" w:sz="4" w:val="single"/>'
         for s in ("top","left","bottom","right","insideH","insideV")) + '</w:tblBorders>'
         '<w:tblCellMar><w:left w:w="108" w:type="dxa"/><w:right w:w="108" w:type="dxa"/></w:tblCellMar>'
         '<w:tblLayout w:type="fixed"/><w:tblLook w:val="0400"/></w:tblPr>')
SHD = '<w:shd w:fill="f2f6f5" w:val="clear"/><w:vAlign w:val="center"/>'
def bold_runs(xml):
    xml = re.sub(r'<w:r>(?!<w:rPr>)', '<w:r><w:rPr><w:b/></w:rPr>', xml)
    return re.sub(r'<w:r><w:rPr>(?!<w:b/>)', '<w:r><w:rPr><w:b/>', xml)
def shade(xml):
    xml = re.sub(r'<w:tcPr>(.*?)</w:tcPr>', lambda m: '<w:tcPr>' + m.group(1) + SHD + '</w:tcPr>', xml, flags=re.S)
    return re.sub(r'<w:tc>(?!<w:tcPr>)', '<w:tc><w:tcPr>' + SHD + '</w:tcPr>', xml)
def nowrap_short(xml):
    """Celdas cortas (IDs, días) en una sola línea, como en TurnoSalud."""
    def cell(m):
        c = m.group(0)
        text = ''.join(re.findall(r'<w:t[^>]*>([^<]*)</w:t>', c))
        if 0 < len(text.strip()) <= 7:
            c = c.replace('<w:tcPr>', '<w:tcPr><w:noWrap/>', 1) if '<w:tcPr>' in c else c.replace('<w:tc>', '<w:tc><w:tcPr><w:noWrap/></w:tcPr>', 1)
        return c
    return re.sub(r'<w:tc>.*?</w:tc>', cell, xml, flags=re.S)
def set_widths(t, total=8790):
    """Ancho fijo de cada columna, proporcional a su texto más largo (sin cortar IDs ni días)."""
    rows = re.findall(r'<w:tr[ >].*?</w:tr>', t, flags=re.S)
    word, text = {}, {}
    for r in rows:
        for k, c in enumerate(re.findall(r'<w:tc>.*?</w:tc>', r, flags=re.S)):
            s_ = ''.join(re.findall(r'<w:t[^>]*>([^<]*)</w:t>', c))
            word[k] = max(word.get(k, 0), max((len(x) for x in s_.split()), default=0))
            text[k] = max(text.get(k, 0), min(len(s_), 60))
    if not word:
        return t
    CH, PAD = 120, 300                      # twips por carácter (Arial 11) y márgenes de celda
    cols = sorted(word)
    mins = [word[k] * CH + PAD for k in cols]
    want = [max(text[k] * CH + PAD, m) for k, m in zip(cols, mins)]
    if sum(mins) >= total:
        widths = [int(total * m / sum(mins)) for m in mins]
    else:
        extra, gap = total - sum(mins), [w - m for w, m in zip(want, mins)]
        g = sum(gap) or 1
        widths = [int(m + extra * d / g) for m, d in zip(mins, gap)]
    t = re.sub(r'<w:tblGrid>.*?</w:tblGrid>', '<w:tblGrid>' + ''.join(f'<w:gridCol w:w="{w}"/>' for w in widths) + '</w:tblGrid>', t, flags=re.S)
    def row(m):
        k = [-1]
        def cell(cm):
            k[0] += 1
            c = re.sub(r'<w:tcW [^>]*/>', '', cm.group(0))
            tag = f'<w:tcW w:w="{widths[min(k[0], len(widths) - 1)]}" w:type="dxa"/>'
            return c.replace('<w:tcPr>', '<w:tcPr>' + tag, 1) if '<w:tcPr>' in c else c.replace('<w:tc>', '<w:tc><w:tcPr>' + tag + '</w:tcPr>', 1)
        return re.sub(r'<w:tc>.*?</w:tc>', cell, m.group(0), flags=re.S)
    return re.sub(r'<w:tr[ >].*?</w:tr>', row, t, flags=re.S)
def fix_table(m):
    t = re.sub(r'<w:tblPr>.*?</w:tblPr>', TBLPR, m.group(0), count=1, flags=re.S)
    t = set_widths(t)
    rows = re.split(r'(<w:tr[ >].*?</w:tr>)', t, flags=re.S)
    first = True
    for k, part in enumerate(rows):
        if part.startswith('<w:tr'):
            rows[k] = bold_runs(part) if first else shade(part)
            first = False
    return ''.join(rows)
with zipfile.ZipFile(src) as zin, zipfile.ZipFile(tmp, 'w', zipfile.ZIP_DEFLATED) as zout:
    for item in zin.infolist():
        data = zin.read(item.filename)
        if item.filename == 'word/document.xml':
            data = re.sub(r'<w:tbl>.*?</w:tbl>', fix_table, data.decode('utf8'), flags=re.S).encode('utf8')
        elif item.filename == 'word/styles.xml':
            s = data.decode('utf8')
            s = re.sub(r'(<w:style [^>]*w:styleId="Portada"[^>]*>.*?)(</w:style>)',
                       lambda m: re.sub(r'<w:pPr>.*?</w:pPr>|<w:pPr/>', '', m.group(1)) +
                       '<w:pPr><w:spacing w:before="120" w:after="120"/><w:jc w:val="center"/></w:pPr>' + m.group(2), s, flags=re.S)
            data = s.encode('utf8')
        elif item.filename == 'word/settings.xml':
            s = data.decode('utf8')
            if 'updateFields' not in s:
                s = s.replace('</w:settings>', '<w:updateFields w:val="true"/></w:settings>')
            data = s.encode('utf8')
        zout.writestr(item, data)
shutil.move(tmp, src)
