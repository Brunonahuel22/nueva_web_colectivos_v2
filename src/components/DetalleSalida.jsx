import { formatDuracion } from "../utils/tiempo";
import { formatParada } from "../utils/formato";

export default function DetalleSalida({ salida, ahoraMin, esProximo, onVerProximo }) {
  const diff = salida.min - ahoraMin;
  const estado =
    diff < 0 ? `Salió hace ${formatDuracion(-diff)}` : diff === 0 ? "Sale ahora" : `Sale en ${formatDuracion(diff)}`;
  const paradas = salida.recorrido.map(formatParada);

  return (
    <section className={`salida ${esProximo ? "salida--proxima" : ""} ${diff < 0 ? "salida--pasada" : ""}`}>
      <p className="salida__etiqueta">{esProximo ? "Próximo colectivo" : "Salida elegida"}</p>
      <div className="salida__fila">
        <span className="salida__hora">{salida.nombre}</span>
        <span className="salida__estado">{estado}</span>
      </div>

      <ol className="paradas">
        {paradas.map((p, i) => (
          <li key={i} className={i === paradas.length - 1 ? "parada parada--final" : "parada"}>
            {p}
          </li>
        ))}
      </ol>

      {onVerProximo && (
        <button type="button" className="salida__volver" onClick={onVerProximo}>
          Ver el próximo
        </button>
      )}
    </section>
  );
}
