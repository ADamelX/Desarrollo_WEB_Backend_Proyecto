import { useState } from "react";  
import { Link } from "react-router-dom";
import { obtenerUsuario } from "../Usuario";
import "../estilos/inicio.css";
import heroImg from "../imagenes/hero.png";
import aguaImg from "../imagenes/agua.png";
import pastillasImg from "../imagenes/pastillas.png";
import trofeoImg from "../imagenes/trofeo.png";
import mealPrepImg from "../imagenes/meal-prep.jpg";  
import batidoImg from "../imagenes/batido.jpg";        
import bowlImg from "../imagenes/bowl.jpg";   

// si imagen 404
const ocultarSiFalla = (evento) => {
  evento.target.style.display = "none";
};

const BENEFICIOS = [
  { clave: "agua", icono: "💧", imagen: aguaImg, titulo: "Hidratación", texto: "Lleva el control de tu consumo diario de agua." },
  { clave: "medicacion", icono: "💊", imagen: pastillasImg, titulo: "Medicación", texto: "Recibe recordatorios para medicamentos y vitaminas." },
  { clave: "logros", icono: "🏆", imagen: trofeoImg, titulo: "Logros", texto: "Desbloquea medallas y aumenta tu motivación." },
];

<br />
const RECETAS = [
  {
    clave: "meal-prep",
    emoji: "🥗",
    imagen: mealPrepImg,
    titulo: "Meal prep saludable",
    resumen: "Deja tus comidas de la semana listas en un solo rato.",
    tiempo: "40 min",
    ingredientes: ["Pechuga de pollo o garbanzos", "Arroz integral o quinua", "Brócoli y zanahoria", "Aceite de oliva", "Sal y limón"],
    pasos: [
      "Cocina el arroz o la quinua.",
      "Cocina la proteína y las verduras con un poco de aceite de oliva.",
      "Reparte todo en recipientes con tapa.",
      "Guárdalos en el refrigerador hasta por 4 días.",
    ],
  },
  {
    clave: "batido",
    emoji: "🍓",
    imagen: batidoImg,
    titulo: "Batido de frutas",
    resumen: "Una merienda fresca y rápida para hidratarte.",
    tiempo: "5 min",
    ingredientes: ["1 plátano", "1 taza de fresas", "1 taza de leche o yogur", "1 cucharada de avena", "Hielo"],
    pasos: [
      "Pon todos los ingredientes en la licuadora.",
      "Licúa durante 1 minuto hasta que quede cremoso.",
      "Sirve bien frío.",
    ],
  },
  {
    clave: "bowl",
    emoji: "🥑",
    imagen: bowlImg,
    titulo: "Bowl balanceado",
    resumen: "Proteína, verduras y grasas buenas en un solo plato.",
    tiempo: "20 min",
    ingredientes: ["Quinua cocida", "1 palta", "1 tomate", "Garbanzos cocidos", "1 huevo cocido", "Limón y sal"],
    pasos: [
      "Pon la quinua como base del bowl.",
      "Agrega la palta, el tomate, los garbanzos y el huevo en rodajas.",
      "Aliña con limón y sal.",
    ],
  },
];

// Testimonios de ejemplo: reemplázalos por opiniones reales de tus usuarios
const OPINIONES = [
  { nombre: "Ana S.", estrellas: 5, texto: "¡VitaHabits me ha ayudado a beber más agua!" },
  { nombre: "Carlos M.", estrellas: 5, texto: "Los recordatorios me ayudan a no olvidar mis vitaminas." },
  { nombre: "Lucía R.", estrellas: 4, texto: "Las rachas y las medallas me dan ganas de seguir cada día." },
];

function Inicio() {
  const usuario = obtenerUsuario();
    const [recetaAbierta, setRecetaAbierta] = useState(null);
  const [indiceOpinion, setIndiceOpinion] = useState(0);

  const receta = RECETAS.find((r) => r.clave === recetaAbierta);
  const opinion = OPINIONES[indiceOpinion];

  const opinionAnterior = () =>
    setIndiceOpinion((indiceOpinion - 1 + OPINIONES.length) % OPINIONES.length);
  const opinionSiguiente = () =>
    setIndiceOpinion((indiceOpinion + 1) % OPINIONES.length);
  return (
    <div className="inicio">
      <br />
      <br />
      <br />
  
      <section className="hero">
        <div className="hero-texto">
          <h1>Construye hábitos saludables cada día</h1>
          <br />
          <p>
            Organiza tu hidratación, controla tu medicación y mantén una vida
            más sana mediante objetivos diarios.
          </p>
        <br />
          <Link
            to={usuario ? "/dashboard" : "/inicio-sesion"}
            className="btn-empezar"
          >
            {usuario ? "Ir a mi dashboard" : "Comenzar ahora"}
          </Link>
        </div>

        <div className="hero-imagen">
          <img src={heroImg} alt="Ilustración de bienestar" onError={ocultarSiFalla} />
        </div>
      </section>
      <br />
      <br />
      <section className="beneficios">
        {BENEFICIOS.map((b) => (
          <div key={b.clave} className={`tarjeta-beneficio beneficio-${b.clave}`}>
            <div className="icono-beneficio">
              <span>{b.icono}</span>
              <img src={b.imagen} alt="" onError={ocultarSiFalla} />
            </div>
            <div>
              <h3>{b.titulo}</h3>
              <div className="linea-acento" />
              <p>{b.texto}</p>
            </div>
          </div>
        ))}
      </section>
      
      
            <section className="seccion-inicio">
      <br />
      <br />
        <h2>Recetas para tus hábitos</h2>

        <div className="grid-recetas">
          {RECETAS.map((r) => (
            <article key={r.clave} className="tarjeta-receta">
              <div className="foto-receta">
                <span>{r.emoji}</span>
                <img src={r.imagen} alt={r.titulo} onError={ocultarSiFalla} />
              </div>
              <div className="cuerpo-receta">
                <h3>{r.titulo}</h3>
                <p>{r.resumen}</p>
                <p className="tiempo-receta">⏱ {r.tiempo}</p>
                <button className="btn-receta" onClick={() => setRecetaAbierta(r.clave)}>
                  Ver receta
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
      <br />
      <br />
      <section className="seccion-inicio">
        <h2>Lo que dicen nuestros usuarios</h2>
          <br />
        <div className="carrusel">
          <button className="flecha" onClick={opinionAnterior} aria-label="Opinión anterior">
            ‹
          </button>

          <div className="opinion" key={indiceOpinion}>
            <span className="avatar-opinion">{opinion.nombre.charAt(0)}</span>
            <div>
              <h4>{opinion.nombre}</h4>
              <p className="estrellas">
                {"★".repeat(opinion.estrellas)}
                {"☆".repeat(5 - opinion.estrellas)}
              </p>
              <p>“{opinion.texto}”</p>
            </div>
          </div>

          <button className="flecha" onClick={opinionSiguiente} aria-label="Opinión siguiente">
            ›
          </button>
        </div>

        <div className="puntos">
          {OPINIONES.map((o, i) => (
            <span
              key={o.nombre}
              className={`punto ${i === indiceOpinion ? "activo" : ""}`}
            />
          ))}
        </div>
      </section>

      <footer className="pie-inicio">Contacto y Soporte</footer>
            {receta && (
        <div className="modal-fondo" onClick={() => setRecetaAbierta(null)}>
          <div className="modal-receta" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-cerrar"
              onClick={() => setRecetaAbierta(null)}
              aria-label="Cerrar"
            >
              ✕
            </button>

            <h3>{receta.emoji} {receta.titulo}</h3>
            <p className="tiempo-receta">⏱ {receta.tiempo}</p>

            <h4>Ingredientes</h4>
            <ul className="lista-receta">
              {receta.ingredientes.map((ing) => (
                <li key={ing}>{ing}</li>
              ))}
            </ul>

            <h4>Preparación</h4>
            <ol className="lista-receta">
              {receta.pasos.map((paso) => (
                <li key={paso}>{paso}</li>
              ))}
            </ol>
          </div>
        </div>
      )}
    </div>
  );
}

export default Inicio;