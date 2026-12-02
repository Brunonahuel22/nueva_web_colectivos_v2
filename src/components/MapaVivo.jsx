import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { SENTIDOS, sentidoDe } from "../utils/sentido";

const CENTRO = [-26.85, -65.1];
const PUNTOS_ESTELA = 40; // cuántas posiciones recordamos por coche

function icono(c, seleccionado) {
  const viejo = c.antiguedad_posicion_s > 180;
  const color = SENTIDOS[sentidoDe(c)].color;
  const forma = c.detenido
    ? `<circle cx="12" cy="12" r="8" fill="${color}" stroke="#fff" stroke-width="2"/>`
    : `<path d="M12 2 L21 21 L12 17 L3 21 Z" fill="${color}" stroke="#fff" stroke-width="1.5"/>`;
  const giro = c.detenido ? 0 : c.rumbo_grados;
  return L.divIcon({
    className: "bus-icono",
    iconSize: [34, 34],
    iconAnchor: [17, 17],
    html: `<div class="bus ${seleccionado ? "bus--sel" : ""}" style="opacity:${viejo ? 0.45 : 1}">
      <div class="bus__flecha" style="transform:rotate(${giro}deg)"><svg viewBox="0 0 24 24">${forma}</svg></div>
      <span class="bus__num">${c.numero_interno}</span></div>`,
  });
}

export default function MapaVivo({ coches, seleccionado, onSeleccionar }) {
  const contenedor = useRef(null);
  const mapa = useRef(null);
  const marcadores = useRef(new Map());
  const estelas = useRef(new Map()); // coche_id -> { sentido, puntos, linea }
  const encuadrado = useRef(false);
  const alSeleccionar = useRef(onSeleccionar);
  alSeleccionar.current = onSeleccionar;

  // Crear el mapa una sola vez
  useEffect(() => {
    encuadrado.current = false;
    mapa.current = L.map(contenedor.current).setView(CENTRO, 11);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: "&copy; OpenStreetMap",
    }).addTo(mapa.current);
    return () => {
      mapa.current.remove();
      mapa.current = null;
      marcadores.current.clear();
      estelas.current.clear();
    };
  }, []);

  // Marcadores y estelas: agregar, mover y quitar cuando cambian los coches
  useEffect(() => {
    const m = mapa.current;
    const ms = marcadores.current;
    const es = estelas.current;
    const ids = new Set(coches.map((c) => c.coche_id));

    for (const [id, marcador] of ms) {
      if (!ids.has(id)) {
        marcador.remove();
        ms.delete(id);
        es.get(id)?.linea.remove();
        es.delete(id);
      }
    }

    for (const c of coches) {
      const pos = [c.latitud, c.longitud];
      const sel = c.coche_id === seleccionado;
      const sentido = sentidoDe(c);

      // Estela: la línea por donde fue pasando. Si cambia de sentido, empieza una nueva.
      let e = es.get(c.coche_id);
      if (!e || e.sentido !== sentido) {
        e?.linea.remove();
        const linea = L.polyline([], { color: SENTIDOS[sentido].color, weight: 6, opacity: 0.55 }).addTo(m);
        e = { sentido, puntos: [], linea };
        es.set(c.coche_id, e);
      }
      const ultimo = e.puntos[e.puntos.length - 1];
      if (!ultimo || ultimo[0] !== pos[0] || ultimo[1] !== pos[1]) {
        e.puntos.push(pos);
        if (e.puntos.length > PUNTOS_ESTELA) e.puntos.shift();
        e.linea.setLatLngs(e.puntos);
      }

      let mk = ms.get(c.coche_id);
      if (!mk) {
        mk = L.marker(pos, { icon: icono(c, sel) }).addTo(m);
        mk.on("click", () => alSeleccionar.current(c.coche_id));
        ms.set(c.coche_id, mk);
      } else {
        mk.setLatLng(pos);
        mk.setIcon(icono(c, sel));
      }
    }

    if (!encuadrado.current && coches.length) {
      m.fitBounds(L.latLngBounds(coches.map((c) => [c.latitud, c.longitud])).pad(0.25), { maxZoom: 14 });
      encuadrado.current = true;
    }
  }, [coches, seleccionado]);

  // Centrar el mapa en el coche elegido
  useEffect(() => {
    const mk = marcadores.current.get(seleccionado);
    if (mk) mapa.current.panTo(mk.getLatLng());
  }, [seleccionado]);

  return <div ref={contenedor} className="mapa" />;
}
