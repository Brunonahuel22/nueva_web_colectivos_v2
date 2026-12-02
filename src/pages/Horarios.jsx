import { useMemo, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import horarios from "../data/horarios.json";
import { LINEAS, RUTAS } from "../data/rutas";
import { DIAS, formatDuracion, minutosDelDia } from "../utils/tiempo";
import useAhora from "../hooks/useAhora";
import { useModoDia } from "../context/ModoDia.jsx";
import DetalleSalida from "../components/DetalleSalida.jsx";
import BotonWhatsApp from "../components/BotonWhatsApp.jsx";

export default function Horarios() {
  const { rutaId } = useParams();
  const ruta = RUTAS.find((r) => r.id === rutaId);
  const { modo, manual, elegir, automatico } = useModoDia();
  const ahora = useAhora();
  const [seleccion, setSeleccion] = useState(null);

  // Las salidas de esta ruta para el tipo de día elegido, ordenadas por hora
  const salidas = useMemo(() => {
    if (!ruta) return [];
    return (horarios[modo] ?? [])
      .filter((h) => h.referencia?.toLowerCase() === ruta.referencia)
      .map((h) => ({ ...h, min: Math.round(h.valor_salida * 60) }))
      .sort((a, b) => a.min - b.min);
  }, [ruta, modo]);

  if (!ruta) return <Navigate to="/" replace />;

  const ahoraMin = minutosDelDia(ahora);
  const idxProximo = salidas.findIndex((s) => s.min >= ahoraMin);

  // La selección vale solo para esta ruta y este tipo de día
  const clave = `${ruta.id}|${modo}`;
  const idxElegido = seleccion?.clave === clave ? seleccion.idx : null;
  const idxActivo = idxElegido ?? (idxProximo >= 0 ? idxProximo : salidas.length - 1);
  const activa = salidas[idxActivo];

  const otraRuta = RUTAS.find((r) => r.linea === ruta.linea && r.sentido !== ruta.sentido);

  const proximo = idxProximo >= 0 ? salidas[idxProximo] : null;
  const diffProximo = proximo ? proximo.min - ahoraMin : 0;
  const textoWhatsApp = [
    `🚌 ${ruta.titulo} · ${DIAS[modo].largo}`,
    proximo
      ? `Próximo: ${proximo.nombre} (${diffProximo === 0 ? "sale ahora" : `en ${formatDuracion(diffProximo)}`})`
      : "Ya no quedan más salidas por hoy",
    window.location.href,
  ].join("\n");

  return (
    <div>
      <nav className="lineas-tabs" aria-label="Línea">
        {LINEAS.map((l) => (
          <Link
            key={l.id}
            to={`/horarios/${l.id}-${ruta.sentido}`}
            aria-current={l.id === ruta.linea ? "page" : undefined}
          >
            {l.nombre.split(" / ")[0]}
          </Link>
        ))}
      </nav>

      <h1 className="titulo">{ruta.titulo}</h1>
      <p className="subtitulo">
        {DIAS[modo].largo} ·{" "}
        {otraRuta && <Link to={`/horarios/${otraRuta.id}`}>Ver {otraRuta.sentido}</Link>}
      </p>

      {manual && (
        <div className="aviso">
          <span>
            Mostrando horarios de <strong>{DIAS[modo].largo.toLowerCase()}</strong> (elegido a mano).
          </span>
          <button type="button" onClick={() => elegir(automatico)}>Volver a automático</button>
        </div>
      )}

      <BotonWhatsApp texto={textoWhatsApp} />

      {salidas.length === 0 ? (
        <p className="vacio">No hay horarios cargados para esta ruta en {DIAS[modo].largo.toLowerCase()}.</p>
      ) : (
        <>
          <DetalleSalida
            salida={activa}
            ahoraMin={ahoraMin}
            esProximo={idxActivo === idxProximo}
            onVerProximo={idxElegido !== null && idxProximo >= 0 ? () => setSeleccion(null) : undefined}
          />
          {idxProximo < 0 && <p className="vacio">No quedan más salidas por hoy.</p>}

          <h2 className="seccion">Todas las salidas</h2>
          <ul className="salidas">
            {salidas.map((s, i) => {
              const clases = ["chip"];
              if (s.min < ahoraMin) clases.push("chip--pasada");
              if (i === idxProximo) clases.push("chip--proxima");
              if (i === idxActivo) clases.push("chip--activa");
              return (
                <li key={`${s.nombre}-${i}`}>
                  <button
                    type="button"
                    className={clases.join(" ")}
                    aria-pressed={i === idxActivo}
                    onClick={() => setSeleccion({ clave, idx: i })}
                  >
                    {s.nombre}
                  </button>
                </li>
              );
            })}
          </ul>
        </>
      )}
    </div>
  );
}
