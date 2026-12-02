const MINUSCULAS = new Set(["de", "del", "y"]);

// "s. m. de tucumán" -> "S. M. de Tucumán"
export function formatParada(texto) {
  return texto
    .split(" ")
    .map((palabra, i) =>
      i > 0 && MINUSCULAS.has(palabra)
        ? palabra
        : palabra.replace(/\p{L}/u, (letra) => letra.toUpperCase())
    )
    .join(" ");
}

// Para comparar textos sin importar mayúsculas ni tildes
export const normalizar = (texto) =>
  texto.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
