import { normalizar } from "./formato";

export const SENTIDOS = {
  haciaSM: { color: "#1d6fd8", texto: "Hacia San Miguel" },
  desdeSM: { color: "#e8590c", texto: "Desde San Miguel" },
  desconocido: { color: "#8a949f", texto: "Sentido sin determinar" },
};

// "Fonda - ... - Terminal de Ómnibus"  -> termina en la terminal -> va hacia San Miguel
// "Terminal de Ómnibus - Los Ralos - ..." -> empieza en la terminal -> sale de San Miguel
export function sentidoDe(coche) {
  const partes = coche.recorrido_publico?.split(" - ").map(normalizar) ?? [];
  if (partes.length === 0) return "desconocido";
  if (partes[partes.length - 1].includes("terminal")) return "haciaSM";
  if (partes[0].includes("terminal")) return "desdeSM";
  return "desconocido";
}
