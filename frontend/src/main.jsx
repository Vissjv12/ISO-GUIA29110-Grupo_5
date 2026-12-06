import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { esDemostracion, iniciarSesion } from "./api.mjs";
import { Biblioteca } from "./modules/biblioteca/Biblioteca.jsx";
import { Admin } from "./modules/admin/Admin.jsx";
import "./styles.css";

function Login({ alEntrar }) {
  const [estado, cambiarEstado] = useState({ enviando: false, error: "" });

  async function enviar(evento) {
    evento.preventDefault();
    const datos = new FormData(evento.currentTarget);
    cambiarEstado({ enviando: true, error: "" });
    try {
      alEntrar(await iniciarSesion(datos.get("correo").trim(), datos.get("password")));
    } catch (error) {
      cambiarEstado({ enviando: false, error: error.message });
    }
  }

  return (
    <main className="login">
      <div className="login-intro">
        <span className="marca">ISO-Guía 29110</span>
        <h1>Biblioteca de normas</h1>
        <p>Consulta la familia ISO/IEC 29110 y encuentra sus documentos oficiales.</p>
      </div>
      <form onSubmit={enviar}>
        <h2>Iniciar sesión</h2>
        {esDemostracion && <p className="ayuda">Demostración · <code>demo@example.com</code> / <code>iso-demo</code></p>}
        <label>Correo electrónico<input name="correo" type="email" autoComplete="username" required /></label>
        <label>Contraseña<input name="password" type="password" autoComplete="current-password" required /></label>
        {estado.error && <p className="error" role="alert">{estado.error}</p>}
        <button className="primario" type="submit" disabled={estado.enviando}>{estado.enviando ? "Entrando…" : "Entrar"}</button>
      </form>
    </main>
  );
}

function App() {
  const [sesion, cambiarSesion] = useState(null);
  const [vista, cambiarVista] = useState("biblioteca");
  if (!sesion) return <Login alEntrar={cambiarSesion} />;

  return (
    <>
      <header className="barra">
        <div className="barra-interior">
          <span className="marca">ISO-Guía 29110</span>
          <div className="sesion">
            <span>{sesion.usuario.nombre}</span>
            <button type="button" onClick={() => { cambiarSesion(null); cambiarVista("biblioteca"); }}>Cerrar sesión</button>
          </div>
        </div>
      </header>
      {sesion.usuario.rol === "admin" && <nav className="admin-nav" aria-label="Módulos">
        <button type="button" aria-pressed={vista === "biblioteca"} onClick={() => cambiarVista("biblioteca")}>Biblioteca</button>
        <button type="button" aria-pressed={vista === "admin"} onClick={() => cambiarVista("admin")}>Administración</button>
      </nav>}
      {vista === "admin" && sesion.usuario.rol === "admin" ? <Admin sesion={sesion} /> : <Biblioteca />}
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
