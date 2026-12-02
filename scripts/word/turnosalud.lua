-- Reproduce la estructura del documento TurnoSalud: portada centrada con logo,
-- índice de Word, título del documento y secciones numeradas como Título 1 / Título 2.
local LOGO = os.getenv("LOGO_ESPE")
local function cover(blocks) return pandoc.Div(blocks, {["custom-style"]="Portada"}) end
local TOC = [[<w:p><w:pPr><w:pStyle w:val="Portada"/><w:pageBreakBefore/></w:pPr><w:r><w:rPr><w:b/></w:rPr><w:t>ÍNDICE</w:t></w:r></w:p><w:p><w:r><w:fldChar w:fldCharType="begin" w:dirty="true"/></w:r><w:r><w:instrText xml:space="preserve"> TOC \o "1-2" \h \z \u </w:instrText></w:r><w:r><w:fldChar w:fldCharType="separate"/></w:r><w:r><w:t>Clic derecho → Actualizar campo para generar el índice.</w:t></w:r><w:r><w:fldChar w:fldCharType="end"/></w:r></w:p><w:p><w:r><w:br w:type="page"/></w:r></w:p>]]
function Pandoc(doc)
  local out, b, i, in_cover = {}, doc.blocks, 1, true
  if LOGO then table.insert(out, cover({pandoc.Para({pandoc.Image({}, LOGO, "", {width="5cm"})})})) end
  while i <= #b do
    local x = b[i]
    if in_cover then
      if x.t == "HorizontalRule" then
        in_cover = false
        table.insert(out, pandoc.RawBlock("openxml", '<w:p><w:r><w:br w:type="page"/></w:r></w:p>'))
      elseif x.t == "Para" and x.content[1] and x.content[1].t == "Strong" and #x.content > 1 then
        local rest = {table.unpack(x.content, 2)}
        while rest[1] and rest[1].t == "Space" do table.remove(rest, 1) end
        table.insert(out, cover({pandoc.Para({x.content[1]}), pandoc.Para(rest)}))
      elseif x.t == "Table" then
        local paras = {pandoc.Para({pandoc.Strong({pandoc.Str("INTEGRANTES:")})})}
        for _, body in ipairs(x.bodies) do for _, row in ipairs(body.body) do for _, cell in ipairs(row.cells) do
          local s = pandoc.utils.stringify(cell.contents)
          if s ~= "" then table.insert(paras, pandoc.Para({pandoc.Str(s)})) end
        end end end
        table.insert(out, cover(paras))
      else
        table.insert(out, cover({x}))
      end
    else
      if x.t == "Header" and x.level == 1 then
        table.insert(out, pandoc.Div({pandoc.Para(x.content)}, {["custom-style"]="Title"}))
      elseif x.t == "Header" and pandoc.utils.stringify(x.content) == "Índice" then
        table.insert(out, pandoc.RawBlock("openxml", TOC))
        if b[i+1] and b[i+1].t == "OrderedList" then i = i + 1 end
      elseif x.t == "Header" then
        x.level = x.level - 1
        table.insert(out, x)
      elseif x.t == "HorizontalRule" then
        -- separador de la plantilla: se omite en Word
      else
        table.insert(out, x)
      end
    end
    i = i + 1
  end
  return pandoc.Pandoc(out, doc.meta)
end
