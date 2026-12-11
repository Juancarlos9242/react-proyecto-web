import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./Components/Login";
import GestionAlumnos from "./Components/GestionAlumnos";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Ruta para el Login */}
        <Route path="/" element={<Login />} />
        
        {/* Ruta para la Gestión de Alumnos */}
        <Route path="/panel" element={<GestionAlumnos />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;