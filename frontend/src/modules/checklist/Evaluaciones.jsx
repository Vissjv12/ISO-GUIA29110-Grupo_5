import React, { useCallback, useEffect, useMemo, useState } from "react";
import { esDemostracion, solicitar } from "../../api.mjs";
import { crearCliente } from "./cliente.mjs";
import { AvisoDemostracion, Estado } from "./componentes.jsx";
import { formatearFecha, formatearPorcentaje, nombreNorma, organizacionActiva, puedeEscribir } from "./formato.mjs";
import { cargarIndiceNormas } from "./indice.mjs";
import { ListaVerificacion } from "./ListaVerificacion.jsx";
import { usarCarga } from "./usarCarga.mjs";
import "./checklist.css";

const PERFILES = ["Entrada", "Básico", "Intermedio", "Avanzado"];

/** M4: organizaciones, evaluaciones y listas de verificación (RF-05 a RF-08). */
export function Evaluaciones(propiedades) {
  if (esDemostracion) return <AvisoDemostracion titulo="Evaluaciones" />;
  return <Pantalla {...propiedades} />;
}

function Pantalla({ sesion, foco, preseleccion = null, alLimpiarPreseleccion = null, alCambiarFoco, alVerTablero }) {
  const api = useMemo(() => crearCliente(solicitar, sesion), [sesion]);
  const escribe = puedeEscribir(sesion.usuario.rol);
  const cargarOrganizaciones = useCallback(() => api.listarOrganizaciones(), [api]);
  const organizaciones = usarCarga(cargarOrganizaciones);
  const indice = usarCarga(cargarIndiceNormas);
  const [registrando, cambiarRegistrando] = useState(false);
  const organizacion = organizacionActiva(organizaciones.datos, foco.organizacionId);

  return (
    <main className="modulo">
      <div className="encabezado">
        <h1>Evaluaciones</h1>
      </div>
      <p className="introduccion-modulo">
        Elige una organización, crea una evaluación sobre una norma y responde su lista de verificación. El porcentaje y el estado
        los calcula el sistema.
      </p>

      <section className="tarjeta" aria-labelledby="titulo-organizacion">
        <h2 id="titulo-organizacion">Organización</h2>
        {preseleccion?.aviso && !organizacion && <p className="nota" role="status">{preseleccion.aviso}</p>}
        {organizaciones.error && <p className="error" role="alert">{organizaciones.error}</p>}
        {!organizaciones.datos && !organizaciones.error && <p role="status">Cargando organizaciones…</p>}
        {organizaciones.datos && (
          <div className="controles">
            <label>Organización evaluada
              <select
                value={organizacion?.id ?? ""}
                onChange={(evento) => alCambiarFoco({ organizacionId: evento.target.value ? Number(evento.target.value) : null, evaluacionId: null })}
              >
                <option value="">Selecciona una organización</option>
                {organizaciones.datos.map(({ id, nombre }) => <option key={id} value={id}>{nombre}</option>)}
              </select>
            </label>
            {escribe && (
              <button type="button" aria-expanded={registrando} onClick={() => cambiarRegistrando(!registrando)}>
                {registrando ? "Cancelar" : "Registrar organización"}
              </button>
            )}
          </div>
        )}
        {organizaciones.datos?.length === 0 && !registrando && (
          <p className="ayuda">Todavía no hay organizaciones.{escribe ? " Registra la primera." : " Un evaluador o un administrador debe registrarla."}</p>
        )}
        {registrando && (
          <FormularioOrganizacion
            api={api}
            alCrear={(creada) => {
              cambiarRegistrando(false);
              organizaciones.recargar();
              alCambiarFoco({ organizacionId: creada.id, evaluacionId: null });
            }}
          />
        )}
        {organizacion && (
          <p className="datos-organizacion">
            {organizacion.numero_personas} {organizacion.numero_personas === 1 ? "persona" : "personas"} · Perfil objetivo: {organizacion.perfil_objetivo}
          </p>
        )}
      </section>

      {organizacion && (
        <EvaluacionesDeOrganizacion
          key={organizacion.id}
          api={api}
          organizacion={organizacion}
          indice={indice.datos}
          errorIndice={indice.error}
          escribe={escribe}
          evaluacionId={foco.evaluacionId}
          preseleccion={preseleccion}
          alAbrir={(evaluacionId) => { alLimpiarPreseleccion?.(); alCambiarFoco({ organizacionId: organizacion.id, evaluacionId }); }}
          alVerTablero={alVerTablero}
          alCerrar={() => alCambiarFoco({ organizacionId: organizacion.id, evaluacionId: null })}
        />
      )}
    </main>
  );
}

function FormularioOrganizacion({ api, alCrear }) {
  const [estado, cambiarEstado] = useState({ enviando: false, error: "" });

  async function enviar(evento) {
    evento.preventDefault();
    const datos = new FormData(evento.currentTarget);
    const nombre = datos.get("nombre").trim();
    const personas = Number(datos.get("numero_personas"));
    if (!nombre) return cambiarEstado({ enviando: false, error: "Escribe el nombre de la organización." });
    if (!Number.isInteger(personas) || personas < 1) return cambiarEstado({ enviando: false, error: "El número de personas debe ser un entero de 1 o más." });
    cambiarEstado({ enviando: true, error: "" });
    try {
      alCrear(await api.crearOrganizacion({ nombre, numero_personas: personas, perfil_objetivo: datos.get("perfil_objetivo") }));
    } catch (error) {
      cambiarEstado({ enviando: false, error: error.message });
    }
  }

  return (
    <form className="formulario" onSubmit={enviar} noValidate>
      <h3>Registrar organización</h3>
      <div className="campos">
        <label>Nombre<input name="nombre" required autoComplete="off" /></label>
        <label>Número de personas<input name="numero_personas" type="number" min="1" step="1" defaultValue="1" required /></label>
        <label>Perfil objetivo
          <select name="perfil_objetivo" defaultValue="Básico">
            {PERFILES.map((perfil) => <option key={perfil}>{perfil}</option>)}
          </select>
        </label>
      </div>
      {estado.error && <p className="error" role="alert">{estado.error}</p>}
      <button className="primario" type="submit" disabled={estado.enviando}>{estado.enviando ? "Guardando…" : "Guardar organización"}</button>
    </form>
  );
}

function EvaluacionesDeOrganizacion({ api, organizacion, indice, errorIndice, escribe, evaluacionId, preseleccion, alAbrir, alVerTablero, alCerrar }) {
  const cargar = useCallback(() => api.listarEvaluaciones({ organizacionId: organizacion.id }), [api, organizacion.id]);
  const historial = usarCarga(cargar);
  const porId = useMemo(() => new Map((indice?.normas ?? []).map((norma) => [norma.id, norma])), [indice]);

  return (
    <>
      <section className="tarjeta" aria-labelledby="titulo-evaluaciones">
        <h2 id="titulo-evaluaciones">Evaluaciones de {organizacion.nombre}</h2>
        {historial.error && <p className="error" role="alert">{historial.error}</p>}
        {!historial.datos && !historial.error && <p role="status">Cargando evaluaciones…</p>}
        {historial.datos?.length === 0 && <p className="ayuda">Esta organización todavía no tiene evaluaciones.</p>}
        {historial.datos?.length > 0 && (
          <div className="tabla-contenedor">
            <table className="tabla">
              <caption className="solo-lectores">Evaluaciones de la organización, de la más reciente a la más antigua</caption>
              <thead>
                <tr><th scope="col">Norma</th><th scope="col">Fecha</th><th scope="col">Cumplimiento</th><th scope="col">Estado</th><th scope="col"><span className="solo-lectores">Acción</span></th></tr>
              </thead>
              <tbody>
                {historial.datos.map((evaluacion) => {
                  const nombre = nombreNorma(porId.get(evaluacion.norma_id));
                  return (
                    <tr key={evaluacion.id} aria-current={evaluacion.id === evaluacionId ? "true" : undefined}>
                      <th scope="row">{nombre}</th>
                      <td>{formatearFecha(evaluacion.fecha)}</td>
                      <td>{formatearPorcentaje(evaluacion.porcentaje)}</td>
                      <td><Estado valor={evaluacion.estado} /></td>
                      <td>
                        <button type="button" aria-pressed={evaluacion.id === evaluacionId} onClick={() => alAbrir(evaluacion.id)}>
                          {escribe ? "Abrir lista" : "Ver lista"}<span className="solo-lectores"> de {nombre}, evaluación {evaluacion.id}</span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
        {escribe && (
          <NuevaEvaluacion
            api={api}
            organizacion={organizacion}
            indice={indice}
            errorIndice={errorIndice}
            preseleccion={preseleccion}
            alCrear={(creada) => { historial.recargar(); alAbrir(creada.id); }}
          />
        )}
      </section>

      {evaluacionId && (
        <ListaVerificacion
          key={evaluacionId}
          api={api}
          evaluacionId={evaluacionId}
          escribe={escribe}
          alActualizar={historial.recargar}
          alVerTablero={alVerTablero}
          alCerrar={alCerrar}
        />
      )}
    </>
  );
}

function NuevaEvaluacion({ api, organizacion, indice, errorIndice, preseleccion, alCrear }) {
  const [familiaId, cambiarFamiliaId] = useState(preseleccion?.familiaId ?? null);
  const [normaId, cambiarNormaId] = useState(preseleccion?.normaId ? String(preseleccion.normaId) : "");
  const [estado, cambiarEstado] = useState({ enviando: false, error: "" });

  useEffect(() => {
    if (!preseleccion) return;
    if (preseleccion.familiaId) cambiarFamiliaId(preseleccion.familiaId);
    if (preseleccion.normaId) cambiarNormaId(String(preseleccion.normaId));
  }, [preseleccion]);

  if (errorIndice) return <p className="error" role="alert">{errorIndice}</p>;
  if (!indice) return <p role="status">Cargando normas…</p>;
  if (indice.familias.length === 0) return <p className="ayuda">Todavía no hay familias de normas para evaluar.</p>;

  const familia = indice.familias.find(({ id }) => id === familiaId) ?? indice.familias[0];
  const normas = indice.normas.filter((norma) => norma.familiaId === familia.id);

  async function enviar(evento) {
    evento.preventDefault();
    if (!normaId) return cambiarEstado({ enviando: false, error: "Elige la norma que se va a evaluar." });
    cambiarEstado({ enviando: true, error: "" });
    try {
      const creada = await api.crearEvaluacion(organizacion.id, Number(normaId));
      cambiarEstado({ enviando: false, error: "" });
      cambiarNormaId("");
      alCrear(creada);
    } catch (error) {
      cambiarEstado({ enviando: false, error: error.message });
    }
  }

  return (
    <form className="formulario" onSubmit={enviar} noValidate>
      <h3>Nueva evaluación</h3>
      {preseleccion?.aviso && <p className="nota" role="status">{preseleccion.aviso}</p>}
      <p className="ayuda">Cada evaluación es nueva y las anteriores no cambian: así queda el historial.</p>
      <div className="campos">
        {indice.familias.length > 1 && (
          <label>Familia de normas
            <select value={familia.id} onChange={(e) => { cambiarFamiliaId(Number(e.target.value)); cambiarNormaId(""); }}>
              {indice.familias.map(({ id, nombre }) => <option key={id} value={id}>{nombre}</option>)}
            </select>
          </label>
        )}
        <label>Norma a evaluar
          <select value={normaId} onChange={(e) => cambiarNormaId(e.target.value)}>
            <option value="">Selecciona una norma</option>
            {normas.map((norma) => <option key={norma.id} value={norma.id}>{nombreNorma(norma)}</option>)}
          </select>
        </label>
      </div>
      {normas.length === 0 && <p className="ayuda">Esta familia todavía no tiene normas.</p>}
      {estado.error && <p className="error" role="alert">{estado.error}</p>}
      <button className="primario" type="submit" disabled={estado.enviando || normas.length === 0}>
        {estado.enviando ? "Creando…" : "Crear evaluación"}
      </button>
    </form>
  );
}
