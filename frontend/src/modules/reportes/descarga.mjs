// M6 (RF-13, ADR 0003): descarga del PDF que genera el backend. No calcula nada: el PDF usa el
// mismo resumen que M5. Sin dependencias de React ni de Vite para poder probarlo con node --test.

const NOMBRE_POR_DEFECTO = "reporte.pdf";

/** Extrae el nombre del archivo de la cabecera Content-Disposition; si no viene, usa uno genérico. */
export function nombreDesdeCabecera(cabecera) {
  if (!cabecera) return NOMBRE_POR_DEFECTO;
  const codificado = /filename\*\s*=\s*UTF-8''([^;]+)/i.exec(cabecera);
  if (codificado) {
    try { return limpiar(decodeURIComponent(codificado[1].trim())); } catch { /* se usa filename= */ }
  }
  const simple = /filename\s*=\s*"?([^";]+)"?/i.exec(cabecera);
  return simple ? limpiar(simple[1].trim()) : NOMBRE_POR_DEFECTO;
}

function limpiar(nombre) {
  const sinRuta = nombre.split(/[\/]/).pop();
  return sinRuta || NOMBRE_POR_DEFECTO;
}

/**
 * Pide GET /evaluaciones/{id}/reporte con el token de la sesión.
 * Devuelve { blob, nombre }; si falla, lanza un Error con el `detail` del backend y el `status`.
 */
export async function obtenerReporte({ base, token, evaluacionId, fetch: pedir = globalThis.fetch }) {
  if (!base) throw new Error("La descarga del reporte necesita la API real (configure VITE_API_URL).");
  if (!Number.isInteger(evaluacionId) || evaluacionId < 1) throw new Error("La evaluación no es válida.");
  const respuesta = await pedir(`${base}/evaluaciones/${evaluacionId}/reporte`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!respuesta.ok) {
    const datos = await respuesta.json().catch(() => null);
    const detail = typeof datos?.detail === "string" ? datos.detail : "No se pudo generar el reporte.";
    throw Object.assign(new Error(detail), { status: respuesta.status });
  }
  const tipo = respuesta.headers.get("Content-Type") || "";
  if (!tipo.startsWith("application/pdf")) throw new Error("El servidor no devolvió un PDF.");
  return { blob: await respuesta.blob(), nombre: nombreDesdeCabecera(respuesta.headers.get("Content-Disposition")) };
}
