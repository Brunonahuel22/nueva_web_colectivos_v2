// Reemplaza a las 6 páginas HTML: cada ruta es solo un dato.
// "referencia" debe coincidir con el campo "referencia" de horarios.json (en minúsculas).
export const LINEAS = [
  { id: "alderetes", nombre: "Alderetes / Alternativa", detalle: "Florida, Alderetes y Alternativa" },
  { id: "posse", nombre: "Posse", detalle: "Florida y Posse" },
  { id: "ralos", nombre: "Ralos", detalle: "Los Ralos" },
];

export const RUTAS = [
  { id: "alderetes-ida", linea: "alderetes", sentido: "ida", titulo: "Florida → Alderetes / Alternativa", referencia: "idas florida/alderetes-alternativa" },
  { id: "alderetes-vuelta", linea: "alderetes", sentido: "vuelta", titulo: "San Miguel → Alderetes / Alternativa", referencia: "vueltas florida/alderetes-alternativa" },
  { id: "posse-ida", linea: "posse", sentido: "ida", titulo: "Posse → San Miguel", referencia: "idas florida/posse" },
  { id: "posse-vuelta", linea: "posse", sentido: "vuelta", titulo: "San Miguel → Posse", referencia: "vueltas florida/posse" },
  { id: "ralos-ida", linea: "ralos", sentido: "ida", titulo: "Ralos → San Miguel", referencia: "idas ralos" },
  { id: "ralos-vuelta", linea: "ralos", sentido: "vuelta", titulo: "San Miguel → Ralos", referencia: "vueltas ralos" },
];
