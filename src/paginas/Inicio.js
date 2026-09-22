
import { Link } from "react-router-dom";
import { obtenerUsuario } from "../Usuario";
import { construirCatalogoLogros } from "./Logros";
import "../estilos/inicio.css";

function Inicio() {
  const usuario = obtenerUsuario();

  return (
    <div className="inicio">
      <section className="hero">
        <h2>Construye hábitos saludables cada día</h2>
        <p>
          Organiza tu hidratación, controla tu medicación y mantén una vida
          más sana mediante objetivos diarios.
        </p>

        <Link
          to={usuario ? "/dashboard" : "/inicio-sesion"}
          className="btn-empezar"
        >
          {usuario ? "Ir a mi dashboard" : "Comenzar ahora"}
        </Link>
      </section>

      <section className="beneficios">
        <div className="tarjeta">
          <h3>💧 Hidratación</h3>
          <p>Lleva el control de tu consumo diario de agua.</p>
        </div>
        <div className="tarjeta">
          <h3>💊 Medicación</h3>
          <p>Recibe recordatorios para medicamentos y vitaminas.</p>
        </div>
        <div className="tarjeta">
          <h3>🏆 Logros</h3>
          <p>Desbloquea medallas y aumenta tu motivación.</p>
        </div>
      </section>
      {/* Nueva ruta agregada en la parte inferior */}
      <footer className="footer-rutas">
        <Link to="https://www.minsalud.gob.bo/" className="enlace-inferior">
          Contacto y Soporte
        </Link>
      </footer>
    </div>
  );
}

export default Inicio;