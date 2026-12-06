import React, { useEffect, useMemo, useState } from "react";
import { administracion, biblioteca } from "../../api.mjs";

const vacio = { nombre: "", correo: "", password: "", rol: "consultor", habilitado: true };

export function Admin({ sesion }) {
  const api = useMemo(() => administracion(sesion), [sesion]);
  const [usuarios, setUsuarios] = useState([]);
  const [familias, setFamilias] = useState([]);
  const [familia, setFamilia] = useState("");
  const [usuario, setUsuario] = useState(vacio);
  const [id, setId] = useState(null);
  const [texto, setTexto] = useState("");
  const [tipo, setTipo] = useState("application/json");
  const [estado, setEstado] = useState({ ocupado: true, mensaje: "", error: "" });

  async function cargar() {
    const [us, fs] = await Promise.all([api.listarUsuarios(), biblioteca.listarFamilias()]);
    setUsuarios(us); setFamilias(fs);
    setFamilia(anterior => fs.some(f => String(f.id) === anterior) ? anterior : String(fs[0]?.id || ""));
  }
  useEffect(() => { let activo = true;
    Promise.all([api.listarUsuarios(), biblioteca.listarFamilias()]).then(([us, fs]) => {
      if (activo) { setUsuarios(us); setFamilias(fs); setFamilia(String(fs[0]?.id || "")); setEstado({ ocupado: false, mensaje: "", error: "" }); }
    }).catch(e => { if (activo) setEstado({ ocupado: false, mensaje: "", error: e.message }); });
    return () => { activo = false; };
  }, [api]);

  async function ejecutar(accion, mensaje) {
    setEstado({ ocupado: true, mensaje: "", error: "" });
    try { await accion(); await cargar(); setEstado({ ocupado: false, mensaje, error: "" }); }
    catch (e) { setEstado({ ocupado: false, mensaje: "", error: e.message }); }
  }
  async function guardar(e) {
    e.preventDefault(); const datos = { ...usuario };
    delete datos.id;
    if (id && !datos.password) delete datos.password;
    await ejecutar(async () => { await api.guardarUsuario(datos, id); setUsuario(vacio); setId(null); }, "Usuario guardado.");
  }
  async function crearFamilia(e) {
    e.preventDefault(); const form = e.currentTarget; const datos = Object.fromEntries(new FormData(form));
    await ejecutar(async () => { const nueva = await api.crearFamilia(datos); setFamilia(String(nueva.id)); form.reset(); }, "Familia creada; puede importar sus fichas.");
  }
  const campo = (nombre, valor) => setUsuario(actual => ({ ...actual, [nombre]: valor }));
  return <main className="admin-modulo">
    <h1>Administración</h1>
    <p>Gestiona cuentas y publica fichas de normas. Las importaciones conservan las versiones anteriores.</p>
    {estado.error && <p role="alert" className="error">{estado.error}</p>}
    {estado.mensaje && <p role="status">{estado.mensaje}</p>}
    <fieldset disabled={estado.ocupado}>
      <legend>Usuarios</legend>
      <form onSubmit={guardar} className="admin-form">
        <h2>{id ? "Editar usuario" : "Crear usuario"}</h2>
        <label>Nombre<input required value={usuario.nombre} onChange={e => campo("nombre", e.target.value)} /></label>
        <label>Correo<input required type="email" value={usuario.correo} onChange={e => campo("correo", e.target.value)} /></label>
        <label>Contraseña {id && "(vacía para conservarla)"}<input type="password" autoComplete="new-password" minLength={8} required={!id} value={usuario.password} onChange={e => campo("password", e.target.value)} /></label>
        <label>Rol<select aria-label="Rol" value={usuario.rol} onChange={e => campo("rol", e.target.value)}><option value="admin">Administrador</option><option value="evaluador">Evaluador</option><option value="consultor">Consultor</option></select></label>
        <label><input type="checkbox" checked={usuario.habilitado} onChange={e => campo("habilitado", e.target.checked)} /> Cuenta habilitada</label>
        <button type="submit">Guardar usuario</button>
        {id && <button type="button" onClick={() => { setId(null); setUsuario(vacio); }}>Cancelar edición</button>}
      </form>
      <ul>{usuarios.map(u => <li key={u.id} className="admin-usuario"><span>{u.nombre} · {u.correo} · {u.rol} · {u.habilitado ? "Habilitado" : "Deshabilitado"}</span>
        <button type="button" onClick={() => { setId(u.id); setUsuario({ ...u, password: "" }); }}>Editar {u.nombre}</button>
        {u.id !== sesion.usuario.id && u.habilitado && <button type="button" onClick={() => {
          if (window.confirm(`¿Deshabilitar el acceso de ${u.nombre}?`)) ejecutar(() => api.deshabilitarUsuario(u.id), "Acceso deshabilitado; se conserva el historial.");
        }}>Deshabilitar {u.nombre}</button>}
      </li>)}</ul>
    </fieldset>
    <fieldset disabled={estado.ocupado}><legend>Familias y fichas</legend>
      <form onSubmit={crearFamilia} className="admin-form"><h2>Crear familia</h2>
        <label>Nombre de familia<input name="nombre" required /></label>
        <label>Descripción<input name="descripcion" /></label><button type="submit">Crear familia</button>
      </form>
      <form className="admin-form" onSubmit={e => { e.preventDefault(); ejecutar(() => api.importar(familia, texto, tipo), "Ficha publicada. Puedes consultarla en Biblioteca."); }}>
        <h2>Importar o actualizar una ficha</h2>
        <label>Familia<select aria-label="Familia" required value={familia} onChange={e => setFamilia(e.target.value)}><option value="">Seleccione una familia</option>{familias.map(f => <option key={f.id} value={f.id}>{f.nombre}</option>)}</select></label>
        <label>Formato<select aria-label="Formato" value={tipo} onChange={e => setTipo(e.target.value)}><option value="application/json">JSON</option><option value="application/yaml">YAML</option></select></label>
        <label>Ficha<textarea aria-label="Ficha" rows={12} required value={texto} onChange={e => setTexto(e.target.value)} spellCheck={false} /></label>
        <p>La ficha debe cumplir el esquema v1.0 e incluir al menos cinco ítems. Su familia debe coincidir con la seleccionada.</p>
        <button type="submit">Validar y publicar ficha</button>
      </form>
    </fieldset>
  </main>;
}
