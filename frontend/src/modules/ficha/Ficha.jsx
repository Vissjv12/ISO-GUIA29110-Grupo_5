import React, { useEffect, useRef } from "react";

const accesos = { gratuito: "Gratuito", pago: "De pago", institucional: "Institucional" };

function Lista({ titulo, valores }) {
  if (!valores?.length) return null;
  return (
    <section>
      <h3>{titulo}</h3>
      <ul>{valores.map((valor, indice) => <li key={indice}>{valor}</li>)}</ul>
    </section>
  );
}

export function Ficha({ norma, codigosDisponibles, alAbrir }) {
  const titulo = useRef(null);
  useEffect(() => { titulo.current?.focus(); }, []);
  const enlace = new URL(norma.enlace_oficial);
  const admiteEnlace = enlace.protocol === "https:" || enlace.protocol === "http:";

  return (
    <article className="ficha">
      <div className="ficha-portada">
        <p className="codigo">{norma.codigo_oficial}</p>
        <h2 ref={titulo} tabIndex={-1}>{norma.titulo_resumido}</h2>
        <p>{norma.titulo}</p>
        <p>{norma.grupo} · Edición {norma.edicion}</p>
        {admiteEnlace && <a className="primario" href={enlace.href} target="_blank" rel="noreferrer">Descargar o consultar norma</a>}
        <span className="acceso">{accesos[norma.tipo_acceso]}</span>
      </div>
      <div className="ficha-contenido">
        <section><h3>Propósito</h3><p>{norma.proposito}</p></section>
        <section><h3>Introducción</h3><p className="introduccion">{norma.introduccion}</p></section>
        <Lista titulo="Audiencia" valores={norma.audiencia} />
        <Lista titulo="Perfiles relacionados" valores={norma.perfiles_relacionados} />
        <Lista titulo="Contenido principal" valores={norma.contenido_principal} />
        <section>
          <h3>Normas vinculadas</h3>
          <ul>{norma.normas_vinculadas.map(({ codigo, relacion }) => (
            <li key={codigo}>
              {codigosDisponibles.has(codigo) ? (
                <button type="button" className="enlace" onClick={() => alAbrir(codigo)}>{codigo}</button>
              ) : <strong>{codigo}</strong>} · {relacion}
            </li>
          ))}</ul>
        </section>
        <Lista titulo="Fuentes" valores={norma.fuentes.map(({ referencia_apa }) => referencia_apa)} />
      </div>
    </article>
  );
}
