// src/paginas/Dashboard.js
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { construirCatalogoLogros } from "./Logros";
import { obtenerUsuario } from "../Usuario";
import "../estilos/dashboard.css";

const CLAVE_HABITOS = "vitahabits_habitos";
const CLAVE_MEDICAMENTOS = "vitahabits_medicamentos";
const hoyISO = () => new Date().toISOString().split("T")[0];

function cargarHabitos() {
  const datos = localStorage.getItem(CLAVE_HABITOS);
  return datos ? JSON.parse(datos) : [];
}
function cargarMedicamentos() {
  const datos = localStorage.getItem(CLAVE_MEDICAMENTOS);
  return datos ? JSON.parse(datos) : [];
}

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

  const logros = construirCatalogoLogros(habitos, medicamentos);
  const desbloqueados = logros.filter((l) => l.desbloqueado);
  const ultimaMedalla = desbloqueados[desbloqueados.length - 1];

  const habitosPendientesHoy = habitos.filter((h) => !h.completadoHoy);
  const medicamentosDeHoy = medicamentos.filter((m) => m.pastillasRestantes > 0);

  return (
    <div className="dashboard">
      <div className="saludo-dashboard">
        <h2>Hola, {usuario?.nombre} 👋</h2>
        <p>Este es tu resumen de hoy</p>
      </div>

      <div className="grid-dashboard">
        <section className="resumen-logros">
          <p>{desbloqueados.length} de {logros.length} medallas</p>
          {ultimaMedalla && <p>Última: {ultimaMedalla.icono} {ultimaMedalla.nombre}</p>}
          <Link to="/logros">Ver todos los logros →</Link>
        </section>

        <section className="tarjeta-dashboard">
          <h3>Hábitos pendientes hoy</h3>

          {habitosPendientesHoy.length === 0 ? (
            <p>¡Ya completaste todos tus hábitos de hoy! 🎉</p>
          ) : (
            <ul className="lista-habitos">
              {habitosPendientesHoy.map((h) => (
                <li key={h.id} className="tarjeta-habito">
                  <div>
                    <h3>{h.nombre}</h3>
                    <div className="fila-vasos">
                      {Array.from({ length: h.meta }).map((_, indice) => {
                        const tomado = indice < h.progreso;
                        return (
                          <button
                            key={indice}
                            className={`vaso ${tomado ? "vaso-tomado" : ""}`}
                            onClick={() => incrementarProgreso(h.id)}
                            disabled={tomado}
                            title={tomado ? "Ya tomado" : "Marcar como tomado"}
                          >
                            💧
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}

          <Link to="/habitos">Gestionar hábitos →</Link>
        </section>

        <section className="tarjeta-dashboard">
          <h3>Medicación activa</h3>

          {medicamentosDeHoy.length === 0 ? (
            <p>No tienes medicación pendiente.</p>
          ) : (
            <ul className="lista-habitos">
              {medicamentosDeHoy.map((m) => (
                <li key={m.id} className="tarjeta-habito">
                  <div>
                    <span>{m.nombre} 💊</span>
                    <p>a las {m.horaRecordatorio} · quedan {m.pastillasRestantes}</p>
                  </div>
                  <button onClick={() => marcarPastillaTomada(m.id)}>Tomada</button>
                </li>
              ))}
            </ul>
          )}

          <Link to="/habitos">Gestionar medicación →</Link>
        </section>
      </div>
    </div>
  );
}

export default Dashboard;