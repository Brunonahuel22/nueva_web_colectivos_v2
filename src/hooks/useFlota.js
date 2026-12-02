import { useEffect, useState } from "react";

// Consulta /api/flota cada 15 s (lo que indica la página oficial).
// No consulta si la pestaña está oculta, y vuelve a consultar al volver a ella.
export default function useFlota(cadaMs = 15000) {
  const [estado, setEstado] = useState({ coches: null, error: null, actualizado: null });

  useEffect(() => {
    let cancelado = false;
    let controlador = null;

    async function cargar() {
      if (document.hidden) return;
      controlador?.abort();
      controlador = new AbortController();
      try {
        const r = await fetch("/api/flota", { signal: controlador.signal, cache: "no-store" });
        if (!r.ok) throw new Error(`Error ${r.status} al consultar la flota`);
        const coches = await r.json();
        if (!cancelado) setEstado({ coches, error: null, actualizado: new Date() });
      } catch (e) {
        if (e.name === "AbortError" || cancelado) return;
        const mensaje = !navigator.onLine
          ? "Sin conexión a internet. El mapa en vivo la necesita; los horarios funcionan sin ella."
          : e instanceof SyntaxError
            ? "La respuesta no es JSON (¿falta el proxy de /api?)"
            : e.message;
        setEstado((prev) => ({ ...prev, error: mensaje }));
      }
    }

    const alVolver = () => !document.hidden && cargar();
    cargar();
    const id = setInterval(cargar, cadaMs);
    document.addEventListener("visibilitychange", alVolver);

    return () => {
      cancelado = true;
      controlador?.abort();
      clearInterval(id);
      document.removeEventListener("visibilitychange", alVolver);
    };
  }, [cadaMs]);

  return estado;
}
