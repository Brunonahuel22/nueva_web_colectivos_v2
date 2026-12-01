import { Link } from "react-router-dom";
import SelectorDia from "./SelectorDia.jsx";

export default function Navbar() {
  return (
    <header className="barra">
      <div className="contenedor barra__fila">
        <Link to="/" className="barra__marca">
          <img src="https://dhmultimedios.com/_next/image?url=%2Fimages%2Fclientes%2Folacolectivos%2Folacolectivos_logo.jpg&w=256&q=75" alt="" width="40" height="40" />
          <span>Horarios Florida</span>
        </Link>
        <SelectorDia />
      </div>
    </header>
  );
}
