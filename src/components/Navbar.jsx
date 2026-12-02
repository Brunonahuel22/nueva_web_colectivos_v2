import { Link, NavLink } from "react-router-dom";
import SelectorDia from "./SelectorDia.jsx";
import { LINEAS_VIVO } from "../data/lineasVivo";

export default function Navbar() {
  return (
    <header className="barra">
      <div className="contenedor barra__fila">
        <Link to="/" className="barra__marca">
          <img src="/img/logoPestaña1.jpeg" alt="" width="40" height="40" />
          <span>Horarios Florida</span>
        </Link>
        <SelectorDia />
      </div>
      <nav className="contenedor barra__nav" aria-label="Secciones">
        <NavLink to="/" end>Horarios</NavLink>
        {LINEAS_VIVO.map((l) => (
          <NavLink key={l.id} to={`/en-vivo/${l.id}`}>
            {l.nombre} en vivo
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
