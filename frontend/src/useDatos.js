// src/useDatos.js
// Hook propio: descarga hábitos y medicamentos del backend para que lo usen todas las páginas
import { useState, useEffect, useCallback } from "react";
import api, { mensajeError } from "./api";

const hoyISO = () => new Date().toLocaleDateString("en-CA");

const diasEntre = (fechaA, fechaB) =>
  Math.round((new Date(fechaB) - new Date(fechaA)) / (1000 * 60 * 60 * 24));

// Si pasó más de un día sin cumplir el hábito, la racha ya se rompió
function normalizarRacha(habito) {
  if (!habito.ultimaFechaCompletado) return habito;
  return diasEntre(habito.ultimaFechaCompletado, hoyISO()) > 1
    ? { ...habito, racha: 0 }
    : habito;
}

export function useDatos() {
  const [habitos, setHabitos] = useState([]);
  const [medicamentos, setMedicamentos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  // Pide los datos al backend (se puede volver a llamar después de cada cambio)
  const recargar = useCallback(async () => {
    try {
      const [respHabitos, respMedicamentos] = await Promise.all([
        api.get("/habitos"),
        api.get("/medicamentos"),
      ]);
      setHabitos(respHabitos.data.map(normalizarRacha));
      setMedicamentos(respMedicamentos.data);
      setError("");
    } catch (e) {
      setError(mensajeError(e));
    } finally {
      setCargando(false);
    }
  }, []);

  // Al abrir la página, carga los datos
  useEffect(() => {
    recargar();
  }, [recargar]);

  return { habitos, medicamentos, cargando, error, recargar };
}