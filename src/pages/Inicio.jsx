import { Link } from "react-router-dom";
import { LINEAS } from "../data/rutas";
import { LINEAS_VIVO } from "../data/lineasVivo";
import BannerInstalar from "../components/BannerInstalar.jsx";

export default function Inicio() {
  return (
    <div className="inicio">
      <h1 className="titulo">¿Qué colectivo buscás?</h1>
      <p className="subtitulo">Elegí tu línea y el sentido del viaje.</p>
      <BannerInstalar />
      <ul className="lineas">
        {LINEAS.map((l) => (
          <li key={l.id} className="linea">
            <h2>{l.nombre}</h2>
            <p>{l.detalle}</p>
            <div className="linea__botones">
              <Link to={`/horarios/${l.id}-ida`}>Ida</Link>
              <Link to={`/horarios/${l.id}-vuelta`}>Vuelta</Link>
            </div>
            {LINEAS_VIVO.some((v) => v.id === l.id) && (
              <Link className="linea__vivo" to={`/en-vivo/${l.id}`}>Ver en vivo</Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
