// src/paginas/Estadisticas.js
import { useState, useEffect } from "react";
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import api, { mensajeError } from "../api";
import "../estilos/estadisticas.css";

// Fecha local AAAA-MM-DD
const hoyISO = () => new Date().toLocaleDateString("en-CA");

// Estilo del cuadrito que aparece al pasar el mouse sobre un gráfico
const estiloTooltip = {
  background: "#13263a",
  border: "1px solid #3aa8ff",
  borderRadius: 8,
  color: "#e8fff6",
};

function Estadisticas() {
  const [datos, setDatos] = useState(null);
  const [error, setError] = useState("");
  const [descargando, setDescargando] = useState(false);

  // Al abrir la página pide las estadísticas al backend
  useEffect(() => {
    const cargar = async () => {
      try {
        const { data } = await api.get("/reportes/estadisticas", { params: { fecha: hoyISO() } });
        setDatos(data);
      } catch (e) {
        setError(mensajeError(e));
      }
    };
    cargar();
  }, []);

  // Descarga el PDF: se pide como "blob" (archivo) y se simula un clic en un enlace
  const descargarPdf = async () => {
    setDescargando(true);
    setError("");
    try {
      const { data } = await api.get("/reportes/pdf", {
        params: { fecha: hoyISO() },
        responseType: "blob",
      });
      const url = window.URL.createObjectURL(new Blob([data], { type: "application/pdf" }));
      const enlace = document.createElement("a");
      enlace.href = url;
      enlace.download = "reporte-vitahabits.pdf";
      enlace.click();
      window.URL.revokeObjectURL(url);
    } catch {
      setError("No se pudo generar el reporte.");
    } finally {
      setDescargando(false);
    }
  };

  return (
    <div className="est-pagina">
      <header className="est-cabecera">
        <div>
          <p className="est-etiqueta">Análisis</p>
          <h1>Estadísticas</h1>
          <p className="est-sub">Tu progreso de los últimos 7 días.</p>
        </div>
        <button className="est-btn-pdf" onClick={descargarPdf} disabled={descargando}>
          {descargando ? "Generando..." : "📄 Descargar reporte PDF"}
        </button>
      </header>

      {error && <p className="est-aviso">⚠️ {error}</p>}
      {!datos && !error && <p className="est-vacio">Cargando...</p>}

      {datos && (
        <>
          <section className="est-tarjetas">
            <div className="est-tarjeta">
              <strong>{datos.resumen.habitosActivos}</strong>
              <span>Hábitos activos</span>
            </div>
            <div className="est-tarjeta">
              <strong>{datos.resumen.mejorRacha}</strong>
              <span>Mejor racha (días)</span>
            </div>
            <div className="est-tarjeta">
              <strong>{datos.resumen.registrosSemana}</strong>
              <span>Registros de la semana</span>
            </div>
            <div className="est-tarjeta">
              <strong>{datos.resumen.cumplimientoSemana}%</strong>
              <span>Cumplimiento promedio</span>
            </div>
            <div className="est-tarjeta">
              <strong>{datos.resumen.medicamentosEnCurso}</strong>
              <span>Tratamientos en curso</span>
            </div>
          </section>

          {datos.resumen.habitosActivos === 0 ? (
            <p className="est-vacio">
              Activa algún hábito en la sección Hábitos y aquí verás tus gráficos. 📊
            </p>
          ) : (
            <section className="est-graficos">
              <div className="est-panel">
                <h3>Registros por día</h3>
                <ResponsiveContainer width="100%" height={260}>
                  <BarChart data={datos.dias}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                    <XAxis dataKey="etiqueta" stroke="#9db8b1" />
                    <YAxis allowDecimals={false} stroke="#9db8b1" />
                    <Tooltip contentStyle={estiloTooltip} cursor={{ fill: "rgba(255,255,255,0.05)" }} />
                    <Bar dataKey="registros" name="Registros" fill="#16a97b" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="est-panel">
                <h3>Cumplimiento diario (%)</h3>
                <ResponsiveContainer width="100%" height={260}>
                  <LineChart data={datos.dias}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                    <XAxis dataKey="etiqueta" stroke="#9db8b1" />
                    <YAxis domain={[0, 100]} unit="%" stroke="#9db8b1" />
                    <Tooltip contentStyle={estiloTooltip} />
                    <Line
                      type="monotone"
                      dataKey="porcentaje"
                      name="Cumplimiento"
                      unit="%"
                      stroke="#ff6f9c"
                      strokeWidth={3}
                      dot={{ r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}

export default Estadisticas;
