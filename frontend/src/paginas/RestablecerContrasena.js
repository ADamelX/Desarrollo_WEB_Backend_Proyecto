// src/paginas/RestablecerContrasena.js

import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import api, { mensajeError } from "../api";
import MedidorContrasena, { nivelContrasena } from "../MedidorContrasena";
import "../estilos/inicioSesion.css";

function RestablecerContrasena() {
  const [parametros] = useSearchParams();
  const token = parametros.get("token"); // viene en el enlace: /restablecer?token=...

  const [contrasena, setContrasena] = useState("");
  const [confirmar, setConfirmar] = useState("");
  const [error, setError] = useState("");
  const [listo, setListo] = useState(false);
  const [cargando, setCargando] = useState(false);

  const manejarSubmit = async (evento) => {
    evento.preventDefault();
    setError("");

    if (!contrasena || !confirmar) {
      setError("Completa los dos campos.");
      return;
    }
    if (contrasena !== confirmar) {
      setError("Las contraseñas no coinciden.");
      return;
    }
    if (nivelContrasena(contrasena) === "débil") {
      setError("La contraseña es débil. Usa mayúsculas, minúsculas, números y símbolos.");
      return;
    }

    setCargando(true);
    try {
      await api.post("/auth/restablecer", { token, contrasena });
      setListo(true);
    } catch (e) {
      setError(mensajeError(e));
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="contenedor-login">
      <div className="tarjeta-login">
        <h2>Nueva contraseña</h2>

        {!token ? (
          <div className="aviso aviso-error">⚠️ El enlace no es válido.</div>
        ) : listo ? (
          <>
            <div className="aviso aviso-ok">✅ Contraseña actualizada.</div>
            <p className="enlace-registro">
              <Link to="/inicio-sesion">Ir a iniciar sesión →</Link>
            </p>
          </>
        ) : (
          <>
            {error && <div className="aviso aviso-error" role="alert">⚠️ {error}</div>}

            <form onSubmit={manejarSubmit} noValidate>
              <input
                type="password"
                placeholder="Nueva contraseña"
                value={contrasena}
                onChange={(e) => setContrasena(e.target.value)}
              />
              <MedidorContrasena contrasena={contrasena} />
              <input
                type="password"
                placeholder="Confirmar contraseña"
                value={confirmar}
                onChange={(e) => setConfirmar(e.target.value)}
              />
              <button type="submit" disabled={cargando}>
                {cargando ? "Guardando..." : "Cambiar contraseña"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

export default RestablecerContrasena;