import { useMemo, useState } from "react";
import { Navigate, useParams } from "react-router-dom";
import { LINEAS_VIVO } from "../data/lineasVivo";
import useFlota from "../hooks/useFlota";
import useAhora from "../hooks/useAhora";
import MapaVivo from "../components/MapaVivo.jsx";
import BotonWhatsApp from "../components/BotonWhatsApp.jsx";
import { normalizar } from "../utils/formato";
import { SENTIDOS, sentidoDe } from "../utils/sentido";

function textoEdad(s) {
  if (s < 90) return `hace ${s} s`;
  return `hace ${Math.round(s / 60)} min`;
}

export default function EnVivo() {
  const { lineaId } = useParams();
  const linea = LINEAS_VIVO.find((l) => l.id === lineaId);
  const { coches, error, actualizado } = useFlota(15000);
  const ahora = useAhora(5000);
  const [elegido, setElegido] = useState(null);

  const todos = linea ? linea.palabras === null : false;

  const { visibles, sinRecorrido } = useMemo(() => {
    if (!coches || !linea) return { visibles: [], sinRecorrido: 0 };

    // Coches que andan: en servicio. En "Todos" sumamos también los que se están
    // moviendo con posición reciente aunque la API los marque fuera de servicio.
    const activos = coches.filter(
      (c) =>
        c.latitud &&
        c.longitud &&
        (c.en_servicio === 1 || (todos && c.en_marcha === 1 && c.antiguedad_posicion_s <= 180))
    );

    const lista = todos
      ? activos
      : activos.filter(
          (c) => c.recorrido_publico && linea.palabras.some((p) => normalizar(c.recorrido_publico).includes(p))
        );

    return {
      visibles: [...lista].sort((a, b) => b.en_marcha - a.en_marcha || a.numero_interno - b.numero_interno),
      sinRecorrido: activos.filter((c) => !c.recorrido_publico).length,
    };
  }, [coches, linea, todos]);

  if (!linea) return <Navigate to="/" replace />;

  const seleccionado = visibles.some((c) => c.coche_id === elegido) ? elegido : null;
  const segundos = actualizado ? Math.max(0, Math.round((ahora - actualizado) / 1000)) : null;
  const leyenda = todos ? ["haciaSM", "desdeSM", "desconocido"] : ["haciaSM", "desdeSM"];

  return (
    <div>
      <h1 className="titulo">{linea.nombre} en vivo</h1>
      <p className="subtitulo">
        {segundos === null ? "Cargando…" : `Actualizado hace ${segundos} s`} · se actualiza cada 15 s
        {coches && ` · ${visibles.length} ${visibles.length === 1 ? "coche" : "coches"}`}
      </p>
      {error && <p className="aviso aviso--error">No se pudo actualizar: {error}</p>}

      <BotonWhatsApp
        texto={`🚌 ${linea.nombre} en vivo: mirá dónde están los colectivos ahora\n${window.location.href}`}
      />

      <div className="leyenda">
        {leyenda.map((s) => (
          <span key={s}>
            <i style={{ background: SENTIDOS[s].color }} />{" "}
            {s === "desconocido" && todos ? "Sin recorrido asignado" : SENTIDOS[s].texto}
          </span>
        ))}
      </div>

      <MapaVivo key={linea.id} coches={visibles} seleccionado={seleccionado} onSeleccionar={setElegido} />

      {coches && visibles.length === 0 && (
        <p className="vacio">
          {todos
            ? "Ahora no hay coches en servicio."
            : `Ahora no hay coches de ${linea.nombre} con recorrido asignado.`}
        </p>
      )}
      {coches && (
        <p className="nota">
          La línea de color muestra por dónde fue pasando cada coche desde que abriste la página.{" "}
          {todos
            ? "Incluye los coches en servicio y los que se están moviendo aunque figuren fuera de servicio. Los grises no tienen recorrido asignado, por eso no se sabe su línea ni su sentido."
            : `Solo se muestran coches en servicio con recorrido informado.${
                sinRecorrido > 0
                  ? ` Hay ${sinRecorrido} en servicio sin recorrido asignado que no se pueden ubicar en una línea (se ven en “Todos en vivo”).`
                  : ""
              }`}
        </p>
      )}

      <ul className="coches">
        {visibles.map((c) => {
          const sentido = SENTIDOS[sentidoDe(c)];
          return (
            <li key={c.coche_id}>
              <button
                type="button"
                className={`coche ${c.coche_id === seleccionado ? "coche--sel" : ""}`}
                style={{ borderLeft: `6px solid ${sentido.color}` }}
                onClick={() => setElegido(c.coche_id)}
              >
                <strong>
                  Interno {c.numero_interno} · {c.detenido ? "Detenido" : `${c.velocidad_kmh} km/h`}
                </strong>
                <span>{c.recorrido_publico ?? "Sin recorrido asignado"}</span>
                {c.recorrido_publico && <span>{sentido.texto}</span>}
                <small>
                  Último punto: {c.ultima_localidad ?? "—"}
                  {c.viaje_sale_en && ` · Salió ${c.viaje_sale_en.slice(11, 16)}`}
                  {` · posición ${textoEdad(c.antiguedad_posicion_s)}`}
                </small>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
