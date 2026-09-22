import { useState } from "react";
import { obtenerUsuario, guardarUsuario } from "../Usuario";
import "../estilos/perfil.css";

const CLAVE_HABITOS = "vitahabitshabitos";

function cargarHabitos() {
  const datos = localStorage.getItem(CLAVE_HABITOS);
  return datos ? JSON.parse(datos) : [];
}

function PerfilUsuario() {
  const [usuario, setUsuario] = useState(obtenerUsuario());
  const [editando, setEditando] = useState(false);
  const [nombre, setNombre] = useState(usuario?.nombre || "");
  

  const habitos = cargarHabitos();
  const mejorHabito = habitos.reduce(
    (mejor, h) => (h.mejorRacha > (mejor?.mejorRacha || 0) ? h : mejor),
    null
  );

  const guardarCambios = (evento) => {
    evento.preventDefault();
    const usuarioActualizado = { ...usuario, nombre};
    guardarUsuario(usuarioActualizado);
    setUsuario(usuarioActualizado);
    setEditando(false);
  };

  if (!usuario) {
    return (
      <div className="perfil-vacio">
        Debes iniciar sesión para ver tu perfil.
      </div>
    );
  }

  return (
    <div className="perfil">
      <div className="tarjeta-perfil contenedor-usuario">
        <div className="avatar-perfil">
          {usuario.nombre ? usuario.nombre.charAt(0).toUpperCase() : "U"}
        </div>

        {editando ? (
          <form className="formulario-edicion" onSubmit={guardarCambios}>
            <input
              type="text"
              className="input-perfil"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
            />
            <button type="submit" className="boton-primario">
              Guardar
            </button>
          </form>
        ) : (
          <div className="info-usuario">
            <h2>{usuario.nombre}</h2>
            <p className="nombreMascota">{usuario.nombreMascota}</p>
            <p className="correo-usuario">{usuario.correo}</p>
            <button
              className="boton-editar"
              onClick={() => setEditando(true)}
            >
              Editar nombre
            </button>
          </div>
        )}
      </div>

      <div className="tarjeta-perfil tarjeta-racha">
        <h2>Tu mejor racha</h2>
        {mejorHabito ? (
          <p className="destacado-racha">
            🔥 {mejorHabito.nombre}: <span>{mejorHabito.mejorRacha} días</span>
          </p>
        ) : (
          <p className="sin-habitos">Aún no tienes hábitos activos.</p>
        )}
      </div>
    </div>
  );
}

export default PerfilUsuario;