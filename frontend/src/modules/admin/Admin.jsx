import React, { useEffect, useMemo, useState } from "react";
import { administracion, biblioteca } from "../../api.mjs";

const VACIO_USUARIO = { nombre: "", correo: "", password: "", rol: "consultor", habilitado: true };
const ETIQUETAS_ROL = { admin: "Administrador", evaluador: "Evaluador", consultor: "Consultor" };

function plantillaFichaV1(nombreFamilia) {
  return JSON.stringify(
    {
      version_esquema: "1.0",
      familia: nombreFamilia || "ISO/IEC 29110",
      codigo: "EJEMPLO-1",
      codigo_oficial: "EJEMPLO-1:2026",
      titulo: "Título oficial de la norma de ejemplo",
      titulo_resumido: "Norma de ejemplo",
      grupo: "General",
      tipo_documento: "Guía",
      edicion: "2026",
      proposito: "Describe en una frase el propósito de esta norma.",
      introduccion: "Resumen propio con cita de fuente.",
      audiencia: ["Entidades muy pequeñas (VSE)"],
      perfiles_relacionados: ["Básico"],
      contenido_principal: ["Tema principal 1"],
      normas_vinculadas: [],
      enlace_oficial: "https://www.iso.org/standards.html",
      tipo_acceso: "gratuito",
      verificacion_enlace: { fecha: "2026-12-09", resultado: "verificado" },
      fuentes: [{ referencia_apa: "ISO/IEC. (2026). Referencia oficial.", url: "https://www.iso.org/standards.html" }],
      tipo_lista: "orientativa",
      nota_lista: "Ítems de verificación base (mínimo 5 ítems).",
      apartados: [
        {
          codigo: "AP.1",
          nombre: "Apartado inicial",
          items: [
            { codigo: "AP.1.1", enunciado: "Primer requisito verificable" },
            { codigo: "AP.1.2", enunciado: "Segundo requisito verificable" },
            { codigo: "AP.1.3", enunciado: "Tercer requisito verificable" },
            { codigo: "AP.1.4", enunciado: "Cuarto requisito verificable" },
            { codigo: "AP.1.5", enunciado: "Quinto requisito verificable" },
          ],
        },
      ],
    },
    null,
    2,
  );
}

/**
 * Administración (M7, RF-15): crea y edita usuarios con su rol (administrador, evaluador o consultor), crea y edita
 * familias de normas, importa o actualiza una ficha desde JSON o YAML y muestra los apartados e ítems de la familia
 * elegida, organizados por pestañas y tablas. Los permisos los vuelve a comprobar el backend en cada operación (RNF-03).
 */
export function Admin({ sesion }) {
  const api = useMemo(() => administracion(sesion), [sesion]);
  const [pestana, setPestana] = useState("usuarios");
  const [usuarios, setUsuarios] = useState([]);
  const [familias, setFamilias] = useState([]);
  const [familia, setFamilia] = useState("");
  const [normas, setNormas] = useState([]);
  const [revisionNormas, setRevisionNormas] = useState(0);
  const [estado, setEstado] = useState({ ocupado: true, mensaje: "", error: "" });

  // Estado del formulario de usuarios (modal/panel desplegable)
  const [formUsuarioAbierto, setFormUsuarioAbierto] = useState(false);
  const [usuario, setUsuario] = useState(VACIO_USUARIO);
  const [idUsuario, setIdUsuario] = useState(null);
  const [verPassword, setVerPassword] = useState(false);
  const [erroresUsuario, setErroresUsuario] = useState({});

  // Estado de familias (crear / editar)
  const [formFamiliaModo, setFormFamiliaModo] = useState(null); // null | "crear" | "editar"
  const [familiaForm, setFamiliaForm] = useState({ id: null, nombre: "", descripcion: "" });
  const [errorFamilia, setErrorFamilia] = useState("");

  // Estado de importación y edición de fichas
  const [editorAbierto, setEditorAbierto] = useState(false);
  const [fichaEditada, setFichaEditada] = useState(null);
  const [texto, setTexto] = useState("");
  const [tipo, setTipo] = useState("application/json");
  const [archivoNombre, setArchivoNombre] = useState("");
  const [arrastrando, setArrastrando] = useState(false);
  const [errorFicha, setErrorFicha] = useState("");

  const familiaActual = familias.find((f) => String(f.id) === familia) ?? null;

  async function cargar() {
    const [us, fs] = await Promise.all([api.listarUsuarios(), biblioteca.listarFamilias()]);
    setUsuarios(us);
    setFamilias(fs);
    setFamilia((anterior) => (fs.some((f) => String(f.id) === anterior) ? anterior : String(fs[0]?.id || "")));
    setRevisionNormas((anterior) => anterior + 1);
  }

  useEffect(() => {
    let activo = true;
    Promise.all([api.listarUsuarios(), biblioteca.listarFamilias()])
      .then(([us, fs]) => {
        if (activo) {
          setUsuarios(us);
          setFamilias(fs);
          setFamilia(String(fs[0]?.id || ""));
          setEstado({ ocupado: false, mensaje: "", error: "" });
        }
      })
      .catch((e) => {
        if (activo) setEstado({ ocupado: false, mensaje: "", error: e.message });
      });
    return () => {
      activo = false;
    };
  }, [api]);

  useEffect(() => {
    let activo = true;
    setNormas([]);
    if (familia) {
      biblioteca
        .listarNormas(Number(familia))
        .then((ns) => {
          if (activo) setNormas(ns);
        })
        .catch((e) => {
          if (activo) setEstado({ ocupado: false, mensaje: "", error: e.message });
        });
    }
    return () => {
      activo = false;
    };
  }, [familia, revisionNormas]);

  useEffect(() => {
    setFichaEditada(null);
    setTexto("");
    setArchivoNombre("");
    setErrorFicha("");
  }, [familia]);

  async function ejecutar(accion, mensaje) {
    setEstado({ ocupado: true, mensaje: "", error: "" });
    try {
      await accion();
      await cargar();
      setEstado({ ocupado: false, mensaje, error: "" });
      return true;
    } catch (e) {
      setEstado({ ocupado: false, mensaje: "", error: e.message });
      return false;
    }
  }

  // ---- Usuarios ----
  function abrirCrearUsuario() {
    setIdUsuario(null);
    setUsuario(VACIO_USUARIO);
    setVerPassword(false);
    setErroresUsuario({});
    setFormUsuarioAbierto(true);
  }

  function abrirEditarUsuario(u) {
    setIdUsuario(u.id);
    setUsuario({ nombre: u.nombre, correo: u.correo, password: "", rol: u.rol, habilitado: u.habilitado });
    setVerPassword(false);
    setErroresUsuario({});
    setFormUsuarioAbierto(true);
  }

  function validarUsuario(datos) {
    const errs = {};
    if (!datos.nombre.trim()) errs.nombre = "Ingresa el nombre completo.";
    if (!datos.correo.trim() || !/^[^@\s]+@[^@\s]+$/.test(datos.correo.trim())) {
      errs.correo = "Ingresa un correo electrónico válido.";
    }
    if (!idUsuario && !datos.password) {
      errs.password = "La contraseña es obligatoria para cuentas nuevas.";
    } else if (datos.password && (datos.password.length < 8 || new TextEncoder().encode(datos.password).length > 72)) {
      errs.password = "Debe tener entre 8 y 72 caracteres (UTF-8).";
    }
    return errs;
  }

  async function guardarUsuario(e) {
    e.preventDefault();
    const errs = validarUsuario(usuario);
    setErroresUsuario(errs);
    if (Object.keys(errs).length > 0) return;
    const datos = { ...usuario, nombre: usuario.nombre.trim(), correo: usuario.correo.trim() };
    if (idUsuario && !datos.password) delete datos.password;
    const ok = await ejecutar(async () => {
      await api.guardarUsuario(datos, idUsuario);
      setUsuario(VACIO_USUARIO);
      setIdUsuario(null);
      setFormUsuarioAbierto(false);
    }, idUsuario ? "Usuario actualizado." : "Usuario creado.");
    if (ok) setErroresUsuario({});
  }

  const cambiarCampoUsuario = (campo, valor) => {
    const siguiente = { ...usuario, [campo]: valor };
    setUsuario(siguiente);
    if (erroresUsuario[campo]) {
      const errs = validarUsuario(siguiente);
      setErroresUsuario((prev) => ({ ...prev, [campo]: errs[campo] }));
    }
  };

  // ---- Familias ----
  function abrirCrearFamilia() {
    setFamiliaForm({ id: null, nombre: "", descripcion: "" });
    setErrorFamilia("");
    setFormFamiliaModo("crear");
  }

  function abrirEditarFamilia(f) {
    setFamilia(String(f.id));
    setFamiliaForm({ id: f.id, nombre: f.nombre, descripcion: f.descripcion || "" });
    setErrorFamilia("");
    setFormFamiliaModo("editar");
  }

  async function guardarFamilia(e) {
    e.preventDefault();
    if (!familiaForm.nombre.trim()) {
      setErrorFamilia("Escribe el nombre de la familia.");
      return;
    }
    setErrorFamilia("");
    const datos = { nombre: familiaForm.nombre.trim(), descripcion: familiaForm.descripcion.trim() };
    if (formFamiliaModo === "crear") {
      await ejecutar(async () => {
        const nueva = await api.crearFamilia(datos);
        setFamilia(String(nueva.id));
        setFormFamiliaModo(null);
      }, "Familia creada; puede importar sus fichas.");
    } else if (formFamiliaModo === "editar") {
      await ejecutar(async () => {
        await api.editarFamilia(familiaForm.id, datos);
        setFichaEditada(null);
        setTexto("");
        setFormFamiliaModo(null);
      }, "Familia actualizada; historial conservado.");
    }
  }

  function eliminarFamilia(f) {
    if (window.confirm(`¿Eliminar la familia «${f.nombre}» y todo su contenido no evaluado?`)) {
      ejecutar(async () => {
        await api.eliminarFamilia(f.id);
        if (familiaForm.id === f.id) setFormFamiliaModo(null);
      }, "Familia eliminada.");
    }
  }

  // ---- Fichas y normas ----
  async function abrirFicha(codigo) {
    const ficha = await biblioteca.obtenerNorma(Number(familia), codigo);
    setFichaEditada(ficha);
    setTexto(JSON.stringify(ficha, null, 2));
    setTipo("application/json");
    setArchivoNombre("");
    setErrorFicha("");
    setEditorAbierto(true);
  }

  function retirar(codigo, apartado, item) {
    if (window.confirm("¿Eliminar el contenido seleccionado? Se rechazará si tiene evaluaciones o invalida la ficha.")) {
      ejecutar(async () => {
        await api.eliminarContenido(familia, codigo, apartado, item);
        setFichaEditada(null);
        setTexto("");
      }, "Contenido eliminado.");
    }
  }

  async function leerArchivoFicha(archivo) {
    if (!archivo) return;
    const contenido = await archivo.text();
    const esYaml = /\.ya?ml$/i.test(archivo.name);
    setTipo(esYaml ? "application/yaml" : "application/json");
    setTexto(contenido);
    setArchivoNombre(archivo.name);
    setErrorFicha("");
  }

  function descargarPlantilla() {
    const contenido = plantillaFichaV1(familiaActual?.nombre);
    const blob = new Blob([contenido], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const enlace = document.createElement("a");
    enlace.href = url;
    enlace.download = "plantilla-ficha-v1.json";
    enlace.click();
    URL.revokeObjectURL(url);
  }

  async function publicarFicha(e) {
    e.preventDefault();
    if (!familia) {
      setErrorFicha("Selecciona una familia antes de publicar.");
      return;
    }
    if (!texto.trim()) {
      setErrorFicha("Carga un archivo o pega el contenido de la ficha.");
      return;
    }
    if (tipo === "application/json") {
      try {
        JSON.parse(texto);
      } catch {
        setErrorFicha("El texto no es un JSON válido. Revisa comas, llaves o comillas.");
        return;
      }
    }
    setErrorFicha("");
    const ok = await ejecutar(() => api.importar(familia, texto, tipo), "Ficha publicada. Puedes consultarla en Biblioteca.");
    if (ok) {
      setEditorAbierto(false);
      setFichaEditada(null);
      setTexto("");
      setArchivoNombre("");
    }
  }

  return (
    <main className="modulo admin-modulo">
      <div className="encabezado">
        <h1>Administración</h1>
      </div>
      <p className="introduccion-modulo">
        Gestiona cuentas de acceso, familias de normas y fichas del catálogo. Las importaciones conservan las versiones anteriores.
      </p>

      {estado.error && <p role="alert" className="error">{estado.error}</p>}
      {estado.mensaje && <p className="exito" role="status">{estado.mensaje}</p>}

      <div className="admin-tabs" role="tablist" aria-label="Secciones de administración">
        {[
          { id: "usuarios", texto: `Usuarios (${usuarios.length})` },
          { id: "familias", texto: `Familias (${familias.length})` },
          { id: "fichas", texto: `Fichas y normas (${normas.length})` },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            id={`tab-${tab.id}`}
            aria-selected={pestana === tab.id}
            aria-controls={`panel-${tab.id}`}
            className="admin-tab"
            onClick={() => setPestana(tab.id)}
          >
            {tab.texto}
          </button>
        ))}
      </div>

      {/* PESTAÑA 1: USUARIOS */}
      {pestana === "usuarios" && (
        <section className="tarjeta" role="tabpanel" id="panel-usuarios" aria-labelledby="tab-usuarios">
          <div className="panel-cabecera">
            <div>
              <h2>Cuentas de usuario</h2>
              <p className="ayuda">Deshabilitar una cuenta bloquea el acceso sin borrar el historial de sus evaluaciones.</p>
            </div>
            <button type="button" className="primario" onClick={abrirCrearUsuario} disabled={estado.ocupado}>
              + Nuevo usuario
            </button>
          </div>

          {formUsuarioAbierto && (
            <form onSubmit={guardarUsuario} className="formulario admin-form" noValidate>
              <div className="panel-cabecera">
                <h3>{idUsuario ? "Editar usuario" : "Crear usuario"}</h3>
                <button type="button" onClick={() => { setFormUsuarioAbierto(false); setIdUsuario(null); setUsuario(VACIO_USUARIO); }}>
                  Cerrar
                </button>
              </div>
              <div className="campos">
                <label>
                  <span>Nombre <abbr className="obligatorio" title="Campo obligatorio">*</abbr></span>
                  <input
                    required
                    placeholder="Ej. María Pérez"
                    value={usuario.nombre}
                    onChange={(e) => cambiarCampoUsuario("nombre", e.target.value)}
                    aria-invalid={Boolean(erroresUsuario.nombre)}
                  />
                  {erroresUsuario.nombre && <span className="error-campo" role="alert">{erroresUsuario.nombre}</span>}
                </label>
                <label>
                  <span>Correo electrónico <abbr className="obligatorio" title="Campo obligatorio">*</abbr></span>
                  <input
                    required
                    type="email"
                    placeholder="correo@organizacion.ec"
                    value={usuario.correo}
                    onChange={(e) => cambiarCampoUsuario("correo", e.target.value)}
                    aria-invalid={Boolean(erroresUsuario.correo)}
                  />
                  {erroresUsuario.correo && <span className="error-campo" role="alert">{erroresUsuario.correo}</span>}
                </label>
              </div>
              <div className="campos">
                <label>
                  <span>
                    Contraseña {!idUsuario ? <abbr className="obligatorio" title="Campo obligatorio">*</abbr> : "(vacía para conservarla)"}
                  </span>
                  <div className="campo-clave">
                    <input
                      type={verPassword ? "text" : "password"}
                      autoComplete="new-password"
                      placeholder={idUsuario ? "Dejar en blanco para no cambiar" : "Mínimo 8 caracteres"}
                      value={usuario.password}
                      onChange={(e) => cambiarCampoUsuario("password", e.target.value)}
                      aria-invalid={Boolean(erroresUsuario.password)}
                    />
                    <button type="button" onClick={() => setVerPassword((v) => !v)} aria-pressed={verPassword}>
                      {verPassword ? "Ocultar" : "Mostrar"}
                    </button>
                  </div>
                  <span className="ayuda-campo">Entre 8 y 72 caracteres UTF-8.</span>
                  {erroresUsuario.password && <span className="error-campo" role="alert">{erroresUsuario.password}</span>}
                </label>
                <label>
                  <span>Rol <abbr className="obligatorio" title="Campo obligatorio">*</abbr></span>
                  <select aria-label="Rol" value={usuario.rol} onChange={(e) => cambiarCampoUsuario("rol", e.target.value)}>
                    <option value="admin">Administrador</option>
                    <option value="evaluador">Evaluador</option>
                    <option value="consultor">Consultor</option>
                  </select>
                </label>
              </div>
              <label className="admin-casilla">
                <input
                  type="checkbox"
                  checked={usuario.habilitado}
                  onChange={(e) => cambiarCampoUsuario("habilitado", e.target.checked)}
                />
                Cuenta habilitada
              </label>
              <div className="acciones">
                <button className="primario" type="submit" disabled={estado.ocupado}>
                  {estado.ocupado ? "Guardando…" : "Guardar usuario"}
                </button>
                <button type="button" onClick={() => { setFormUsuarioAbierto(false); setIdUsuario(null); setUsuario(VACIO_USUARIO); }}>
                  Cancelar
                </button>
              </div>
            </form>
          )}

          <div className="tabla-contenedor">
            <table className="tabla admin-tabla">
              <thead>
                <tr>
                  <th scope="col">Nombre</th>
                  <th scope="col">Correo</th>
                  <th scope="col">Rol</th>
                  <th scope="col">Estado</th>
                  <th scope="col" className="col-acciones">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {usuarios.map((u) => (
                  <tr key={u.id}>
                    <th scope="row">{u.nombre}</th>
                    <td>{u.correo}</td>
                    <td>
                      <span className={`badge badge-rol-${u.rol}`}>{ETIQUETAS_ROL[u.rol] ?? u.rol}</span>
                    </td>
                    <td>
                      <span className={`badge ${u.habilitado ? "badge-activo" : "badge-inactivo"}`}>
                        {u.habilitado ? "Habilitado" : "Deshabilitado"}
                      </span>
                    </td>
                    <td className="col-acciones">
                      <div className="acciones-tabla">
                        <button
                          type="button"
                          aria-label={`Editar ${u.nombre}`}
                          title={`Editar ${u.nombre}`}
                          disabled={estado.ocupado}
                          onClick={() => abrirEditarUsuario(u)}
                        >
                          Editar
                        </button>
                        {u.id !== sesion.usuario.id && u.habilitado && (
                          <button
                            type="button"
                            className="peligro"
                            aria-label={`Deshabilitar ${u.nombre}`}
                            title={`Deshabilitar ${u.nombre}`}
                            disabled={estado.ocupado}
                            onClick={() => {
                              if (window.confirm(`¿Deshabilitar el acceso de ${u.nombre}?`)) {
                                ejecutar(() => api.deshabilitarUsuario(u.id), "Acceso deshabilitado; se conserva el historial.");
                              }
                            }}
                          >
                            Deshabilitar
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* PESTAÑA 2: FAMILIAS */}
      {pestana === "familias" && (
        <section className="tarjeta" role="tabpanel" id="panel-familias" aria-labelledby="tab-familias">
          <div className="panel-cabecera">
            <div>
              <h2>Familias de normas</h2>
              <p className="ayuda">Puedes registrar nuevas familias (por ejemplo ISO/IEC 25010) sin modificar código.</p>
            </div>
            <button type="button" className="primario" onClick={abrirCrearFamilia} disabled={estado.ocupado}>
              + Nueva familia
            </button>
          </div>

          {formFamiliaModo && (
            <form onSubmit={guardarFamilia} className="formulario admin-form" noValidate>
              <div className="panel-cabecera">
                <h3>{formFamiliaModo === "crear" ? "Crear familia" : "Editar familia"}</h3>
                <button type="button" onClick={() => setFormFamiliaModo(null)}>Cerrar</button>
              </div>
              <div className="campos">
                <label>
                  <span>Nombre de familia <abbr className="obligatorio" title="Campo obligatorio">*</abbr></span>
                  <input
                    required
                    placeholder="Ej. ISO/IEC 25010"
                    value={familiaForm.nombre}
                    onChange={(e) => { setFamiliaForm((f) => ({ ...f, nombre: e.target.value })); setErrorFamilia(""); }}
                    aria-invalid={Boolean(errorFamilia)}
                  />
                  {errorFamilia && <span className="error-campo" role="alert">{errorFamilia}</span>}
                </label>
                <label>
                  <span>Descripción</span>
                  <input
                    placeholder="Breve descripción de la familia de normas"
                    value={familiaForm.descripcion}
                    onChange={(e) => setFamiliaForm((f) => ({ ...f, descripcion: e.target.value }))}
                  />
                </label>
              </div>
              <div className="acciones">
                <button className="primario" type="submit" disabled={estado.ocupado}>
                  {estado.ocupado ? "Guardando…" : formFamiliaModo === "crear" ? "Crear familia" : "Guardar familia"}
                </button>
                <button type="button" onClick={() => setFormFamiliaModo(null)}>Cancelar</button>
              </div>
            </form>
          )}

          <div className="tabla-contenedor">
            <table className="tabla admin-tabla">
              <thead>
                <tr>
                  <th scope="col">Familia</th>
                  <th scope="col">Descripción</th>
                  <th scope="col" className="col-acciones">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {familias.map((f) => (
                  <tr key={f.id}>
                    <th scope="row">{f.nombre}</th>
                    <td>{f.descripcion || "—"}</td>
                    <td className="col-acciones">
                      <div className="acciones-tabla">
                        <button
                          type="button"
                          aria-label={`Ver fichas de ${f.nombre}`}
                          onClick={() => { setFamilia(String(f.id)); setPestana("fichas"); }}
                        >
                          Ver fichas
                        </button>
                        <button
                          type="button"
                          aria-label={`Editar familia ${f.nombre}`}
                          disabled={estado.ocupado}
                          onClick={() => abrirEditarFamilia(f)}
                        >
                          Editar
                        </button>
                        <button
                          type="button"
                          className="peligro"
                          aria-label={`Eliminar familia ${f.nombre}`}
                          disabled={estado.ocupado}
                          onClick={() => eliminarFamilia(f)}
                        >
                          Eliminar
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* PESTAÑA 3: FICHAS Y NORMAS */}
      {pestana === "fichas" && (
        <section className="tarjeta" role="tabpanel" id="panel-fichas" aria-labelledby="tab-fichas">
          <div className="panel-cabecera">
            <div>
              <h2>Contenido del catálogo</h2>
              <p className="ayuda">Selecciona una familia para revisar sus fichas, importar una nueva o editar una existente.</p>
            </div>
            <div className="acciones">
              <button
                type="button"
                className="primario"
                disabled={estado.ocupado}
                onClick={() => {
                  setFichaEditada(null);
                  setTexto("");
                  setArchivoNombre("");
                  setErrorFicha("");
                  setEditorAbierto((v) => !v);
                }}
              >
                {editorAbierto && !fichaEditada ? "Ocultar importador" : "+ Importar ficha"}
              </button>
            </div>
          </div>

          <div className="controles">
            <label>
              Familia activa
              <select aria-label="Familia" value={familia} onChange={(e) => setFamilia(e.target.value)}>
                <option value="">Seleccione una familia</option>
                {familias.map((f) => (
                  <option key={f.id} value={f.id}>{f.nombre}</option>
                ))}
              </select>
            </label>
          </div>

          {editorAbierto && (
            <form className="formulario admin-form" onSubmit={publicarFicha} noValidate>
              <div className="panel-cabecera">
                <h3>{fichaEditada ? `Editar ficha ${fichaEditada.codigo}` : "Importar o actualizar una ficha"}</h3>
                <div className="acciones">
                  <button type="button" className="enlace" onClick={descargarPlantilla}>
                    Descargar plantilla v1.0
                  </button>
                  <button type="button" onClick={() => { setEditorAbierto(false); setFichaEditada(null); }}>
                    Cerrar
                  </button>
                </div>
              </div>

              <div
                className={`zona-archivo ${arrastrando ? "arrastrando" : ""}`}
                onDragOver={(e) => { e.preventDefault(); setArrastrando(true); }}
                onDragLeave={() => setArrastrando(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setArrastrando(false);
                  leerArchivoFicha(e.dataTransfer.files?.[0]);
                }}
              >
                <p>
                  <strong>Arrastra un archivo .json o .yaml aquí</strong> o selecciónalo desde tu equipo:
                </p>
                <input
                  type="file"
                  accept=".json,.yaml,.yml,application/json,application/yaml"
                  aria-label="Subir archivo de ficha JSON o YAML"
                  onChange={(e) => leerArchivoFicha(e.target.files?.[0])}
                />
                {archivoNombre && <span className="ayuda-campo">Archivo cargado: <code>{archivoNombre}</code></span>}
              </div>

              <div className="campos">
                <label>
                  Formato
                  <select aria-label="Formato" value={tipo} onChange={(e) => setTipo(e.target.value)}>
                    <option value="application/json">JSON</option>
                    <option value="application/yaml">YAML</option>
                  </select>
                </label>
              </div>

              <label>
                <span>Contenido de la ficha <abbr className="obligatorio" title="Campo obligatorio">*</abbr></span>
                <textarea
                  aria-label="Ficha"
                  rows={12}
                  required
                  placeholder="Pega aquí el contenido JSON/YAML o carga un archivo arriba…"
                  value={texto}
                  onChange={(e) => { setTexto(e.target.value); setErrorFicha(""); }}
                  spellCheck={false}
                />
                <span className="ayuda-campo">
                  Debe cumplir el esquema v1.0, incluir al menos 5 ítems y coincidir con la familia seleccionada.
                </span>
                {errorFicha && <span className="error-campo" role="alert">{errorFicha}</span>}
              </label>

              <div className="acciones">
                <button className="primario" type="submit" disabled={estado.ocupado}>
                  {estado.ocupado ? "Validando…" : "Validar y publicar ficha"}
                </button>
              </div>
            </form>
          )}

          {fichaEditada && (
            <section className="tarjeta-secundaria">
              <h3>Apartados e ítems de {fichaEditada.codigo}</h3>
              <p className="ayuda">Para modificar textos, edita la ficha arriba y publica una nueva versión. Aquí puedes retirar apartados o ítems sin evaluaciones.</p>
              {fichaEditada.apartados.map((a) => (
                <details className="apartado" key={a.codigo}>
                  <summary>
                    <span className="codigo">{a.codigo}</span> {a.nombre}
                    <span className="apartado-porcentaje">{a.items.length} ítems</span>
                  </summary>
                  <div className="apartado-acciones">
                    <button
                      type="button"
                      className="peligro"
                      aria-label={`Eliminar apartado ${a.codigo}`}
                      disabled={estado.ocupado}
                      onClick={() => retirar(fichaEditada.codigo, a.codigo)}
                    >
                      Eliminar apartado
                    </button>
                  </div>
                  <ul className="admin-lista">
                    {a.items.map((i) => (
                      <li className="admin-fila" key={i.codigo}>
                        <span><strong>{i.codigo}</strong> · {i.enunciado}</span>
                        <button
                          type="button"
                          className="peligro"
                          aria-label={`Eliminar ítem ${i.codigo}`}
                          disabled={estado.ocupado}
                          onClick={() => retirar(fichaEditada.codigo, a.codigo, i.codigo)}
                        >
                          Eliminar
                        </button>
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
            </section>
          )}

          {normas.length === 0 ? (
            <p className="vacio">Esta familia todavía no tiene fichas cargadas.</p>
          ) : (
            <div className="tabla-contenedor">
              <table className="tabla admin-tabla">
                <thead>
                  <tr>
                    <th scope="col" style={{ width: "9rem" }}>Código</th>
                    <th scope="col">Norma</th>
                    <th scope="col" className="col-acciones">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {normas.map((n) => (
                    <tr key={n.codigo}>
                      <th scope="row"><span className="codigo">{n.codigo}</span></th>
                      <td>{n.titulo_resumido}</td>
                      <td className="col-acciones">
                        <div className="acciones-tabla">
                          <button
                            type="button"
                            aria-label={`Editar ${n.codigo}`}
                            title={`Editar ${n.codigo}`}
                            disabled={estado.ocupado}
                            onClick={() => ejecutar(() => abrirFicha(n.codigo), "Ficha cargada en el editor; modifica y publica una versión.")}
                          >
                            Editar
                          </button>
                          <button
                            type="button"
                            className="peligro"
                            aria-label={`Eliminar ${n.codigo}`}
                            title={`Eliminar ${n.codigo}`}
                            disabled={estado.ocupado}
                            onClick={() => retirar(n.codigo)}
                          >
                            Eliminar
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}
    </main>
  );
}
