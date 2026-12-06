import React, { useCallback, useState } from "react";
import { validarArchivo, validarEnlace } from "./formato.mjs";
import { usarCarga } from "./usarCarga.mjs";

const esEnlaceWeb = (ruta) => /^https?:\/\//i.test(ruta);

export function Evidencias({ api, respuestaId, escribe, alCambiar }) {
  const cargar = useCallback(() => api.listarEvidencias(respuestaId), [api, respuestaId]);
  const { datos, error, recargar } = usarCarga(cargar);

  return (
    <div className="evidencias">
      <h4>Evidencias</h4>
      {error && <p className="error" role="alert">{error}</p>}
      {!datos && !error && <p role="status">Cargando evidencias…</p>}
      {datos?.length === 0 && <p className="ayuda">Este ítem todavía no tiene evidencias.</p>}
      {datos?.length > 0 && (
        <ul className="evidencias-lista">
          {datos.map((evidencia) => (
            <li key={evidencia.id}>
              {evidencia.tipo === "enlace" && esEnlaceWeb(evidencia.ruta) ? (
                <a href={evidencia.ruta} target="_blank" rel="noopener noreferrer">{evidencia.descripcion}</a>
              ) : (
                <span>{evidencia.descripcion}</span>
              )}{" "}
              <span className="etiqueta">{evidencia.tipo === "enlace" ? "enlace" : "archivo adjunto"}</span>
            </li>
          ))}
        </ul>
      )}
      {datos?.some((evidencia) => evidencia.tipo === "archivo") && (
        <p className="ayuda">Los archivos quedan guardados en el servidor; por ahora la aplicación no permite descargarlos.</p>
      )}
      {escribe && (
        <>
          <FormularioEnlace api={api} respuestaId={respuestaId} alGuardar={() => { recargar(); alCambiar(); }} />
          <FormularioArchivo api={api} respuestaId={respuestaId} alGuardar={() => { recargar(); alCambiar(); }} />
        </>
      )}
    </div>
  );
}

function FormularioEnlace({ api, respuestaId, alGuardar }) {
  const [campos, cambiarCampos] = useState({ ruta: "", descripcion: "" });
  const [estado, cambiarEstado] = useState({ enviando: false, error: "" });

  async function enviar(evento) {
    evento.preventDefault();
    const problema = validarEnlace(campos.ruta) || (campos.descripcion.trim() ? "" : "Escribe una descripción.");
    if (problema) return cambiarEstado({ enviando: false, error: problema });
    cambiarEstado({ enviando: true, error: "" });
    try {
      await api.agregarEnlace(respuestaId, campos.ruta.trim(), campos.descripcion.trim());
      cambiarCampos({ ruta: "", descripcion: "" });
      cambiarEstado({ enviando: false, error: "" });
      alGuardar();
    } catch (error) {
      cambiarEstado({ enviando: false, error: error.message });
    }
  }

  return (
    <form className="evidencia-form" onSubmit={enviar} noValidate>
      <h5>Agregar un enlace</h5>
      <label>Enlace (http o https)
        <input type="url" value={campos.ruta} onChange={(e) => cambiarCampos({ ...campos, ruta: e.target.value })} placeholder="https://" />
      </label>
      <label>Descripción
        <input value={campos.descripcion} onChange={(e) => cambiarCampos({ ...campos, descripcion: e.target.value })} />
      </label>
      {estado.error && <p className="error" role="alert">{estado.error}</p>}
      <button type="submit" disabled={estado.enviando}>{estado.enviando ? "Guardando…" : "Agregar enlace"}</button>
    </form>
  );
}

function FormularioArchivo({ api, respuestaId, alGuardar }) {
  const [descripcion, cambiarDescripcion] = useState("");
  const [archivo, cambiarArchivo] = useState(null);
  const [reinicio, cambiarReinicio] = useState(0); // cambia la `key` del campo de archivo para vaciarlo
  const [estado, cambiarEstado] = useState({ enviando: false, error: "" });

  async function enviar(evento) {
    evento.preventDefault();
    const problema = validarArchivo(archivo);
    if (problema) return cambiarEstado({ enviando: false, error: problema });
    cambiarEstado({ enviando: true, error: "" });
    try {
      await api.adjuntarArchivo(respuestaId, archivo, descripcion.trim());
      cambiarDescripcion("");
      cambiarArchivo(null);
      cambiarReinicio((n) => n + 1);
      cambiarEstado({ enviando: false, error: "" });
      alGuardar();
    } catch (error) {
      cambiarEstado({ enviando: false, error: error.message });
    }
  }

  return (
    <form className="evidencia-form" onSubmit={enviar} noValidate>
      <h5>Adjuntar un archivo (máximo 10 MiB)</h5>
      <label>Archivo
        <input key={reinicio} type="file" onChange={(e) => cambiarArchivo(e.target.files[0] ?? null)} />
      </label>
      <label>Descripción (opcional)
        <input value={descripcion} onChange={(e) => cambiarDescripcion(e.target.value)} />
      </label>
      {estado.error && <p className="error" role="alert">{estado.error}</p>}
      <button type="submit" disabled={estado.enviando}>{estado.enviando ? "Subiendo…" : "Adjuntar archivo"}</button>
    </form>
  );
}
