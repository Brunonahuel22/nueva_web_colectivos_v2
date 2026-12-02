import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { ModoDiaProvider } from "./context/ModoDia.jsx";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Inicio from "./pages/Inicio.jsx";
import Horarios from "./pages/Horarios.jsx";
import EnVivo from "./pages/EnVivo.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <ModoDiaProvider>
        <Navbar />
        <main className="contenedor">
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/horarios/:rutaId" element={<Horarios />} />
            <Route path="/en-vivo/:lineaId" element={<EnVivo />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </ModoDiaProvider>
    </BrowserRouter>
  );
}
