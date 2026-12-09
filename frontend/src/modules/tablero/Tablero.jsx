import React, { useCallback, useEffect, useMemo, useState } from "react";
import { esDemostracion, solicitar } from "../../api.mjs";
import { crearCliente } from "../checklist/cliente.mjs";
import { AvisoDemostracion, BarraConteos, Cifra, Estado } from "../checklist/componentes.jsx";
import {
  brechasConDetalle,
  cumpleSinEvidencia,
  datosHistorial,
  datosPorApartado,
  datosPorNorma,
  filtrarBrechas,
  filtrosVigentes,
  formatearFecha,
  formatearPorcentaje,
  nombreNorma,
  opcionesDeFiltroBrechas,
  organizacionActiva,
} from "../checklist/formato.mjs";
import { cargarIndiceNormas } from "../checklist/indice.mjs";
import { usarCarga } from "../checklist/usarCarga.mjs";
import "../checklist/checklist.css";
import { GraficoBarras } from "./Graficos.jsx";
import { BotonReporte } from "../reportes/BotonReporte.jsx";

/** M5: tablero de cumplimiento por organización y por norma, con brechas e historial (RF-09 a RF-12 y RF-14). */
export function Tablero(propiedades) {
  if (esDemostracion) return <AvisoDemostracion titulo="Tablero" />;
  return <Pantalla {...propiedades} />;
}

function Pantalla({ sesion, foco, alCambiarFoco, alAbrirLista }) {
  const api = useMemo(() => crearCliente(solicitar, sesion), [sesion]);
  const cargarOrganizaciones = useCallback(() => api.listarOrganizaciones(), [api]);
  const organizaciones = usarCarga(cargarOrganizaciones);
  const indice = usarCarga(cargarIndiceNormas);
  const [familiaId, cambiarFamiliaId] = useState(null);
  const familia = indice.datos?.familias.find(({ id }) => id === familiaId) ?? indice.datos?.familias[0];
  const organizacion = organizacionActiva(organizaciones.datos, foco.organizacionId);

  return (
    <main className="modulo">
      <div className="encabezado">
        <h1>Tablero de cumplimiento</h1>
      </div>
      <p className="introduccion-modulo">
        Resultado de la aplicación de las normas en una organización. Las cifras se calculan automáticamente a partir de las respuestas registradas.
      </p>
      <details className="ayuda-calculo">
        <summary>¿Cómo se calcula el cumplimiento?</summary>
        <p>
          Por norma: <strong>[(Cumple + 0,5 × Parcial) / (Total − No aplica)] × 100</strong>, truncado a un decimal.
          Los ítems sin responder cuentan como no cumplidos. Estados: 0 % (sin respuestas) <em>No iniciado</em>, &lt; 40 % <em>En inicio</em>,
          40–79,9 % <em>En progreso</em>, 80–99,9 % <em>Casi conforme</em> y 100 % <em>Conforme</em>.
        </p>
      </details>

      <section className="tarjeta" aria-label="Qué mostrar">
        {(organizaciones.error || indice.error) && <p className="error" role="alert">{organizaciones.error ?? indice.error}</p>}
        {(!organizaciones.datos || !indice.datos) && !organizaciones.error && !indice.error && <p role="status">Cargando…</p>}
        {organizaciones.datos && indice.datos && (
          <div className="controles">
            <label>Organización
              <select
                value={organizacion?.id ?? ""}
                onChange={(evento) => alCambiarFoco({ organizacionId: evento.target.value ? Number(evento.target.value) : null, evaluacionId: null })}
              >
                <option value="">Selecciona una organización</option>
                {organizaciones.datos.map(({ id, nombre }) => <option key={id} value={id}>{nombre}</option>)}
              </select>
            </label>
            {indice.datos.familias.length > 1 && (
              <label>Familia de normas
                <select value={familia?.id ?? ""} onChange={(evento) => { cambiarFamiliaId(Number(evento.target.value)); alCambiarFoco({ ...foco, evaluacionId: null }); }}>
                  {indice.datos.familias.map(({ id, nombre }) => <option key={id} value={id}>{nombre}</option>)}
                </select>
              </label>
            )}
          </div>
        )}
        {organizaciones.datos?.length === 0 && <p className="ayuda">Todavía no hay organizaciones evaluadas. Regístralas en la sección Evaluaciones.</p>}
      </section>

      {organizacion && familia && (
        <PanelOrganizacion
          key={`${organizacion.id}-${familia.id}`}
          api={api}
          sesion={sesion}
          organizacion={organizacion}
          familia={familia}
          indice={indice.datos}
          evaluacionId={foco.evaluacionId}
          alElegir={(evaluacionId) => alCambiarFoco({ organizacionId: organizacion.id, evaluacionId })}
          alAbrirLista={alAbrirLista}
        />
      )}
    </main>
  );
}

function PanelOrganizacion({ api, sesion, organizacion, familia, indice, evaluacionId, alElegir, alAbrirLista }) {
  const cargar = useCallback(() => api.resumenOrganizacion(organizacion.id, familia.id), [api, organizacion.id, familia.id]);
  const { datos: resumen, error, recargar } = usarCarga(cargar);

  if (error) return <p className="error" role="alert">{error}</p>;
  if (!resumen) return <p role="status">Cargando el resumen de la organización…</p>;

  const filas = datosPorNorma(resumen.normas, indice.normas);
  const elegida = evaluacionId ?? resumen.normas[0]?.id ?? null;

  return (
    <>
      <section className="tarjeta" aria-labelledby="titulo-resumen-organizacion">
        <h2 id="titulo-resumen-organizacion">{organizacion.nombre}</h2>
        <p className="datos-organizacion">
          {organizacion.numero_personas} {organizacion.numero_personas === 1 ? "persona" : "personas"} · Perfil objetivo: {organizacion.perfil_objetivo} · {familia.nombre}
        </p>
        <div className="resumen-doble" aria-live="polite">
          <Cifra etiqueta="Cumplimiento de la organización" porcentaje={resumen.porcentaje} estado={resumen.estado} />
          <BarraConteos conteos={resumen.conteos} />
        </div>
        <p className="ayuda">
          Es el promedio simple de las normas evaluadas, con la evaluación más reciente de cada una. Una norma «No aplica» no entra al
          promedio y una sin respuestas cuenta como 0.
        </p>
        {resumen.normas.length === 0 ? (
          <p className="vacio">Esta organización todavía no tiene evaluaciones en esta familia. Crea una en la sección Evaluaciones.</p>
        ) : (
          <>
            <GraficoBarras
              titulo="Cumplimiento por norma"
              descripcion="Toca una barra para ver el detalle de esa norma."
              datos={filas}
              categoria="codigo"
              encabezadoCategoria="Norma"
              alElegir={(fila) => alElegir(fila.evaluacionId)}
            />
            <div className="tabla-contenedor">
              <table className="tabla">
                <caption className="solo-lectores">Normas evaluadas de la organización</caption>
                <thead><tr><th scope="col">Norma</th><th scope="col">Evaluación</th><th scope="col">Cumplimiento</th><th scope="col">Estado</th><th scope="col"><span className="solo-lectores">Acción</span></th></tr></thead>
                <tbody>
                  {filas.map((fila, posicion) => (
                    <tr key={fila.evaluacionId} aria-current={fila.evaluacionId === elegida ? "true" : undefined}>
                      <th scope="row">{fila.nombre}</th>
                      <td>{formatearFecha(resumen.normas[posicion].fecha)}</td>
                      <td>{fila.etiqueta}</td>
                      <td><Estado valor={fila.estado} /></td>
                      <td>
                        <button type="button" aria-pressed={fila.evaluacionId === elegida} onClick={() => alElegir(fila.evaluacionId)}>
                          Ver detalle<span className="solo-lectores"> de {fila.nombre}</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </section>

      {elegida && (
        <PanelEvaluacion
          key={elegida}
          api={api}
          sesion={sesion}
          organizacionId={organizacion.id}
          evaluacionId={elegida}
          alElegir={alElegir}
          alAbrirLista={alAbrirLista}
          alActualizar={recargar}
        />
      )}
    </>
  );
}

function PanelEvaluacion({ api, sesion, organizacionId, evaluacionId, alElegir, alAbrirLista, alActualizar }) {
  const cargar = useCallback(() => api.resumenEvaluacion(evaluacionId), [api, evaluacionId]);
  const { datos: resumen, error, recargar } = usarCarga(cargar);

  if (error) return <p className="error" role="alert">{error}</p>;
  if (!resumen) return <p role="status">Cargando el detalle de la norma…</p>;

  return (
    <section className="tarjeta" aria-labelledby="titulo-detalle">
      <div className="detalle-cabecera">
        <div>
          <h2 id="titulo-detalle">{nombreNorma(resumen.norma)}</h2>
          <p className="datos-organizacion">
            Evaluación del {formatearFecha(resumen.evaluacion.fecha)} · Evaluador: {resumen.evaluacion.evaluador}
          </p>
        </div>
        <div className="acciones">
          <button type="button" onClick={() => { recargar(); alActualizar(); }}>Actualizar</button>
          <button type="button" onClick={() => alAbrirLista(evaluacionId)}>Abrir lista de verificación</button>
          {/* M6 (RF-13): el PDF usa el mismo resumen que este panel, sin recalcular (ADR 0003). */}
          <BotonReporte sesion={sesion} evaluacionId={evaluacionId} />
        </div>
      </div>

      <div className="resumen-doble" aria-live="polite">
        <Cifra etiqueta="Cumplimiento de la norma" porcentaje={resumen.porcentaje} estado={resumen.estado} />
        <BarraConteos conteos={resumen.conteos} />
      </div>
      {resumen.porcentaje === null && (
        <p className="ayuda">Todos los ítems de esta norma están marcados como «No aplica», así que no se calcula un porcentaje.</p>
      )}
      <AvisoSinEvidencia resumen={resumen} />

      <GraficoBarras
        titulo="Cumplimiento por apartado"
        datos={datosPorApartado(resumen.apartados)}
        categoria="codigo"
        encabezadoCategoria="Apartado"
      />

      <SeccionBrechas resumen={resumen} />

      <Historial api={api} organizacionId={organizacionId} normaId={resumen.norma.id} actual={evaluacionId} alElegir={alElegir} />
    </section>
  );
}

/**
 * Aviso de los ítems en «Cumple» sin ninguna evidencia (CP-M5-13). No cambia el porcentaje ni el estado: la fórmula de la
 * guía (§4.5) no pide evidencia. Solo deja ver qué ítems conviene respaldar.
 */
function AvisoSinEvidencia({ resumen }) {
  const sinEvidencia = useMemo(() => cumpleSinEvidencia(resumen), [resumen]);
  if (sinEvidencia.length === 0) return null;
  return (
    <div className="nota" role="note">
      <p>
        {sinEvidencia.length === 1
          ? "1 ítem en «Cumple» no tiene evidencia adjunta."
          : `${sinEvidencia.length} ítems en «Cumple» no tienen evidencia adjunta.`}
        {" "}El porcentaje {sinEvidencia.length === 1 ? "lo cuenta como cumplido" : "los cuenta como cumplidos"}; este aviso no lo cambia.
      </p>
      <details>
        <summary>Ver cuáles</summary>
        <ul>
          {sinEvidencia.map(({ item, enunciado, apartado }) => (
            <li key={item}><span className="codigo">{item}</span> {enunciado} <span className="ayuda">({apartado})</span></li>
          ))}
        </ul>
      </details>
    </div>
  );
}

const OPCIONES_VACIAS = { apartados: [], responsables: [] };

/** Lista de brechas (RF-12) con filtro por proceso (apartado) y por responsable (SC-01). El filtro solo cambia lo que se ve. */
function SeccionBrechas({ resumen }) {
  const brechas = useMemo(() => brechasConDetalle(resumen), [resumen]);
  const hayControles = brechas.length > 1; // con una sola brecha no hay nada que filtrar
  const opciones = useMemo(() => (hayControles ? opcionesDeFiltroBrechas(brechas) : OPCIONES_VACIAS), [brechas, hayControles]);
  const [apartado, cambiarApartado] = useState("");
  const [responsable, cambiarResponsable] = useState("");
  // Después de «Actualizar» una opción puede dejar de tener brechas: ese filtro vuelve a «Todos» en pantalla y también
  // en el estado guardado, para que no se reactive solo si la brecha reaparece más tarde.
  const { apartado: apartadoActivo, responsable: responsableActivo } = filtrosVigentes(opciones, { apartado, responsable });
  useEffect(() => {
    if (apartadoActivo !== apartado) cambiarApartado(apartadoActivo);
    if (responsableActivo !== responsable) cambiarResponsable(responsableActivo);
  }, [apartado, apartadoActivo, responsable, responsableActivo]);
  const filtrando = Boolean(apartadoActivo || responsableActivo);
  const visibles = filtrarBrechas(brechas, { apartado: apartadoActivo, responsable: responsableActivo });
  const quitarFiltros = () => { cambiarApartado(""); cambiarResponsable(""); };

  return (
    <section aria-labelledby="titulo-brechas">
      <h3 id="titulo-brechas">Brechas ({filtrando ? `${visibles.length} de ${brechas.length}` : brechas.length})</h3>
      <p className="ayuda">Ítems en «Parcial» o «No cumple», primero los no conformes. Los ítems sin responder no son brechas, pero en el porcentaje cuentan como no cumplidos.</p>
      {resumen.conteos.sin_responder > 0 && (
        <p className="nota" role="note">Quedan {resumen.conteos.sin_responder} ítems sin responder.</p>
      )}
      {hayControles && (
        <div className="controles" role="group" aria-label="Filtrar las brechas">
          <label>Proceso (apartado)
            <select value={apartadoActivo} onChange={(evento) => cambiarApartado(evento.target.value)}>
              <option value="">Todos los procesos</option>
              {opciones.apartados.map(({ valor, texto, cantidad }) => <option key={valor} value={valor}>{texto} ({cantidad})</option>)}
            </select>
          </label>
          <label>Responsable
            <select value={responsableActivo} onChange={(evento) => cambiarResponsable(evento.target.value)}>
              <option value="">Todos los responsables</option>
              {opciones.responsables.map(({ valor, texto, cantidad }) => <option key={valor} value={valor}>{texto} ({cantidad})</option>)}
            </select>
          </label>
          <button type="button" onClick={quitarFiltros} disabled={!filtrando}>Quitar filtros</button>
        </div>
      )}
      {filtrando && <p className="ayuda" role="status">Mostrando {visibles.length} de {brechas.length} brechas.</p>}
      {brechas.length === 0 ? (
        <p className="vacio">No hay brechas: ningún ítem está en «Parcial» ni en «No cumple».</p>
      ) : visibles.length === 0 ? (
        <p className="vacio">Ninguna brecha coincide con los filtros elegidos. Quita alguno para ver más.</p>
      ) : (
        <ol className="brechas">
          {visibles.map((brecha) => (
            <li key={brecha.item}>
              <div className="brecha-cabecera">
                <span className="codigo">{brecha.item}</span>
                <span className={`etiqueta-valor valor-${brecha.valor.toLowerCase()}`}>{brecha.valor === "NC" ? "No cumple" : "Parcial"}</span>
              </div>
              <p>{brecha.enunciado}</p>
              <p className="brecha-detalle">
                {brecha.apartado && <span>{brecha.apartado}</span>}
                {brecha.responsable && <span>Responsable: {brecha.responsable}</span>}
              </p>
              <p className="brecha-accion"><strong>Acción de mejora:</strong> {brecha.accion_mejora || "Sin acción registrada."}</p>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}

function Historial({ api, organizacionId, normaId, actual, alElegir }) {
  const cargar = useCallback(() => api.listarEvaluaciones({ organizacionId, normaId }), [api, organizacionId, normaId]);
  const { datos, error } = usarCarga(cargar);

  return (
    <section aria-labelledby="titulo-historial">
      <h3 id="titulo-historial">Historial de esta norma</h3>
      {error && <p className="error" role="alert">{error}</p>}
      {!datos && !error && <p role="status">Cargando el historial…</p>}
      {datos?.length === 1 && (
        <p className="vacio historial-unico">
          Solo existe una evaluación registrada para esta norma ({formatearFecha(datos[0].fecha)} · {formatearPorcentaje(datos[0].porcentaje)}).
          Cuando registres una nueva evaluación, aquí aparecerá el gráfico comparativo en el tiempo.
        </p>
      )}
      {datos?.length > 1 && (
        <GraficoBarras
          titulo="Cumplimiento en el tiempo"
          descripcion="De la evaluación más antigua a la más reciente."
          datos={datosHistorial(datos).map((d, posicion) => ({ ...d, nombre: `${d.fecha} (n.º ${posicion + 1})` }))}
          categoria="nombre"
          encabezadoCategoria="Evaluación"
          horizontal={false}
          alElegir={(dato) => alElegir(dato.evaluacionId)}
        />
      )}
      {datos?.length > 0 && (
        <div className="tabla-contenedor">
          <table className="tabla">
            <caption className="solo-lectores">Evaluaciones de esta norma, de la más reciente a la más antigua</caption>
            <thead><tr><th scope="col">Fecha</th><th scope="col">Cumplimiento</th><th scope="col">Estado</th><th scope="col"><span className="solo-lectores">Acción</span></th></tr></thead>
            <tbody>
              {datos.map((evaluacion) => (
                <tr key={evaluacion.id} aria-current={evaluacion.id === actual ? "true" : undefined}>
                  <th scope="row">{formatearFecha(evaluacion.fecha)}</th>
                  <td>{formatearPorcentaje(evaluacion.porcentaje)}</td>
                  <td><Estado valor={evaluacion.estado} /></td>
                  <td>
                    <button type="button" aria-pressed={evaluacion.id === actual} onClick={() => alElegir(evaluacion.id)}>
                      {evaluacion.id === actual ? "Mostrando" : "Ver este resultado"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
