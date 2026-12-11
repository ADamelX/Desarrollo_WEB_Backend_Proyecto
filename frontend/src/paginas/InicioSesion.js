import { useState, useEffect, useCallback } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { guardarUsuario } from "../Usuario";
import api, { mensajeError } from "../api";
import "../estilos/inicioSesion.css";

function InicioSesion() {
  const navigate = useNavigate();
  const location = useLocation();
  const [correo, setCorreo] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [captcha, setCaptcha] = useState(null);
  const [respuesta, setRespuesta] = useState("");
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  // Pide una suma nueva al backend
  const cargarCaptcha = useCallback(async () => {
    setRespuesta("");
    try {
      const { data } = await api.get("/auth/captcha");
      setCaptcha(data);
    } catch (e) {
      setCaptcha(null);
      setError(mensajeError(e));
    }
  }, []);

  useEffect(() => {
    cargarCaptcha();
  }, [cargarCaptcha]);

  const manejarSubmit = async (evento) => {
    evento.preventDefault();
    setError("");
    if (!correo.trim() || !contrasena || !respuesta.trim()) {
      setError("Completa todos los campos.");
      return;
    }

    setCargando(true);
    try {
      const { data } = await api.post("/auth/login", {
        correo: correo.trim(),
        contrasena,
        captchaId: captcha?.id,
        captchaRespuesta: respuesta.trim(),
      });
      guardarUsuario(data);
      navigate("/dashboard");
    } catch (e) {
      setError(mensajeError(e));
      cargarCaptcha(); // cada CAPTCHA sirve una sola vez
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="contenedor-login">
      <div className="tarjeta-login">
        <br />
        <br />
        <div className="logo-formulario">
          <img src="/logoo.png" alt="Logo de VitaHabits" className="VitaHabits" />
        </div>

        <h2>Iniciar Sesión</h2>

        {location.state?.registrado && !error && (
          <div className="aviso aviso-ok">✅ Cuenta creada. Ya puedes ingresar.</div>
        )}
        {error && (
          <div className="aviso aviso-error" role="alert">⚠️ {error}</div>
        )}

        <form onSubmit={manejarSubmit} noValidate>
          <input
            type="email"
            placeholder="Correo electrónico"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
          />
          <input
            type="password"
            placeholder="Contraseña"
            value={contrasena}
            onChange={(e) => setContrasena(e.target.value)}
          />
          <p className="captcha-pregunta">🤖 {captcha ? captcha.pregunta : "Cargando CAPTCHA..."}</p>
          <input
            type="text"
            inputMode="numeric"
            placeholder="Tu respuesta"
            value={respuesta}
            onChange={(e) => setRespuesta(e.target.value)}
          />
          <button type="submit" disabled={cargando}>
            {cargando ? "Ingresando..." : "Ingresar"}
          </button>
        </form>

        <p className="enlace-registro">
          ¿No tienes cuenta? <Link to="/registro">Crea una</Link>
        </p>
        <p className="enlace-registro">
          <Link to="/olvide">¿Olvidaste tu contraseña?</Link>
        </p>
        <br />
      </div>
    </div>
  );
}

export default InicioSesion;