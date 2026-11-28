import visionGeneral from "./datos/_ejemplo-29110-1-1.json" with { type: "json" };
import especificacionPerfiles from "./datos/_ejemplo-29110-4-1.json" with { type: "json" };

const familia = { id: 1, nombre: "ISO/IEC 29110" };
const normas = [visionGeneral, especificacionPerfiles];

export async function listarFamilias() {
  return [{ ...familia }];
}

export async function listarNormas(idFamilia) {
  if (idFamilia !== familia.id) {
    return [];
  }

  return normas.map(({ codigo, titulo, grupo, edicion }) => ({
    codigo,
    titulo,
    grupo,
    edicion,
  }));
}

export async function obtenerNorma(codigo) {
  const norma = normas.find((ficha) => ficha.codigo === codigo);
  return norma ? structuredClone(norma) : null;
}
