// src/paginas/Dashboard.js
import { Link } from "react-router-dom";
import { construirCatalogoLogros } from "./Logros";
import { HABITOS_PREDETERMINADOS } from "./Habitos";
import { obtenerUsuario } from "../Usuario";
import api, { mensajeError } from "../api";
import { useDatos } from "../useDatos";
import "../estilos/dashboard.css";
import aguaImg from "../imagenes/agua.png";
import pastillasImg from "../imagenes/pastillas.png";
import trofeoImg from "../imagenes/trofeo.png";
import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { useEstadisticas, descargarReportePdf, estiloTooltip } from "../useEstadisticas";

// Fecha local AAAA-MM-DD
const aFechaLocal = (fecha) => fecha.toLocaleDateString("en-CA");
const hoyISO = () => aFechaLocal(new Date());

const FRASES = [
  "La consistencia es la clave del éxito a largo plazo.",
  "Un vaso de agua a la vez, un día a la vez.",
  "Pequeños hábitos hoy, grandes cambios mañana.",
  "No tiene que ser perfecto, tiene que ser constante.",
  "Cuidarte es la mejor inversión que puedes hacer.",
];

// Saludo según la hora del día
const saludoSegunHora = () => {
  const hora = new Date().getHours();
  if (hora < 12) return "Buenos días";
  if (hora < 19) return "Buenas tardes";
  return "Buenas noches";
};

// Cuántas veces se marcó un hábito hoy
const progresoDeHoy = (h) => h.historial.filter((f) => f === hoyISO()).length;

// Medicación: tomas de hoy y dosis que le tocan por día
const tomasDeHoy = (m) =>
  m.historialTomas.filter((t) => aFechaLocal(new Date(t)) === hoyISO()).length;
const dosisPorDia = (m) => Math.max(1, Math.round(24 / m.frecuenciaHoras));

function Dashboard() {
  const usuario = obtenerUsuario();
  const { habitos, medicamentos, recargar } = useDatos();
  // Estadísticas que calcula el backend (se vuelven a pedir cuando cambian los hábitos)
  const { datos: stats } = useEstadisticas(habitos);
  const [descargando, setDescargando] = useState(false);
  const [viendoPdf, setViendoPdf] = useState(false);
  const [pdfUrl, setPdfUrl] = useState(null);

  const generarPdf = async () => {
    setDescargando(true);
    try {
      await descargarReportePdf();
    } catch {
      alert("No se pudo generar el reporte.");
    } finally {
      setDescargando(false);
    }
  };

  const verPdf = async () => {
  setViendoPdf(true);
  try {
    const { data } = await api.get("/reportes/pdf", {
      params: { fecha: hoyISO() },
      responseType: "blob",
    });

    const archivo = new Blob([data], { type: "application/pdf" });
    setPdfUrl(URL.createObjectURL(archivo));
  } catch {
    alert("No se pudo abrir la vista previa del reporte.");
    setViendoPdf(false);
  }
};

const cerrarPdf = () => {
  if (pdfUrl) URL.revokeObjectURL(pdfUrl);
  setPdfUrl(null);
  setViendoPdf(false);
};

  // ---------- Acciones (llaman al backend y recargan) ----------
  const incrementarProgreso = async (id) => {
    try {
      await api.post(`/habitos/${id}/marcar`, { fecha: hoyISO() });
      await recargar();
    } catch (e) {
      alert(mensajeError(e));
    }
  };

  const marcarPastillaTomada = async (id) => {
    try {
      await api.post(`/medicamentos/${id}/tomar`);
      await recargar();
    } catch (e) {
      alert(mensajeError(e));
    }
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

                {/* ---------- Estadísticas semanales (gráfico con datos del backend) ---------- */}
        <section className="panel panel-verde">
          <h3>Estadísticas semanales</h3>
          <p className="texto-panel">Registros de hábitos en los últimos 7 días.</p>

          {stats && stats.resumen.registrosSemana > 0 ? (
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={stats.dias}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="etiqueta" stroke="#9db8b1" />
                <YAxis allowDecimals={false} stroke="#9db8b1" width={30} />
                <Tooltip contentStyle={estiloTooltip} cursor={{ fill: "rgba(255,255,255,0.05)" }} />
                <Bar dataKey="registros" name="Registros" fill="#16a97b" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p className="vacio">Marca tus hábitos y aquí verás tu semana. 📊</p>
          )}

          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        <button
          className="btn-pdf"
          onClick={verPdf}
          disabled={viendoPdf}
        >
          {viendoPdf ? "Generando..." : "👁 Ver PDF"}
        </button>

        <button
          className="btn-pdf"
          onClick={generarPdf}
          disabled={descargando}
        >
          {descargando ? "Generando..." : "📄 Descargar reporte PDF"}
        </button>
</div>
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

      </div>
      {pdfUrl && (
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 9999,
          background: "rgba(0,0,0,0.85)",
          display: "flex",
          flexDirection: "column",
          padding: "20px",
        }}
      >
        <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "10px" }}>
          <button className="btn-pdf" onClick={cerrarPdf}>
            ✕ Cerrar
          </button>
        </div>

        <iframe
          src={pdfUrl}
          title="Vista previa del reporte VitaHabits"
          style={{ width: "100%", flex: 1, border: "none", borderRadius: "10px" }}
        />
      </div>
    )}
    </div>
  );
}

export default Dashboard;
