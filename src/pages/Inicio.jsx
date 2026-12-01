import { Link } from "react-router-dom";
import { LINEAS } from "../data/rutas";

export default function Inicio() {
  return (
    <div className="inicio">
      <h1 className="titulo">¿Qué colectivo buscás?</h1>
      <p className="subtitulo">Elegí tu línea y el sentido del viaje.</p>
      <ul className="lineas">
        {LINEAS.map((l) => (
          <li key={l.id} className="linea">
            <h2>{l.nombre}</h2>
            <p>{l.detalle}</p>
            <div className="linea__botones">
              <Link to={`/horarios/${l.id}-ida`}>Ida</Link>
              <Link to={`/horarios/${l.id}-vuelta`}>Vuelta</Link>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
