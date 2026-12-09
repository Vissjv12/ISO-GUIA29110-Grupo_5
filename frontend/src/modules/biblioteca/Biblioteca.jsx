import React, { useEffect, useRef, useState, useCallback } from "react";
import { biblioteca } from "../../api.mjs";
import { Ficha } from "../ficha/Ficha.jsx";

/**
 * Biblioteca de normas (M1 a M3, RF-01 a RF-04 y RF-16): catálogo de la familia activa con índice por grupos, mapa y
 * buscador, selector de familia y detalle de cada norma (componente `Ficha`) con el acceso a su documento oficial.
 */

function usarConsulta(cargar, clave) {
  const [consulta, cambiarConsulta] = useState({ clave: null });
  useEffect(() => {
    let activa = true;
    cargar(clave).then(
      (datos) => { if (activa) cambiarConsulta({ clave, datos }); },
      (error) => { if (activa) cambiarConsulta({ clave, error: error.message }); },
    );
    return () => { activa = false; };
  }, [cargar, clave]);
  return consulta.clave === clave ? consulta : {};
}

function normalizar(texto) {
  return texto.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}

export function Biblioteca({ sesion = null, foco = null, alAbrirEvaluacion = null } = {}) {
  const { datos: familias, error } = usarConsulta(biblioteca.listarFamilias, "familias");
  const [familiaId, cambiarFamilia] = useState(null);
  const activa = familias?.find(({ id }) => id === familiaId) ?? familias?.[0];

  return (
    <main className="biblioteca modulo">
      <div className="encabezado">
        <h1>Biblioteca de normas</h1>
        {activa && (
          <label>Familia de normas
            <select value={activa.id} onChange={(evento) => cambiarFamilia(Number(evento.target.value))}>
              {familias.map(({ id, nombre }) => <option key={id} value={id}>{nombre}</option>)}
            </select>
          </label>
        )}
      </div>
      {error && <p className="error" role="alert">{error}</p>}
      {!familias && !error && <p role="status">Cargando familias…</p>}
      {familias?.length === 0 && <p role="status">Todavía no hay familias de normas.</p>}
      {activa && <Catalogo key={activa.id} familia={activa} sesion={sesion} foco={foco} alAbrirEvaluacion={alAbrirEvaluacion} />}
    </main>
  );
}

function Catalogo({ familia, sesion, foco, alAbrirEvaluacion }) {
  const { datos: normas, error } = usarConsulta(biblioteca.listarNormas, familia.id);
  const [busqueda, cambiarBusqueda] = useState("");
  const [vista, cambiarVista] = useState("Índice");
  const [codigo, cambiarCodigo] = useState(null);
  const busquedaRef = useRef(null);
  const catalogoRef = useRef(null);
  const retornoCodigoRef = useRef(null);

  useEffect(() => {
    if (codigo !== null || retornoCodigoRef.current === null) return;
    const codigoObjetivo = retornoCodigoRef.current;
    retornoCodigoRef.current = null;
    const botonNorma = catalogoRef.current?.querySelector(`button.parte[data-codigo="${CSS.escape(codigoObjetivo)}"]`);
    if (botonNorma) {
      botonNorma.focus();
    } else {
      busquedaRef.current?.focus();
    }
  }, [codigo, normas, busqueda, vista]);

  function abrirDesdeCatalogo(parteCodigo) {
    retornoCodigoRef.current = parteCodigo;
    cambiarCodigo(parteCodigo);
  }

  const normaSeleccionada = (normas ?? []).find((norma) => norma.codigo === codigo);
  if (codigo) return (
    <Detalle
      key={codigo}
      familiaId={familia.id}
      normaId={normaSeleccionada?.id ?? null}
      codigo={codigo}
      sesion={sesion}
      foco={foco}
      alVolver={() => cambiarCodigo(null)}
      alAbrir={cambiarCodigo}
      alAbrirEvaluacion={alAbrirEvaluacion}
      codigosDisponibles={new Set((normas ?? []).map((norma) => norma.codigo))}
    />
  );
  if (error) return <p className="error" role="alert">{error}</p>;
  if (!normas) return <p role="status">Cargando normas…</p>;
  if (normas.length === 0) return <p className="vacio" role="status">Esta familia todavía no tiene normas.</p>;

  const consulta = normalizar(busqueda.trim());
  const visibles = normas.filter((norma) =>
    [norma.codigo, norma.codigo_oficial, norma.titulo, norma.titulo_resumido].some((texto) => normalizar(texto).includes(consulta)));
  const grupos = Map.groupBy(visibles, ({ grupo }) => grupo);

  return (
    <div ref={catalogoRef}>
      <div className="controles">
        <label htmlFor="busqueda">Buscar norma
          <input ref={busquedaRef} id="busqueda" type="search" value={busqueda} placeholder="Código o título" onChange={(e) => cambiarBusqueda(e.target.value)} />
        </label>
        {busqueda && (
          <button type="button" onClick={() => { cambiarBusqueda(""); busquedaRef.current?.focus(); }}>
            Limpiar búsqueda
          </button>
        )}
        <div className="vistas" role="group" aria-label="Vista del catálogo">
          {["Índice", "Mapa"].map((opcion) => (
            <button type="button" key={opcion} aria-pressed={vista === opcion} onClick={() => cambiarVista(opcion)}>{opcion}</button>
          ))}
        </div>
      </div>
      <p className="contador" role="status">{visibles.length} de {normas.length} normas</p>
      {visibles.length === 0 ? <p className="vacio">No hay coincidencias.</p> : (
        <div className={vista === "Mapa" ? "mapa" : "indice"}>
          {vista === "Mapa" && <h2 className="raiz-mapa">{familia.nombre}</h2>}
          <div className="grupos">
            {[...grupos].map(([grupo, partes]) => (
              <section key={grupo}>
                <h3>{grupo}</h3>
                <ul>
                  {partes.map((parte) => {
                    const matchNota = typeof parte.edicion === "string" ? parte.edicion.match(/^([^(]+?)\s*(\(.+\))$/) : null;
                    const edicionCorta = matchNota ? matchNota[1].trim() : parte.edicion;
                    const notaEdicion = matchNota ? matchNota[2].slice(1, -1) : "";
                    return (
                      <li key={parte.id}>
                        <button className="parte" data-codigo={parte.codigo} type="button" onClick={() => abrirDesdeCatalogo(parte.codigo)}>
                          <span className="codigo">{parte.codigo}</span>
                          <strong className="parte-titulo">{parte.titulo_resumido}</strong>
                          <span className="edicion">
                            {edicionCorta}
                            {notaEdicion && (
                              <span className="info-edicion" title={notaEdicion} aria-label={notaEdicion}>ⓘ</span>
                            )}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function Detalle({ familiaId, normaId, codigo, sesion, foco, alVolver, alAbrir, alAbrirEvaluacion, codigosDisponibles }) {
  const cargar = useCallback((parte) => biblioteca.obtenerNorma(familiaId, parte), [familiaId]);
  const { datos, error } = usarConsulta(cargar, codigo);
  return (
    <>
      <button type="button" onClick={alVolver}>Volver al catálogo</button>
      {error && <p className="error" role="alert">{error}</p>}
      {!datos && !error && <p role="status">Cargando ficha…</p>}
      {datos && (
        <Ficha
          norma={datos}
          familiaId={familiaId}
          normaId={normaId}
          sesion={sesion}
          foco={foco}
          alAbrir={alAbrir}
          alAbrirEvaluacion={alAbrirEvaluacion}
          codigosDisponibles={codigosDisponibles}
        />
      )}
    </>
  );
}
