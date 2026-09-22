
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { guardarUsuario } from "../Usuario";
import "../estilos/inicioSesion.css";

function InicioSesion() {
  const navigate = useNavigate();
  const [correo, setCorreo] = useState("");
  const [contrasena, setContrasena] = useState("");

  const manejarSubmit = (evento) => {
    evento.preventDefault();
    if (!correo.trim() || !contrasena.trim()) return;

    // Sin backend 
    guardarUsuario({
      nombre: correo.split("@")[0],
      correo,
    });

    navigate("/dashboard");
  };

  return (
    <div className="contenedor-login">
      <div className="tarjeta-login">
        <h2>Iniciar Sesión</h2>

        <form onSubmit={manejarSubmit}>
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
          <button type="submit">Ingresar</button>
        </form>

        <p className="enlace-registro">
          ¿No tienes cuenta? <Link to="/registro">Crea una</Link>
        </p>
      </div>
    </div>
  );
}

export default InicioSesion;