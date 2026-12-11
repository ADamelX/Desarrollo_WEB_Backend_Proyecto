// src/Navbar.js
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { obtenerUsuario, cerrarSesion } from "./Usuario";
import "./estilos/navbar.css";
import api from "./api";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [usuario, setUsuario] = useState(obtenerUsuario());

  useEffect(() => {
    setUsuario(obtenerUsuario());
  }, [location]);

  const manejarCerrarSesion = async () => {
    try {
      await api.post("/auth/logout"); // registra la salida en el log
    } catch {
      // si falla, igual se cierra la sesión en el navegador
    }
    cerrarSesion();
    setUsuario(null);
    navigate("/");
  };

  return (
    <nav className="navbar">
      <Link to={usuario ? "/dashboard" : "/"} className="navbar-logo">
        <img src="/logo.png" alt="Logo de VitaHabits" className="logo-navbar" / >
        <span className="logo-texto">
        <span className="logo-vita">Vita</span>
        <span className="logo-habits">Habits</span>
      </span>

      </Link>

      {usuario ? (
        <div className="navbar-links">
          <Link to="/habitos">Hábitos</Link>
          <Link to="/logros">Logros</Link>
          <Link to="/perfil" className="navbar-perfil">
            <span className="avatar-navbar">
              {usuario.nombre.charAt(0).toUpperCase()}
            </span>
            {usuario.nombre}
          </Link>
          <button onClick={manejarCerrarSesion} className="btn-salir">
            Salir
          </button>
        </div>
      ) : (
        <div className="navbar-links">
          <Link to="/registro" className="btn-registro">Registrarse</Link>
          <Link to="/inicio-sesion" className="btn-login">Iniciar Sesión</Link>
        </div>
      )}
    </nav>
  );
}

export default Navbar;