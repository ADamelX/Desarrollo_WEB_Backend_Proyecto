// src/useEstadisticas.js
import { useState, useEffect } from "react";
import api, { mensajeError } from "./api";

// Fecha local AAAA-MM-DD
const hoyISO = () => new Date().toLocaleDateString("en-CA");

// Estilo del cuadrito que aparece al pasar el mouse sobre un gráfico
export const estiloTooltip = {
  background: "#13263a",
  border: "1px solid #3aa8ff",
  borderRadius: 8,
  color: "#e8fff6",
};

// Pide al backend las estadísticas de los últimos 7 días.
// "actualizar" es cualquier valor que, al cambiar, vuelve a pedir los datos (por ejemplo, la lista de hábitos)
export function useEstadisticas(actualizar) {
  const [datos, setDatos] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const cargar = async () => {
      try {
        const { data } = await api.get("/reportes/estadisticas", { params: { fecha: hoyISO() } });
        setDatos(data);
        setError("");
      } catch (e) {
        setError(mensajeError(e));
      }
    };
    cargar();
  }, [actualizar]);

  return { datos, error };
}

// Descarga el reporte PDF: se pide como "blob" (archivo) y se simula un clic en un enlace
export async function descargarReportePdf() {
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
}