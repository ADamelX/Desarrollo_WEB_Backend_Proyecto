
import { useState } from "react";
import "../estilos/logros.css";
import pastillasImg from "../imagenes/pastillas.png";
import trofeoImg from "../imagenes/trofeo.png";

const CLAVE_HABITOS = "vitahabits_habitos";
const CLAVE_MEDICAMENTOS = "vitahabits_medicamentos";

function cargarHabitos() {
  const datos = localStorage.getItem(CLAVE_HABITOS);
  return datos ? JSON.parse(datos) : [];
}

function cargarMedicamentos() {
  const datos = localStorage.getItem(CLAVE_MEDICAMENTOS);
  return datos ? JSON.parse(datos) : [];
}

// Catálogo de logros. Para agregar uno nuevo, copia un bloque y cambia sus datos.
//  - actual / objetivo: de ahí salen la barra de progreso y el "desbloqueado"
//  - imagen: null muestra el emoji; para usar una imagen, impórtala arriba y ponla aquí
//  - color: el color neón de la medalla
export function construirCatalogoLogros(habitos, medicamentos) {
  const mejorRachaGlobal = habitos.reduce((max, h) => Math.max(max, h.mejorRacha || 0), 0);
  const habitosActivos = habitos.length;
  const habitosPersonalizados = habitos.filter((h) => h.esPersonalizado).length;
  const tratamientosCompletados = medicamentos.filter((m) => m.pastillasRestantes === 0).length;

  const catalogo = [
    {
      clave: "primer-habito",
      icono: "🌱",
      imagen: null,
      color: "#4ee3ab",
      nombre: "Primeros pasos",
      descripcion: "Activa tu primer hábito.",
      actual: habitosActivos,
      objetivo: 1,
      unidad: "hábito",
    },
    {
      clave: "racha-3",
      icono: "🔥",
      imagen: null,
      color: "#ff8a4c",
      nombre: "Constancia inicial",
      descripcion: "Mantén una racha de 3 días en cualquier hábito.",
      actual: mejorRachaGlobal,
      objetivo: 3,
      unidad: "días",
    },
    {
      clave: "racha-7",
      icono: "⚡",
      imagen: null,
      color: "#ff6f9c",
      nombre: "Una semana firme",
      descripcion: "Mantén una racha de 7 días en cualquier hábito.",
      actual: mejorRachaGlobal,
      objetivo: 7,
      unidad: "días",
    },
    {
      clave: "racha-30",
      icono: "🏆",
      imagen: trofeoImg,
      color: "#f2b84b",
      nombre: "Hábito de vida",
      descripcion: "Mantén una racha de 30 días en cualquier hábito.",
      actual: mejorRachaGlobal,
      objetivo: 30,
      unidad: "días",
    },
    {
      clave: "meta-personalizada",
      icono: "🎯",
      imagen: null,
      color: "#3aa8ff",
      nombre: "A tu manera",
      descripcion: "Crea tu primer hábito personalizado.",
      actual: habitosPersonalizados,
      objetivo: 1,
      unidad: "hábito",
    },
    {
      clave: "multi-habito",
      icono: "🧩",
      imagen: null,
      color: "#b58cff",
      nombre: "Rutina completa",
      descripcion: "Ten 3 o más hábitos activos al mismo tiempo.",
      actual: habitosActivos,
      objetivo: 3,
      unidad: "hábitos",
    },
    {
      clave: "tratamiento-completo",
      icono: "💊",
      imagen: pastillasImg,
      color: "#2fd9e8",
      nombre: "Tratamiento cumplido",
      descripcion: "Termina un tratamiento de medicación completo.",
      actual: tratamientosCompletados,
      objetivo: 1,
      unidad: "tratamiento",
    },
  ];

  return catalogo.map((logro) => ({ ...logro, desbloqueado: logro.actual >= logro.objetivo }));
}

const RANGOS = ["Novato 🌱", "Aprendiz 💧", "Constante 🔥", "Experto ⚡", "Leyenda 👑"];

const FILTROS = [
  { clave: "todos", texto: "Todos" },
  { clave: "ganados", texto: "Ganados" },
  { clave: "pendientes", texto: "Por conseguir" },
];

const porcentajeDe = (logro) => Math.min(100, (logro.actual / logro.objetivo) * 100);
const progresoTexto = (logro) =>
  `${Math.min(logro.actual, logro.objetivo)}/${logro.objetivo} ${logro.unidad}`;

// Medalla hexagonal (la usan las tarjetas y la ventana de detalle)
function Insignia({ logro, grande }) {
  return (
    <div
      className={`lg-insignia-caja ${grande ? "grande" : ""} ${logro.desbloqueado ? "ganada" : "bloqueada"}`}
      style={{ "--neon": logro.color }}
    >
      <div className="lg-insignia">
        <div className="lg-insignia-int">
          {logro.imagen ? <img src={logro.imagen} alt="" /> : <span>{logro.icono}</span>}
        </div>
      </div>
      {!logro.desbloqueado && <span className="lg-candado">🔒</span>}
    </div>
  );
}

function Logros() {
  const [filtro, setFiltro] = useState("todos");
  const [seleccionado, setSeleccionado] = useState(null);

  const logros = construirCatalogoLogros(cargarHabitos(), cargarMedicamentos());
  const desbloqueados = logros.filter((l) => l.desbloqueado);
  const pendientes = logros.filter((l) => !l.desbloqueado);

  const porcentaje = logros.length
    ? Math.round((desbloqueados.length / logros.length) * 100)
    : 0;

  // Rango: 0-24% Novato, 25-49% Aprendiz, 50-74% Constante, 75-99% Experto, 100% Leyenda
  const rango = RANGOS[porcentaje === 100 ? 4 : Math.floor(porcentaje / 25)];

  // El próximo logro es el pendiente que tienes más avanzado
  const proximo = [...pendientes].sort((a, b) => porcentajeDe(b) - porcentajeDe(a))[0];

  const visibles =
    filtro === "ganados" ? desbloqueados : filtro === "pendientes" ? pendientes : logros;
  const detalle = logros.find((l) => l.clave === seleccionado);

  return (
    <div className="lg-pagina">
      {/* ---------- Encabezado ---------- */}
      <header className="lg-hero">
        <div className="lg-hero-trofeo">
          <img src={trofeoImg} alt="" />
        </div>

        <div className="lg-hero-info">
          <p className="lg-etiqueta">NIVEL {desbloqueados.length + 1}</p>
          <h1>{rango}</h1>

          <div className="lg-xp">
            <div className="lg-xp-relleno" style={{ width: `${porcentaje}%` }} />
          </div>
          <p className="lg-xp-texto">
            {desbloqueados.length} de {logros.length} medallas · {porcentaje}%
          </p>
        </div>

        {proximo && (
          <div className="lg-proximo">
            <small>Próximo logro</small>
            <strong>{proximo.nombre}</strong>
            <span>{progresoTexto(proximo)}</span>
          </div>
        )}
      </header>

      {/* ---------- Filtros ---------- */}
      <nav className="lg-filtros">
        {FILTROS.map((f) => (
          <button
            key={f.clave}
            className={`lg-filtro ${filtro === f.clave ? "activo" : ""}`}
            onClick={() => setFiltro(f.clave)}
          >
            {f.texto}
          </button>
        ))}
      </nav>

      {/* ---------- Medallas ---------- */}
      <div className="lg-grid">
        {visibles.map((logro) => (
          <button
            key={logro.clave}
            className={`lg-tarjeta ${logro.desbloqueado ? "ganada" : "bloqueada"}`}
            style={{ "--neon": logro.color }}
            onClick={() => setSeleccionado(logro.clave)}
          >
            <Insignia logro={logro} />
            <h3>{logro.nombre}</h3>
            <p>{logro.descripcion}</p>

            {logro.desbloqueado ? (
              <span className="lg-estado">✓ Desbloqueado</span>
            ) : (
              <div className="lg-progreso">
                <div className="lg-barra">
                  <div className="lg-barra-relleno" style={{ width: `${porcentajeDe(logro)}%` }} />
                </div>
                <small>{progresoTexto(logro)}</small>
              </div>
            )}
          </button>
        ))}
      </div>

      {visibles.length === 0 && (
        <p className="lg-vacio">
          {filtro === "ganados"
            ? "Todavía no has desbloqueado medallas. ¡Marca tu primer hábito!"
            : "¡Lo conseguiste todo! 🎉"}
        </p>
      )}

      {/* ---------- Detalle (al tocar una medalla) ---------- */}
      {detalle && (
        <div className="lg-modal-fondo" onClick={() => setSeleccionado(null)}>
          <div
            className="lg-modal"
            style={{ "--neon": detalle.color }}
            onClick={(e) => e.stopPropagation()}
          >
            <button className="lg-modal-cerrar" onClick={() => setSeleccionado(null)} aria-label="Cerrar">
              ✕
            </button>

            <Insignia logro={detalle} grande />
            <h2>{detalle.nombre}</h2>
            <p>{detalle.descripcion}</p>

            {detalle.desbloqueado ? (
              <span className="lg-estado">✓ ¡Logro desbloqueado!</span>
            ) : (
              <div className="lg-progreso">
                <div className="lg-barra">
                  <div className="lg-barra-relleno" style={{ width: `${porcentajeDe(detalle)}%` }} />
                </div>
                <small>Progreso: {progresoTexto(detalle)}</small>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Logros;