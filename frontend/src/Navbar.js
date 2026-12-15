// src/Navbar.js
import { useState, useEffect } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import api from "./api";
import { obtenerUsuario, cerrarSesion } from "./Usuario";
import "./estilos/navbar.css";

// Íconos de línea (estilo Feather) dibujados con SVG, para no instalar librerías
const ICONOS = {
  menu: (
    <>
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </>
  ),
  cerrar: (
    <>
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </>
  ),
  flecha: <polyline points="9 18 15 12 9 6" />,
  inicio: (
    <>
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </>
  ),
  habitos: (
    <>
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </>
  ),
  logros: (
    <>
      <circle cx="12" cy="8" r="7" />
      <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
    </>
  ),
  perfil: (
    <>
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </>
  ),
  salir: (
    <>
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" y1="12" x2="9" y2="12" />
    </>
  ),
};

function Icono({ nombre, clase = "nv-icono" }) {
  return (
    <svg
      className={clase}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICONOS[nombre]}
    </svg>
  );
}

// Las tres secciones principales. Para agregar una página al menú, agrégala aquí
const ENLACES = [
  { ruta: "/dashboard", texto: "Inicio", icono: "inicio" },
  { ruta: "/habitos", texto: "Hábitos", icono: "habitos" },
  { ruta: "/logros", texto: "Logros", icono: "logros" },
];

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [usuario, setUsuario] = useState(obtenerUsuario());
  const [abierto, setAbierto] = useState(false); // ¿el menú lateral está abierto?

  // Al cambiar de página: vuelve a leer la sesión y cierra el menú lateral
  useEffect(() => {
    setUsuario(obtenerUsuario());
    setAbierto(false);
  }, [location]);

  // Con el menú lateral abierto: bloquea el scroll de la página y deja cerrarlo con Escape
  useEffect(() => {
    document.body.style.overflow = abierto ? "hidden" : "";

    const alPulsarTecla = (evento) => {
      if (evento.key === "Escape") setAbierto(false);
    };
    window.addEventListener("keydown", alPulsarTecla);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", alPulsarTecla);
    };
  }, [abierto]);

  // En el celular deja espacio abajo para que la barra inferior no tape el contenido
  useEffect(() => {
    document.body.classList.toggle("con-barra-inferior", Boolean(usuario));
    return () => document.body.classList.remove("con-barra-inferior");
  }, [usuario]);

  const manejarCerrarSesion = async () => {
    setAbierto(false);
    try {
      await api.post("/auth/logout"); // registra la salida y cierra el token en el servidor
    } catch {
      // si falla, igual se cierra la sesión en este navegador
    }
    cerrarSesion();
    setUsuario(null);
    navigate("/");
  };

  const inicial = usuario?.nombre?.charAt(0).toUpperCase() ?? "?";

  return (
    <>
      {/* ================= BARRA SUPERIOR ================= */}
      <header className="nv-barra">
        {usuario && (
          <button
            className="nv-burger"
            onClick={() => setAbierto(true)}
            aria-label="Abrir menú"
            aria-expanded={abierto}
          >
            <Icono nombre="menu" />
          </button>
        )}

        <Link to={usuario ? "/dashboard" : "/"} className="nv-logo">
          <img
            src="/logoo.png"
            alt=""
            onError={(evento) => {
              evento.target.style.display = "none";
            }}
          />
          <span className="nv-logo-a">Vita</span>
          <span className="nv-logo-b">Habits</span>
        </Link>

        {usuario ? (
          <>
            {/* Enlaces para pantallas grandes */}
            <nav className="nv-enlaces" aria-label="Principal">
              {ENLACES.map((enlace) => (
                <NavLink
                  key={enlace.ruta}
                  to={enlace.ruta}
                  className={({ isActive }) => `nv-link ${isActive ? "activo" : ""}`}
                >
                  <Icono nombre={enlace.icono} />
                  {enlace.texto}
                </NavLink>
              ))}

              <NavLink
                to="/perfil"
                className={({ isActive }) => `nv-link nv-perfil ${isActive ? "activo" : ""}`}
              >
                <span className="nv-avatar">{inicial}</span>
                <span className="nv-nombre">{usuario.nombre}</span>
              </NavLink>

              <button className="nv-salir" onClick={manejarCerrarSesion}>
                <Icono nombre="salir" />
                Salir
              </button>
            </nav>

            {/* Avatar para el celular */}
            <Link to="/perfil" className="nv-avatar-movil" aria-label="Mi perfil">
              <span className="nv-avatar">{inicial}</span>
            </Link>
          </>
        ) : (
          <div className="nv-sesion">
            <Link to="/registro" className="nv-registro">Registrarse</Link>
            <Link to="/inicio-sesion" className="nv-entrar">
              <span className="nv-largo">Iniciar sesión</span>
              <span className="nv-corto">Entrar</span>
            </Link>
          </div>
        )}
      </header>

      {usuario && (
        <>
          {/* ================= MENÚ LATERAL (celular) ================= */}
          <div
            className={`nv-fondo ${abierto ? "abierto" : ""}`}
            onClick={() => setAbierto(false)}
          />

          <aside
            className={`nv-drawer ${abierto ? "abierto" : ""}`}
            role="dialog"
            aria-modal="true"
            aria-label="Menú"
            aria-hidden={!abierto}
          >
            <div className="nv-drawer-cabecera">
              <Link to="/dashboard" className="nv-logo">
                <img
                  src="/logoo.png"
                  alt=""
                  onError={(evento) => {
                    evento.target.style.display = "none";
                  }}
                />
                <span className="nv-logo-a">Vita</span>
                <span className="nv-logo-b">Habits</span>
              </Link>
              <button className="nv-cerrar" onClick={() => setAbierto(false)} aria-label="Cerrar menú">
                <Icono nombre="cerrar" />
              </button>
            </div>

            <div className="nv-usuario">
              <span className="nv-avatar nv-avatar-grande">{inicial}</span>
              <div>
                <strong>{usuario.nombre}</strong>
                <small>{usuario.correo}</small>
              </div>
            </div>

            <ul className="nv-lista">
              {[{ ruta: "/perfil", texto: "Mi perfil", icono: "perfil" }, ...ENLACES].map((enlace) => (
                <li key={enlace.ruta}>
                  <NavLink
                    to={enlace.ruta}
                    className={({ isActive }) => `nv-item ${isActive ? "activo" : ""}`}
                  >
                    <span className="nv-item-icono">
                      <Icono nombre={enlace.icono} />
                    </span>
                    <span className="nv-item-texto">{enlace.texto}</span>
                    <Icono nombre="flecha" clase="nv-flecha" />
                  </NavLink>
                </li>
              ))}
            </ul>

            <button className="nv-item nv-item-salir" onClick={manejarCerrarSesion}>
              <span className="nv-item-icono">
                <Icono nombre="salir" />
              </span>
              <span className="nv-item-texto">Cerrar sesión</span>
            </button>

            <p className="nv-version">VitaHabits v1.0</p>
          </aside>

          {/* ================= BARRA INFERIOR FLOTANTE (celular) ================= */}
          <nav className="nv-tabs" aria-label="Navegación móvil">
            {ENLACES.map((enlace) => (
              <NavLink
                key={enlace.ruta}
                to={enlace.ruta}
                className={({ isActive }) => `nv-tab ${isActive ? "activa" : ""}`}
              >
                <Icono nombre={enlace.icono} />
                <span className="nv-tab-texto">{enlace.texto}</span>
              </NavLink>
            ))}

            <NavLink
              to="/perfil"
              className={({ isActive }) => `nv-tab ${isActive ? "activa" : ""}`}
            >
              <span className="nv-avatar nv-avatar-mini">{inicial}</span>
              <span className="nv-tab-texto">Perfil</span>
            </NavLink>
          </nav>
        </>
      )}
    </>
  );
}

export default Navbar;