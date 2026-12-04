
import { useState } from "react";
import { Link } from "react-router-dom";
import { obtenerUsuario, guardarUsuario } from "../Usuario";
import { construirCatalogoLogros } from "./Logros";
import trofeoImg from "../imagenes/trofeo.png";
import montaniaImg from "../imagenes/mountain.png";
import "../estilos/perfil.css";

const CLAVE_HABITOS = "vitahabits_habitos";
const CLAVE_MEDICAMENTOS = "vitahabits_medicamentos";

// Fecha local AAAA-MM-DD (igual que en Habitos.js y Dashboard.js)
const aFechaLocal = (fecha) => fecha.toLocaleDateString("en-CA");
const hoyISO = () => aFechaLocal(new Date());

const diasEntre = (fechaA, fechaB) =>
  Math.round((new Date(fechaB) - new Date(fechaA)) / (1000 * 60 * 60 * 24));

function cargarHabitos() {
  const datos = localStorage.getItem(CLAVE_HABITOS);
  return datos ? JSON.parse(datos) : [];
}

function cargarMedicamentos() {
  const datos = localStorage.getItem(CLAVE_MEDICAMENTOS);
  return datos ? JSON.parse(datos) : [];
}

// Veces que se marcó un hábito / se tomó un medicamento en una fecha
const registrosDelDia = (h, fecha) => (h.historial || []).filter((f) => f === fecha).length;
const tomasDelDia = (m, fecha) =>
  (m.historialTomas || []).filter((t) => aFechaLocal(new Date(t)) === fecha).length;

// Día en que se creó el hábito (el id guarda la hora de creación)
const creadoEl = (h) => aFechaLocal(new Date(Math.floor(h.id)));

// La racha solo cuenta si se cumplió hoy o ayer; si no, ya se rompió
const rachaVigente = (h) => {
  if (!h.ultimaFechaCompletado) return 0;
  return diasEntre(h.ultimaFechaCompletado, hoyISO()) <= 1 ? h.racha : 0;
};

// Los últimos 7 días, de más antiguo a hoy
const ultimos7Dias = () =>
  Array.from({ length: 7 }, (_, i) => {
    const dia = new Date();
    dia.setDate(dia.getDate() - (6 - i));
    return {
      fecha: aFechaLocal(dia),
      etiqueta: dia.toLocaleDateString("es", { weekday: "short" }).charAt(0).toUpperCase(),
    };
  });

const DIAS_SEMANA = ["L", "M", "M", "J", "V", "S", "D"];

function PerfilUsuario() {
  const [usuario, setUsuario] = useState(obtenerUsuario());
  const [editando, setEditando] = useState(false);
  const [nombre, setNombre] = useState(usuario?.nombre || "");
  const [error, setError] = useState("");
  const [mes, setMes] = useState(() => {
    const hoy = new Date();
    return new Date(hoy.getFullYear(), hoy.getMonth(), 1);
  });

  if (!usuario) {
    return (
      <div className="perfil">
        <p className="perfil-vacio">
          Debes iniciar sesión para ver tu perfil. <Link to="/inicio-sesion">Iniciar sesión</Link>
        </p>
      </div>
    );
  }

  const habitos = cargarHabitos();
  const medicamentos = cargarMedicamentos();

  // ---------- Cálculo de un día: cuántos hábitos había y cuántos se cumplieron ----------
  const datosDelDia = (fecha) => {
    const activos = habitos.filter((h) => creadoEl(h) <= fecha);
    const cumplidos = activos.filter((h) => registrosDelDia(h, fecha) >= h.meta).length;
    const hayActividad =
      habitos.some((h) => registrosDelDia(h, fecha) > 0) ||
      medicamentos.some((m) => tomasDelDia(m, fecha) > 0);

    let nivel = 0; // 0 = sin actividad, 1 = algo de progreso, 2 = todo completo
    if (activos.length > 0 && cumplidos === activos.length) nivel = 2;
    else if (hayActividad) nivel = 1;

    return {
      activos: activos.length,
      cumplidos,
      nivel,
      porcentaje: activos.length ? Math.round((cumplidos / activos.length) * 100) : 0,
    };
  };

  // ---------- Estadísticas ----------
  const rachaActual = habitos.reduce((max, h) => Math.max(max, rachaVigente(h)), 0);
  const mejorRacha = habitos.reduce((max, h) => Math.max(max, h.mejorRacha), 0);
  const registrosTotales =
    habitos.reduce((total, h) => total + (h.historial || []).length, 0) +
    medicamentos.reduce((total, m) => total + (m.historialTomas || []).length, 0);

  const datosSemana = ultimos7Dias().map((dia) => ({ ...dia, ...datosDelDia(dia.fecha) }));
  const totalActivos = datosSemana.reduce((t, d) => t + d.activos, 0);
  const totalCumplidos = datosSemana.reduce((t, d) => t + d.cumplidos, 0);
  const cumplimiento = totalActivos ? Math.round((totalCumplidos / totalActivos) * 100) : 0;

  // ---------- Calendario del mes ----------
  const anio = mes.getFullYear();
  const numMes = mes.getMonth();
  const huecos = (new Date(anio, numMes, 1).getDay() + 6) % 7; // la semana empieza en lunes
  const diasDelMes = new Date(anio, numMes + 1, 0).getDate();
  const hoy = hoyISO();

  const celdas = [
    ...Array.from({ length: huecos }, () => null),
    ...Array.from({ length: diasDelMes }, (_, i) => {
      const fecha = aFechaLocal(new Date(anio, numMes, i + 1));
      return { dia: i + 1, fecha, futuro: fecha > hoy, ...datosDelDia(fecha) };
    }),
  ];

  const ahora = new Date();
  const esMesActual = anio === ahora.getFullYear() && numMes === ahora.getMonth();
  const cambiarMes = (cambio) => setMes(new Date(anio, numMes + cambio, 1));

  // ---------- Logros ----------
  const logros = construirCatalogoLogros(habitos, medicamentos);
  const desbloqueados = logros.filter((l) => l.desbloqueado);
  const medallasVista = [...desbloqueados, ...logros.filter((l) => !l.desbloqueado)].slice(0, 4);

  // ---------- Actividad reciente ----------
  const etiquetaFecha = (fecha, hora) => {
    let texto;
    if (fecha === hoy) texto = "Hoy";
    else if (diasEntre(fecha, hoy) === 1) texto = "Ayer";
    else texto = new Date(`${fecha}T00:00:00`).toLocaleDateString("es", { day: "numeric", month: "short" });
    return hora ? `${texto}, ${hora}` : texto;
  };

  const actividad = [
    ...habitos.flatMap((h) =>
      [...new Set(h.historial || [])].map((fecha) => {
        const veces = registrosDelDia(h, fecha);
        return {
          clave: `h-${h.id}-${fecha}`,
          fecha,
          hora: "",
          texto:
            veces >= h.meta
              ? `Completaste: ${h.nombre}`
              : `Avanzaste: ${h.nombre} (${veces}/${h.meta})`,
        };
      })
    ),
    ...medicamentos.flatMap((m) =>
      (m.historialTomas || []).map((toma, indice) => {
        const momento = new Date(toma);
        return {
          clave: `m-${m.id}-${indice}`,
          fecha: aFechaLocal(momento),
          hora: momento.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }),
          texto: `Tomaste: ${m.nombre}`,
        };
      })
    ),
  ]
    .sort((a, b) => (b.fecha + b.hora).localeCompare(a.fecha + a.hora))
    .slice(0, 6);

  // ---------- Editar nombre ----------
  const guardarCambios = (evento) => {
    evento.preventDefault();
    const limpio = nombre.trim();

    if (limpio.length < 2) {
      setError("El nombre debe tener al menos 2 caracteres.");
      return;
    }

    const actualizado = { ...usuario, nombre: limpio };
    guardarUsuario(actualizado);
    setUsuario(actualizado);
    setError("");
    setEditando(false);
  };

  const cancelarEdicion = () => {
    setNombre(usuario.nombre);
    setError("");
    setEditando(false);
  };

  return (
    <div className="perfil">
      {/* ---------- Cabecera ---------- */}
      <header className="perfil-cabecera">
        <div className="perfil-avatar-caja">
          <span className="perfil-avatar">{usuario.nombre.charAt(0).toUpperCase()}</span>
          <button
            className="perfil-editar"
            onClick={() => setEditando(true)}
            aria-label="Editar nombre"
            title="Editar nombre"
          >
            ✏️
          </button>
        </div>

        {editando ? (
          <form onSubmit={guardarCambios} className="perfil-form">
            <input
              type="text"
              value={nombre}
              maxLength={30}
              autoFocus
              onChange={(e) => setNombre(e.target.value)}
            />
            <div className="perfil-form-botones">
              <button type="submit" className="perfil-btn">Guardar</button>
              <button type="button" className="perfil-btn perfil-btn-sec" onClick={cancelarEdicion}>
                Cancelar
              </button>
            </div>
            {error && <p className="perfil-error">{error}</p>}
          </form>
        ) : (
          <>
            <h2>{usuario.nombre}</h2>
            <p className="perfil-correo">{usuario.correo}</p>
          </>
        )}

        <span className="perfil-estado">
          <i /> Miembro activo
        </span>
      </header>

      {/* ---------- Estadísticas ---------- */}
      <section className="perfil-stats">
        <div className="perfil-stat">
          <span>🔥</span>
          <strong>{rachaActual}</strong>
          <small>Días de racha</small>
        </div>
        <div className="perfil-stat">
          <span>🎯</span>
          <strong>{habitos.length}</strong>
          <small>Hábitos activos</small>
        </div>
        <div className="perfil-stat">
          <span>✅</span>
          <strong>{registrosTotales}</strong>
          <small>Registros</small>
        </div>
        <div className="perfil-stat">
          <span>📈</span>
          <strong>{cumplimiento}%</strong>
          <small>Cumplimiento (7 días)</small>
        </div>
      </section>

      {/* ---------- Mejor racha ---------- */}
      <section className="perfil-record">
        <img src={trofeoImg} alt="" />
        <div>
          <p className="perfil-record-etiqueta">Mi mejor racha</p>
          {mejorRacha > 0 ? (
            <>
              <p className="perfil-record-valor">
                {mejorRacha} {mejorRacha === 1 ? "día" : "días"} <span>consecutivos</span>
              </p>
              <p className="perfil-record-nota">¡Tu récord personal hasta ahora!</p>
            </>
          ) : (
            <p className="perfil-record-nota">Completa un hábito hoy para empezar tu racha.</p>
          )}
        </div>
      </section>

      {/* ---------- Calendario de constancia ---------- */}
      <section className="perfil-panel perfil-calendario">
        <div className="perfil-cal-principal">
          <div className="perfil-panel-cab">
            <h3>📅 Calendario de constancia</h3>
            <div className="perfil-mes">
              <button onClick={() => cambiarMes(-1)} aria-label="Mes anterior">‹</button>
              <span>{mes.toLocaleDateString("es", { month: "short", year: "numeric" })}</span>
              <button onClick={() => cambiarMes(1)} disabled={esMesActual} aria-label="Mes siguiente">
                ›
              </button>
            </div>
          </div>

          <div className="perfil-cal-semana">
            {DIAS_SEMANA.map((d, i) => (
              <span key={i}>{d}</span>
            ))}
          </div>

          <div className="perfil-cal-grid">
            {celdas.map((celda, indice) =>
              celda ? (
                <span
                  key={celda.fecha}
                  className={`perfil-dia nivel-${celda.nivel} ${celda.futuro ? "futuro" : ""} ${
                    celda.fecha === hoy ? "hoy" : ""
                  }`}
                  title={`${celda.fecha}: ${celda.cumplidos}/${celda.activos} hábitos`}
                >
                  {celda.dia}
                </span>
              ) : (
                <span key={`hueco-${indice}`} />
              )
            )}
          </div>

          <div className="perfil-leyenda">
            <span><i className="nivel-0" /> Sin actividad</span>
            <span><i className="nivel-1" /> Algo de progreso</span>
            <span><i className="nivel-2" /> Todo completo</span>
          </div>
        </div>

        <div className="perfil-cal-lema">
          <img src={montaniaImg} alt="" />
          <p>“Pequeños hábitos, grandes cambios.”</p>
        </div>
      </section>

      {/* ---------- Logros y progreso semanal ---------- */}
      <div className="perfil-doble">
        <section className="perfil-panel">
          <div className="perfil-panel-cab">
            <h3>🏆 Mis logros</h3>
            <Link to="/logros" className="perfil-enlace">Ver todos →</Link>
          </div>

          <div className="perfil-medallas">
            {medallasVista.map((l) => (
              <div key={l.clave} className={`perfil-medalla ${l.desbloqueado ? "ganada" : ""}`}>
                <span>{l.desbloqueado ? l.icono : "🔒"}</span>
                <small>{l.nombre}</small>
              </div>
            ))}
          </div>
        </section>

        <section className="perfil-panel">
          <div className="perfil-panel-cab">
            <h3>📊 Tu progreso semanal</h3>
          </div>

          {habitos.length === 0 ? (
            <p className="perfil-vacio">Activa un hábito para ver tu progreso.</p>
          ) : (
            <div className="perfil-semana">
              {datosSemana.map((dia, indice) => (
                <div key={dia.fecha} className="perfil-col">
                  <small>{dia.porcentaje}%</small>
                  <div className="perfil-zona">
                    <div
                      className={`perfil-barra ${indice === 6 ? "hoy" : ""}`}
                      style={{ height: `${dia.porcentaje}%` }}
                    />
                  </div>
                  <small>{dia.etiqueta}</small>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* ---------- Actividad reciente ---------- */}
      <section className="perfil-panel">
        <div className="perfil-panel-cab">
          <h3>🕘 Actividad reciente</h3>
        </div>

        {actividad.length === 0 ? (
          <p className="perfil-vacio">Aún no hay actividad. Marca tu primer hábito.</p>
        ) : (
          <ul className="perfil-actividad">
            {actividad.map((a) => (
              <li key={a.clave}>
                <span className="perfil-check">✓</span>
                <span className="perfil-act-texto">{a.texto}</span>
                <small>{etiquetaFecha(a.fecha, a.hora)}</small>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

export default PerfilUsuario;