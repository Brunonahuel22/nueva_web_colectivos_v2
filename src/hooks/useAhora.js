import { useEffect, useState } from "react";

// Devuelve la hora actual y se actualiza sola, así "en 12 min" siempre está al día.
export default function useAhora(cadaMs = 20000) {
  const [ahora, setAhora] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setAhora(new Date()), cadaMs);
    return () => clearInterval(id); // limpieza al desmontar
  }, [cadaMs]);

  return ahora;
}
