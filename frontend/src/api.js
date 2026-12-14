import axios from "axios";
import { obtenerUsuario, cerrarSesion } from "./Usuario";

const api = axios.create({ baseURL: process.env.REACT_APP_API_URL || "http://localhost:3001" });

// Agrega el token a cada petición
api.interceptors.request.use((config) => {
  const usuario = obtenerUsuario();
  if (usuario?.token) config.headers.Authorization = `Bearer ${usuario.token}`;
  return config;
});

export function mensajeError(error) {
  const mensaje = error.response?.data?.message;
  if (!mensaje) return "No se pudo conectar con el servidor.";
  return Array.isArray(mensaje) ? mensaje.join(". ") : mensaje;
}

// Si el token venció o no es válido, se cierra la sesión y se vuelve al login
api.interceptors.response.use(
  (respuesta) => respuesta,
  (error) => {
    const esDeAuth = error.config?.url?.includes("/auth/");
    if (error.response?.status === 401 && obtenerUsuario()?.token && !esDeAuth) {
      cerrarSesion();
      window.location.href = "/inicio-sesion";
    }
    return Promise.reject(error);
  }
);

export default api;