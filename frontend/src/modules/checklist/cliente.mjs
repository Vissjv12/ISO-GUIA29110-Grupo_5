// Cliente de la API de M4 y M5 (organizaciones, evaluaciones, respuestas, evidencias, historial y resumen).
//
// No importa api.mjs (que usa import.meta.env de Vite) para poder probarse con `node --test`: recibe la
// función `solicitar` y la sesión. El token vive en la sesión de React y solo se envía al servidor configurado.

export const LIMITE_ARCHIVO = 10 * 1024 * 1024; // el backend responde 413 por encima de 10 MiB

function consulta(parametros) {
  const partes = Object.entries(parametros).filter(([, valor]) => valor !== undefined && valor !== null && valor !== "");
  return partes.length ? `?${new URLSearchParams(partes.map(([clave, valor]) => [clave, String(valor)]))}` : "";
}

export function crearCliente(solicitar, sesion) {
  const autorizacion = { Authorization: `Bearer ${sesion.access_token}` };
  const enviar = (ruta, metodo = "GET", cuerpo) =>
    solicitar(ruta, {
      method: metodo,
      headers: cuerpo instanceof FormData ? autorizacion : { ...autorizacion, "Content-Type": "application/json" },
      ...(cuerpo === undefined ? {} : { body: cuerpo instanceof FormData ? cuerpo : JSON.stringify(cuerpo) }),
    });

  return {
    listarOrganizaciones: () => enviar("/organizaciones"),
    crearOrganizacion: (datos) => enviar("/organizaciones", "POST", datos),
    resumenOrganizacion: (id, familiaId) => enviar(`/organizaciones/${id}/resumen${consulta({ familia_id: familiaId })}`),
    listarEvaluaciones: (filtros = {}) =>
      enviar(`/evaluaciones${consulta({ organizacion_id: filtros.organizacionId, norma_id: filtros.normaId })}`),
    crearEvaluacion: (organizacionId, normaId) =>
      enviar("/evaluaciones", "POST", { organizacion_id: organizacionId, norma_id: normaId }),
    resumenEvaluacion: (id) => enviar(`/evaluaciones/${id}/resumen`),
    // `valor` null deja el ítem sin responder. Los campos que no se envían conservan su valor anterior.
    responder: (evaluacionId, itemId, valor, campos = {}) =>
      enviar(`/evaluaciones/${evaluacionId}/respuestas/${itemId}`, "PUT", { valor, ...campos }),
    listarEvidencias: (respuestaId) => enviar(`/respuestas/${respuestaId}/evidencias`),
    agregarEnlace: (respuestaId, ruta, descripcion) =>
      enviar(`/respuestas/${respuestaId}/evidencias`, "POST", { tipo: "enlace", ruta, descripcion }),
    adjuntarArchivo: (respuestaId, archivo, descripcion = "") => {
      const formulario = new FormData();
      formulario.append("archivo", archivo);
      formulario.append("descripcion", descripcion);
      return enviar(`/respuestas/${respuestaId}/archivos`, "POST", formulario);
    },
  };
}
