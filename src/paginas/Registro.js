
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { guardarUsuario } from "../Usuario";
import "../estilos/registro.css";

function Registro() {
  const navigate = useNavigate();
  const [nombre, setNombre] = useState("");
  const [nombreMascota, setNombreMascota] =useState("");
  const [correo, setCorreo] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [confirmarContrasena, setConfirmarContrasena] = useState("");
  const [error, setError] = useState("");

  const manejarSubmit = (evento) => {
    evento.preventDefault();
    setError("");

    if (!nombre.trim() ||!nombreMascota.trim() || !correo.trim() || !contrasena.trim()) {
      setError("Completa todos los campos.");
      return;
    }
    if (contrasena !== confirmarContrasena) {
      setError("Las contraseñas no coinciden.");
      return;
    }

    // aqui registro sin backend
    guardarUsuario({ nombre, nombreMascota, correo });
    navigate("/dashboard");
  };

  return (
    <div className="contenedor-registro">
      <div className="tarjeta-registro">
        <h2>Crear cuenta</h2>

        <form onSubmit={manejarSubmit}>
          <input
            type="text"
            placeholder="Nombre completo"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />
          <input
            type="text"
            placeholder="Nombre de mascota"
            value={nombreMascota}
            onChange={(e) => setNombreMascota(e.target.value)}>

            </input>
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
          <input
            type="password"
            placeholder="Confirmar contraseña"
            value={confirmarContrasena}
            onChange={(e) => setConfirmarContrasena(e.target.value)}
          />

          {error && <p className="mensaje-error">{error}</p>}

          <button type="submit">Registrarse</button>
        </form>

        <p className="enlace-registro">
          ¿Ya tienes cuenta? <Link to="/inicio-sesion">Inicia sesión</Link>
        </p>
      </div>
    </div>
  );
}

export default Registro;