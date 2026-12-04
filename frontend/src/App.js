import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";

import Inicio from "./paginas/Inicio";
import Registro from "./paginas/Registro";
import InicioSesion from "./paginas/InicioSesion";
import Dashboard from "./paginas/Dashboard";
import Habitos from "./paginas/Habitos";
import Logros from "./paginas/Logros";
import PerfilUsuario from "./paginas/PerfilUsuario";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/inicio-sesion" element={<InicioSesion />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/habitos" element={<Habitos />} />
        <Route path="/logros" element={<Logros />} />
        <Route path="/perfil" element={<PerfilUsuario />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;