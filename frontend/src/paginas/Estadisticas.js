import { useState, useEffect } from "react";
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import api, { mensajeError } from "../api";
import "../estilos/estadisticas.css";

const hoyISO = () => new Date().toLocaleDateString("en-CA");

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
  const [viendo, setViendo] = useState(false);
  const [pdfUrl, setPdfUrl] = useState(null);

  useEffect(() => {
    const cargar = async () => {
      try {
        const { data } = await api.get("/reportes/estadisticas", {
          params: { fecha: hoyISO() },
        });
        setDatos(data);
      } catch (e) {
        setError(mensajeError(e));
      }
    };

    cargar();
  }, []);

  // Libera la URL temporal del PDF cuando se cierra el visor
  // o cuando el componente deja de utilizarla.
  useEffect(() => {
    return () => {
      if (pdfUrl) {
        window.URL.revokeObjectURL(pdfUrl);
      }
    };
  }, [pdfUrl]);

  // Obtiene el PDF desde el backend
  const obtenerPdf = async () => {
    const { data } = await api.get("/reportes/pdf", {
      params: { fecha: hoyISO() },
      responseType: "blob",
    });

    return new Blob([data], { type: "application/pdf" });
  };

  // Abre la previsualización
  const verPdf = async () => {
    setViendo(true);
    setError("");

    try {
      const archivo = await obtenerPdf();
      const url = window.URL.createObjectURL(archivo);
      setPdfUrl(url);
    } catch (e) {
      setError("No se pudo generar la vista previa del reporte.");
      setViendo(false);
    }
  };

  // Descarga el reporte
  const descargarPdf = async () => {
    setDescargando(true);
    setError("");

    try {
      const archivo = await obtenerPdf();
      const url = window.URL.createObjectURL(archivo);

      const enlace = document.createElement("a");
      enlace.href = url;
      enlace.download = "reporte-vitahabits.pdf";
      document.body.appendChild(enlace);
      enlace.click();
      enlace.remove();

      window.setTimeout(() => {
        window.URL.revokeObjectURL(url);
      }, 1000);
    } catch (e) {
      setError("No se pudo generar el reporte.");
    } finally {
      setDescargando(false);
    }
  };

  const cerrarVista = () => {
    setPdfUrl(null);
    setViendo(false);
  };

  return (
    <div className="est-pagina">
      <header className="est-cabecera">
        <div>
          <p className="est-etiqueta">Análisis</p>
          <h1>Estadísticas</h1>
          <p className="est-sub">Tu progreso de los últimos 7 días.</p>
        </div>

        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <button
            className="est-btn-pdf"
            onClick={verPdf}
            disabled={viendo}
          >
            {viendo ? "Generando..." : "👁 Ver PDF"}
          </button>

          <button
            className="est-btn-pdf"
            onClick={descargarPdf}
            disabled={descargando}
          >
            {descargando ? "Generando..." : "📄 Descargar PDF"}
          </button>
        </div>
      </header>

      {error && <p className="est-aviso">{error}</p>}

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
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="rgba(255,255,255,0.1)"
                    />
                    <XAxis dataKey="etiqueta" stroke="#9db8b1" />
                    <YAxis allowDecimals={false} stroke="#9db8b1" />
                    <Tooltip
                      contentStyle={estiloTooltip}
                      cursor={{ fill: "rgba(255,255,255,0.05)" }}
                    />
                    <Bar
                      dataKey="registros"
                      name="Registros"
                      fill="#16a97b"
                      radius={[6, 6, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="est-panel">
                <h3>Cumplimiento diario (%)</h3>

                <ResponsiveContainer width="100%" height={260}>
                  <LineChart data={datos.dias}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="rgba(255,255,255,0.1)"
                    />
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

      {/* Ventana de previsualización del PDF */}
      {pdfUrl && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Vista previa del reporte PDF"
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            background: "rgba(0, 0, 0, 0.85)",
            display: "flex",
            flexDirection: "column",
            padding: "15px",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              color: "white",
              marginBottom: "12px",
              gap: "10px",
            }}
          >
            <h2 style={{ margin: 0 }}>Vista previa del reporte</h2>

            <button
              onClick={cerrarVista}
              style={{
                padding: "10px 18px",
                border: "none",
                borderRadius: "8px",
                background: "#e05252",
                color: "white",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              ✕ Cerrar
            </button>
          </div>

          <iframe
            src={pdfUrl}
            title="Vista previa del reporte VitaHabits"
            style={{
              width: "100%",
              flex: 1,
              minHeight: 0,
              border: "none",
              borderRadius: "8px",
              background: "white",
            }}
          />
        </div>
      )}
    </div>
  );
}

export default Estadisticas;