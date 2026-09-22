
import { useState, useEffect } from "react";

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

// Catálogo de logros. "condicion" recibe los datos actuales y devuelve true/false.
// Para agregar un logro nuevo, solo se añade un objeto aquí.
export function construirCatalogoLogros(habitos, medicamentos) {
  const mejorRachaGlobal = habitos.reduce((max, h) => Math.max(max, h.mejorRacha), 0);
  const habitosActivos = habitos.length;
  const tratamientosCompletados = medicamentos.filter((m) => m.pastillasRestantes === 0).length;
  const tieneHabitoPersonalizado = habitos.some((h) => h.esPersonalizado);

  return [
    {
      clave: "primer-habito",
      icono: "🌱",
      nombre: "Primeros pasos",
      descripcion: "Activa tu primer hábito.",
      desbloqueado: habitosActivos >= 1,
    },
    {
      clave: "racha-3",
      icono: "🔥",
      nombre: "Constancia inicial",
      descripcion: "Mantén una racha de 3 días en cualquier hábito.",
      desbloqueado: mejorRachaGlobal >= 3,
    },
    {
      clave: "racha-7",
      icono: "🔥🔥",
      nombre: "Una semana firme",
      descripcion: "Mantén una racha de 7 días en cualquier hábito.",
      desbloqueado: mejorRachaGlobal >= 7,
    },
    {
      clave: "racha-30",
      icono: "🏆",
      nombre: "Hábito de vida",
      descripcion: "Mantén una racha de 30 días en cualquier hábito.",
      desbloqueado: mejorRachaGlobal >= 30,
    },
    {
      clave: "meta-personalizada",
      icono: "🎯",
      nombre: "A tu manera",
      descripcion: "Crea tu primer hábito personalizado.",
      desbloqueado: tieneHabitoPersonalizado,
    },
    {
      clave: "multi-habito",
      icono: "🧩",
      nombre: "Rutina completa",
      descripcion: "Ten 3 o más hábitos activos al mismo tiempo.",
      desbloqueado: habitosActivos >= 3,
    },
    {
      clave: "tratamiento-completo",
      icono: "💊",
      nombre: "Tratamiento cumplido",
      descripcion: "Termina un tratamiento de medicación completo.",
      desbloqueado: tratamientosCompletados >= 1,
    },
  ];
}

function Logros() {
  const [logros, setLogros] = useState([]);

  useEffect(() => {
    const habitos = cargarHabitos();
    const medicamentos = cargarMedicamentos();
    setLogros(construirCatalogoLogros(habitos, medicamentos));
  }, []);

  const desbloqueados = logros.filter((l) => l.desbloqueado);

  return (
    <div className="logros">
      <h2>Mis logros</h2>
      <p className="texto-ayuda">
        {desbloqueados.length} de {logros.length} medallas desbloqueadas
      </p>

      <div className="grid-logros">
        {logros.map((logro) => (
          <div
            key={logro.clave}
            className={`tarjeta-logro ${logro.desbloqueado ? "desbloqueado" : "bloqueado"}`}
          >
            <span className="icono-logro">{logro.desbloqueado ? logro.icono : "🔒"}</span>
            <h4>{logro.nombre}</h4>
            <p>{logro.descripcion}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Logros;