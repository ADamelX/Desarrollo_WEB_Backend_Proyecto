// src/paginas/OlvideContrasena.js
import { useState } from "react";
import { Link } from "react-router-dom";
import api, { mensajeError } from "../api";
import "../estilos/inicioSesion.css";

function OlvideContrasena() {
  const [correo, setCorreo] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  const manejarSubmit = async (evento) => {
    evento.preventDefault();
    setError("");
    setMensaje("");

    if (!correo.trim()) {
      setError("Escribe tu correo electrónico.");
      return;
    }

    setCargando(true);
    try {
      const { data } = await api.post("/auth/olvide", { correo: correo.trim() });
      setMensaje(data.mensaje);
    } catch (e) {
      setError(mensajeError(e));
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="contenedor-login">
      <div className="tarjeta-login">
        <h2>Recuperar contraseña</h2>
        <p className="captcha-pregunta">Te enviaremos un enlace para crear una nueva.</p>

        {mensaje && <div className="aviso aviso-ok">✅ {mensaje}</div>}
        {error && <div className="aviso aviso-error" role="alert">⚠️ {error}</div>}

        <form onSubmit={manejarSubmit} noValidate>
          <input
            type="email"
            placeholder="Correo electrónico"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
          />
          <button type="submit" disabled={cargando}>
            {cargando ? "Enviando..." : "Enviar enlace"}
          </button>
        </form>

        <p className="enlace-registro">
          <Link to="/inicio-sesion">← Volver a iniciar sesión</Link>
        </p>
      </div>
    </div>
  );
}

export default OlvideContrasena;