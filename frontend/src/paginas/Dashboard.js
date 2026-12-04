
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { construirCatalogoLogros } from "./Logros";
import { obtenerUsuario } from "../Usuario";
import aguaImg from "../imagenes/agua.png";
import pastillasImg from "../imagenes/pastillas.png";
import { HABITOS_PREDETERMINADOS } from "./Habitos";
import trofeoImg from "../imagenes/trofeo.png";
import "../estilos/dashboard.css";

const CLAVE_HABITOS = "vitahabits_habitos";
const CLAVE_MEDICAMENTOS = "vitahabits_medicamentos";

// Fecha local 
const aFechaLocal = (fecha) => fecha.toLocaleDateString("en-CA");
const hoyISO = () => aFechaLocal(new Date());

const diasEntre = (fechaA, fechaB) =>
  Math.round((new Date(fechaB) - new Date(fechaA)) / (1000 * 60 * 60 * 24));

const FRASES = [
  "La consistencia es la clave del éxito a largo plazo.",
  "Un vaso de agua a la vez, un día a la vez.",
  "Pequeños hábitos hoy, grandes cambios mañana.",
  "No tiene que ser perfecto, tiene que ser constante.",
  "Cuidarte es la mejor inversión que puedes hacer.",
];

//reinicia el progreso del día y rompe la racha si pasaron días sin cumplir
function actualizarRachaAlCargar(habito) {
  if (!habito.ultimaFechaCompletado) return { ...habito, completadoHoy: false };
  const dias = diasEntre(habito.ultimaFechaCompletado, hoyISO());
  if (dias === 0) return { ...habito, completadoHoy: true };
  if (dias === 1) return { ...habito, completadoHoy: false, progreso: 0 };
  return { ...habito, completadoHoy: false, progreso: 0, racha: 0 };
}

function cargarHabitos() {
  const datos = localStorage.getItem(CLAVE_HABITOS);
  return (datos ? JSON.parse(datos) : []).map(actualizarRachaAlCargar);
}

function cargarMedicamentos() {
  const datos = localStorage.getItem(CLAVE_MEDICAMENTOS);
  return datos ? JSON.parse(datos) : [];
}

// Cuántas veces se marcó un hábito hoy
const progresoDeHoy = (h) =>
  h.historial ? h.historial.filter((f) => f === hoyISO()).length : h.progreso;

// Medicación: tomas de hoy y dosis que le tocan por día
const tomasDeHoy = (m) =>
  (m.historialTomas || []).filter((t) => aFechaLocal(new Date(t)) === hoyISO()).length;
const dosisPorDia = (m) => Math.max(1, Math.round(24 / m.frecuenciaHoras));

// Los últimos 7 días, de más antiguo a hoy
const ultimos7Dias = () =>
  Array.from({ length: 7 }, (_, i) => {
    const dia = new Date();
    dia.setDate(dia.getDate() - (6 - i));
    return {
      fecha: aFechaLocal(dia),
      etiqueta: dia.toLocaleDateString("es", { weekday: "short" }).replace(".", ""),
    };
  });
const saludoSegunHora = () => {
  const hora = new Date().getHours();
  if (hora < 12) return "Buenos días";
  if (hora < 19) return "Buenas tardes";
  return "Buenas noches";
};
function Dashboard() {
  const usuario = obtenerUsuario();
  const [habitos, setHabitos] = useState(cargarHabitos);
  const [medicamentos, setMedicamentos] = useState(cargarMedicamentos);

  useEffect(() => {
    localStorage.setItem(CLAVE_HABITOS, JSON.stringify(habitos));
  }, [habitos]);

  useEffect(() => {
    localStorage.setItem(CLAVE_MEDICAMENTOS, JSON.stringify(medicamentos));
  }, [medicamentos]);

  // ---------- Acciones ----------
  const incrementarProgreso = (id) => {
    setHabitos(
      habitos.map((h) => {
        if (h.id !== id) return h;
        const historial = h.historial || [];
        const progresoHoy = historial.filter((f) => f === hoyISO()).length;
        if (progresoHoy >= h.meta) return h;

        const nuevoProgreso = progresoHoy + 1;
        const seCompletaAhora = nuevoProgreso >= h.meta && !h.completadoHoy;

        return {
          ...h,
          historial: [...historial, hoyISO()],
          progreso: nuevoProgreso,
          completadoHoy: seCompletaAhora ? true : h.completadoHoy,
          racha: seCompletaAhora ? h.racha + 1 : h.racha,
          mejorRacha: seCompletaAhora ? Math.max(h.mejorRacha, h.racha + 1) : h.mejorRacha,
          ultimaFechaCompletado: seCompletaAhora ? hoyISO() : h.ultimaFechaCompletado,
        };
      })
    );
  };

  const marcarPastillaTomada = (id) => {
    setMedicamentos(
      medicamentos.map((m) =>
        m.id === id && m.pastillasRestantes > 0
          ? {
              ...m,
              pastillasRestantes: m.pastillasRestantes - 1,
              historialTomas: [...(m.historialTomas || []), new Date().toISOString()],
            }
          : m
      )
    );
  };

  // ---------- Datos calculados para mostrar ----------
  const habitoAgua = habitos.find((h) => h.clave === "agua");
  const otrosHabitos = habitos.filter((h) => h.clave !== "agua");
  const medicamentosActivos = medicamentos.filter((m) => m.pastillasRestantes > 0);
  const pendientes = habitos.filter((h) => progresoDeHoy(h) < h.meta).length;

  // Racha: la mejor racha actual entre tus hábitos y cuánto falta para la siguiente medalla
  const rachaActual = habitos.reduce((max, h) => Math.max(max, h.racha), 0);
  const metaRacha = rachaActual < 3 ? 3 : rachaActual < 7 ? 7 : 30;
  const porcentajeRacha = Math.min(100, Math.round((rachaActual / metaRacha) * 100));

  // Gráfico semanal: acciones registradas por día (hábitos + tomas de medicación)
  const datosSemana = ultimos7Dias().map((dia) => {
    const deHabitos = habitos.reduce(
      (total, h) => total + (h.historial || []).filter((f) => f === dia.fecha).length,
      0
    );
    const deMedicacion = medicamentos.reduce(
      (total, m) =>
        total +
        (m.historialTomas || []).filter((t) => aFechaLocal(new Date(t)) === dia.fecha).length,
      0
    );
    return { ...dia, total: deHabitos + deMedicacion };
  });
  const maximoSemana = Math.max(...datosSemana.map((d) => d.total), 1);
  const haySemana = datosSemana.some((d) => d.total > 0);

  // Logros: primero los ganados, luego los bloqueados
  const logros = construirCatalogoLogros(habitos, medicamentos);
  const desbloqueados = logros.filter((l) => l.desbloqueado);
  const porcentajeLogros = logros.length
    ? Math.round((desbloqueados.length / logros.length) * 100)
    : 0;
  const medallasVista = [...desbloqueados, ...logros.filter((l) => !l.desbloqueado)].slice(0, 4);

  const fechaHoy = new Date().toLocaleDateString("es", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
  const frase = FRASES[new Date().getDate() % FRASES.length];

  return (
    <div className="dashboard">
      {/* ---------- Saludo ---------- */}
            <header className="cabecera-dash">
        <div className="cabecera-saludo">
          <p className="fecha-dash">{fechaHoy}</p>
          <h2>
            {saludoSegunHora()}, <span>{usuario?.nombre}</span>
          </h2>
          <p className={`estado-dia ${habitos.length > 0 && pendientes === 0 ? "completo" : ""}`}>
            {habitos.length === 0
              ? "Activa tu primer hábito para comenzar"
              : pendientes === 0
              ? "✓ Has completado todos tus hábitos de hoy"
              : `${pendientes} ${pendientes === 1 ? "hábito pendiente" : "hábitos pendientes"} hoy`}
          </p>
        </div>

        <blockquote className="cita-dash">
          <p>{frase}</p>
          <footer>Mensaje del día</footer>
        </blockquote>
      </header>

      <div className="grid-dash">
        {/* ---------- Resumen de bienestar ---------- */}
        <section className="panel panel-dorado panel-ancho">
          <h3>Resumen de bienestar diario</h3>

          <div className="mini-grid">
            <article className="mini-tarjeta mini-agua">
              <div className="mini-cabecera">
                <div className="mini-icono">
                <img src={aguaImg} alt="Icono de agua" className="icono-mini" />
                </div>
                <div>
                  <h4>Hidratación</h4>
                  {habitoAgua ? (
                    <p>{progresoDeHoy(habitoAgua)} de {habitoAgua.meta} vasos</p>
                  ) : (
                    <p>Aún no activas este hábito</p>
                  )}
                </div>
              </div>

              {habitoAgua ? (
                <>
                  <div className="barra">
                    <div
                      className="barra-relleno"
                      style={{ width: `${Math.min(100, (progresoDeHoy(habitoAgua) / habitoAgua.meta) * 100)}%` }}
                    />
                  </div>

                  <div className="vasos-dash">
                    {Array.from({ length: habitoAgua.meta }).map((_, indice) => {
                      const tomado = indice < progresoDeHoy(habitoAgua);
                      return (
                        <button
                          key={indice}
                          className={`dash-vaso ${tomado ? "dash-vaso-tomado" : ""}`}
                          onClick={() => incrementarProgreso(habitoAgua.id)}
                          disabled={tomado}
                          title={tomado ? "Ya tomado" : "Marcar como tomado"}
                        >
                          💧
                        </button>
                      );
                    })}
                  </div>
                </>
              ) : (
                <Link to="/habitos" className="enlace-dash">Activar hábito de agua →</Link>
              )}
            </article>

            <article className="mini-tarjeta mini-racha">
              <div
                className="anillo anillo-racha"
                style={{ "--pct": porcentajeRacha }}
              >
                <div className="anillo-centro">
                  <strong>{rachaActual}</strong>
                  <span>{rachaActual === 1 ? "día" : "días"} de racha</span>
                </div>
              </div>
              <p className="nota-racha">
                {rachaActual >= 30
                  ? "¡Eres una leyenda!"
                  : `Próxima medalla a los ${metaRacha} días 🔥`}
              </p>
            </article>
          </div>
        </section>

        {/* ---------- Hábitos activos ---------- */}
          <section className="panel panel-verde">
          <h3>Tus hábitos activos</h3>

          {otrosHabitos.length === 0 ? (
            <p className="vacio">Aún no tienes más hábitos activos.</p>
          ) : (
            <ul className="items-dash">
              {otrosHabitos.map((h) => {
                const predet = HABITOS_PREDETERMINADOS.find((p) => p.clave === h.clave);
                const hecho = progresoDeHoy(h);
                const completo = hecho >= h.meta;
                return (
                  <li
                    key={h.id}
                    className="item-dash"
                    style={{ "--neon": predet ? predet.color : "#4ee3ab" }}
                  >
                    <div className="media-dash">
                      {predet?.imagen ? (
                        <img src={predet.imagen} alt="" />
                      ) : predet ? (
                        <span>{predet.icono}</span>
                      ) : (
                        <img src={trofeoImg} alt="" />
                      )}
                    </div>

                    <div className="item-info">
                      <div className="item-linea">
                        <span>{predet ? predet.nombre : h.nombre.replace(/^🎯\s*/, "")}</span>
                        <small>{hecho}/{h.meta}</small>
                      </div>
                      <div className="barra">
                        <div
                          className="barra-relleno"
                          style={{ width: `${Math.min(100, (hecho / h.meta) * 100)}%` }}
                        />
                      </div>
                    </div>

                    {completo ? (
                      <span className="check-dash">✓</span>
                    ) : (
                      <button className="btn-mini" onClick={() => incrementarProgreso(h.id)}>
                        +1
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          )}

          <Link to="/habitos" className="enlace-dash">Gestionar hábitos →</Link>
        </section>

        {/* ---------- Medicación activa ---------- */}
        <section className="panel panel-azul">
          <h3>Medicación activa</h3>

          {medicamentosActivos.length === 0 ? (
            <p className="vacio">No tienes medicación pendiente.</p>
          ) : (
            <ul className="items-dash">
              {medicamentosActivos.map((m) => {
                const tomas = tomasDeHoy(m);
                const dosis = dosisPorDia(m);
                const tomado = tomas >= dosis;
                return (
                  <li key={m.id} className="item-dash">
                    <div className="mini-icono">
                      <img src={pastillasImg} alt="Icono de pastillas" className="icono-mini" />
                    </div>
                    <div className="item-info">
                      <div className="item-linea">
                        <span>{m.nombre}</span>
                      </div>
                      <small>
                        {m.horaRecordatorio} ·{" "}
                        <span className={tomado ? "estado-ok" : "estado-pendiente"}>
                          {tomado ? "✅ Tomado" : `🔔 Pendiente (${tomas}/${dosis})`}
                        </span>
                      </small>
                      <small className="quedan">Quedan {m.pastillasRestantes}</small>
                    </div>
                    {!tomado && (
                      <button className="btn-mini" onClick={() => marcarPastillaTomada(m.id)}>
                        Tomada
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          )}

          <Link to="/habitos" className="enlace-dash">+ Gestionar medicación →</Link>
        </section>

        {/* ---------- Estadísticas semanales ---------- */}
        <section className="panel panel-verde">
          <h3>Estadísticas semanales</h3>
          <p className="texto-panel">Acciones registradas en los últimos 7 días.</p>

          {haySemana ? (
            <div className="grafico-semana">
              {datosSemana.map((dia, indice) => (
                <div key={dia.fecha} className="col-semana">
                  <small className="valor-col">{dia.total}</small>
                  <div className="zona-barra">
                    <div
                      className={`barra-semana ${indice === 6 ? "hoy" : ""}`}
                      style={{ height: `${(dia.total / maximoSemana) * 100}%` }}
                    />
                  </div>
                  <small className="etiqueta-col">{dia.etiqueta}</small>
                </div>
              ))}
            </div>
          ) : (
            <p className="vacio">Marca tus hábitos y aquí verás tu semana. 📊</p>
          )}
        </section>

        {/* ---------- Logros destacados ---------- */}
        <section className="panel panel-rosa">
          <h3>Logros destacados</h3>

          <div className="logros-dash">
            <div className="anillo anillo-logros" style={{ "--pct": porcentajeLogros }}>
              <div className="anillo-centro">
                <strong>{desbloqueados.length} de {logros.length}</strong>
                <span>medallas</span>
              </div>
            </div>

            <div className="medallas-dash">
              {medallasVista.map((l) => (
                <span
                  key={l.clave}
                  className={`medalla-dash ${l.desbloqueado ? "ganada" : ""}`}
                  title={l.nombre}
                >
                  {l.desbloqueado ? l.icono : "🔒"}
                </span>
              ))}
            </div>
          </div>

          <Link to="/logros" className="enlace-dash enlace-rosa">Ver todos los logros →</Link>
        </section>

        {/* ---------- Mensaje inspirador ---------- */}
        <section className="panel panel-ancho panel-cita">
          <h3>Mensaje del día</h3>
          <p className="cita">“{frase}” 🌱</p>
        </section>
      </div>
    </div>
  );
}

export default Dashboard;