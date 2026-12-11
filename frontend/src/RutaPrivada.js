import { Navigate } from "react-router-dom";
import { obtenerUsuario } from "./Usuario";

function RutaPrivada({ children }) {
  return obtenerUsuario()?.token ? children : <Navigate to="/inicio-sesion" replace />;
}

export default RutaPrivada;