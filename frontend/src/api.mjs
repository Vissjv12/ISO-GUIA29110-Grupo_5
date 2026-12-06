import * as mock from "./mocks/biblioteca.mjs";

const base = import.meta.env.VITE_API_URL?.trim().replace(/\/+$/, "");
export const urlApi = base;
export const esDemostracion = !base;

async function solicitar(ruta, opciones) {
  const respuesta = await fetch(base + ruta, opciones);
  const datos = await respuesta.json().catch(() => null);
  if (!respuesta.ok) {
    const detail = typeof datos?.detail === "string" ? datos.detail : "No se pudo completar la solicitud.";
    throw Object.assign(new Error(detail), { status: respuesta.status });
  }
  if (datos === null) throw new Error("La API no devolvió una respuesta JSON.");
  return datos;
}

export const biblioteca = esDemostracion ? mock : {
  listarFamilias: () => solicitar("/familias"),
  listarNormas: (id) => solicitar(`/familias/${id}/normas`),
  obtenerNorma: (id, codigo) => solicitar(`/familias/${id}/normas/${encodeURIComponent(codigo)}`),
};

export async function iniciarSesion(correo, password) {
  if (!esDemostracion) {
    return solicitar("/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ correo, password }),
    });
  }
  if (correo !== "demo@example.com" || password !== "iso-demo") {
    throw new Error("Correo o contraseña de demostración incorrectos.");
  }
  return { usuario: { nombre: "Usuario de demostración", rol: "consultor" } };
}
