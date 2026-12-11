import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api, { mensajeError } from "../api";
import "../estilos/registro.css";
//import MedidorContrasena, { nivelContrasena } from "../MedidorContrasena";
import MedidorContrasena from "../MedidorContrasena";

// Misma regla que usa el backend
function nivelContrasena(contrasena) {
  let puntos = 0;
  if (contrasena.length >= 8) puntos++;
  if (contrasena.length >= 12) puntos++;
  if (/[a-z]/.test(contrasena) && /[A-Z]/.test(contrasena)) puntos++;
  if (/\d/.test(contrasena)) puntos++;
  if (/[^A-Za-z0-9]/.test(contrasena)) puntos++;

  if (puntos <= 2) return "débil";
  if (puntos <= 4) return "intermedio";
  return "fuerte";
}

const COLORES = { débil: "#ff6b6b", intermedio: "#f2b84b", fuerte: "#4ee38a" };

function Registro() {
  const navigate = useNavigate();
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [confirmarContrasena, setConfirmarContrasena] = useState("");
  const [error, setError] = useState("");

  const nivel = nivelContrasena(contrasena);

  // Revisa los campos antes de enviarlos
  const validar = () => {
    if (nombre.trim().length < 2) return "El nombre debe tener al menos 2 caracteres.";
    if (!/^\S+@\S+\.\S+$/.test(correo.trim())) return "Escribe un correo válido.";
    if (contrasena.length < 8) return "La contraseña debe tener al menos 8 caracteres.";
    if (nivel === "débil") return "La contraseña es débil.";
    if (contrasena !== confirmarContrasena) return "Las contraseñas no coinciden.";
    return "";
  };

  const manejarSubmit = async (evento) => {
    evento.preventDefault();
    const problema = validar();
    setError(problema);
    if (problema) return;

    try {
      await api.post("/usuarios", { nombre: nombre.trim(), correo: correo.trim(), contrasena });
           navigate("/inicio-sesion", { state: { registrado: true } });
    } catch (e) {
      setError(mensajeError(e));
    }
  };

  return (
    <div className="contenedor-registro">
      <div className="tarjeta-registro">
        <br />
        <br />
        <div className="logo-formulario">
          <img src="/logoo.png" alt="Logo " className="VitaHabits" />
        </div>
        <h2>Crear cuenta</h2>

        <form onSubmit={manejarSubmit} noValidate>
          <input
            type="text"
            placeholder="Nombre completo"
            maxLength={50}
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />
          <input
            type="email"
            placeholder="Correo electrónico"
            maxLength={100}
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
          />
          <input
            type="password"
            placeholder="Contraseña"
            maxLength={64}
            value={contrasena}
            onChange={(e) => setContrasena(e.target.value)}
          />
          <MedidorContrasena contrasena={contrasena} />
          {contrasena && (
            <p style={{ color: COLORES[nivel] }}>Contraseña: {nivel}</p>
          )}
          <input
            type="password"
            placeholder="Confirmar contraseña"
            maxLength={64}
            value={confirmarContrasena}
            onChange={(e) => setConfirmarContrasena(e.target.value)}
          />

          {error && <p className="mensaje-error">{error}</p>}

          <button type="submit">Registrarse</button>
        </form>

        <p className="enlace-registro">
          ¿Ya tienes cuenta? <Link to="/inicio-sesion">Inicia sesión</Link>
        </p>
        <br />
      </div>
    </div>
  );
}

export default Registro;