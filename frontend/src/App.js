
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import RutaPrivada from "./RutaPrivada";
import Inicio from "./paginas/Inicio";
import Registro from "./paginas/Registro";
import InicioSesion from "./paginas/InicioSesion";
import Dashboard from "./paginas/Dashboard";
import Habitos from "./paginas/Habitos";
import Logros from "./paginas/Logros";
import PerfilUsuario from "./paginas/PerfilUsuario";
import Estadisticas from "./paginas/Estadisticas";
import OlvideContrasena from "./paginas/OlvideContrasena";
import RestablecerContrasena from "./paginas/RestablecerContrasena";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/inicio-sesion" element={<InicioSesion />} />

        <Route
          path="/dashboard"
          element={<RutaPrivada><Dashboard /></RutaPrivada>}
        />
        <Route
          path="/habitos"
          element={<RutaPrivada><Habitos /></RutaPrivada>}
        />
        <Route
          path="/logros"
          element={<RutaPrivada><Logros /></RutaPrivada>}
        />
        <Route
          path="/estadisticas"
          element={<RutaPrivada><Estadisticas /></RutaPrivada>}
        />
        <Route
          path="/perfil"
          element={<RutaPrivada><PerfilUsuario /></RutaPrivada>}
        />

        <Route path="/olvide" element={<OlvideContrasena />} />
        <Route path="/restablecer" element={<RestablecerContrasena />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
