import React, { useState } from "react";
import { urlApi } from "../../api.mjs";
import { obtenerReporte } from "./descarga.mjs";

// Botón de M6 para el tablero de M5: <BotonReporte sesion={sesion} evaluacionId={id} />.
// Cualquier rol con sesión puede descargar (matriz de E07a §4).
export function BotonReporte({ sesion, evaluacionId }) {
  const [estado, cambiarEstado] = useState({ generando: false, error: "" });
  const sinApi = !urlApi;

  async function descargar() {
    cambiarEstado({ generando: true, error: "" });
    try {
      const { blob, nombre } = await obtenerReporte({ base: urlApi, token: sesion.access_token, evaluacionId });
      const enlace = document.createElement("a");
      enlace.href = URL.createObjectURL(blob);
      enlace.download = nombre;
      document.body.append(enlace);
      enlace.click();
      enlace.remove();
      setTimeout(() => URL.revokeObjectURL(enlace.href), 1000);
      cambiarEstado({ generando: false, error: "" });
    } catch (error) {
      cambiarEstado({ generando: false, error: error.message });
    }
  }

  return (
    <div className="reporte">
      <button type="button" className="primario" onClick={descargar} disabled={sinApi || estado.generando}>
        {estado.generando ? "Generando PDF…" : "Descargar reporte PDF"}
      </button>
      {sinApi && <p className="ayuda">Disponible al conectar el backend (modo demostración).</p>}
      {estado.error && <p className="error" role="alert">{estado.error}</p>}
    </div>
  );
}
