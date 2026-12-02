// Un coche pertenece a una línea si su "recorrido_publico" (lo que informa la API)
// contiene alguna de estas palabras. Ejemplo real de Posse:
// "Fonda - Barrio La Cancha - W. Posse - Terminal de Ómnibus"
//
// OJO: las palabras de Alderetes son una suposición. "luisiana" la agregué porque
// el recorrido "Colonia 4 de Luisiana - Barrio La Cancha - Terminal" parece de esa línea.
// Si ves coches mal clasificados, ajustá las palabras acá.
//
// "todos" no filtra por línea (palabras: null): muestra todos los coches que andan.
export const LINEAS_VIVO = [
  { id: "alderetes", nombre: "Alderetes", etiqueta: "Alderetes en vivo", palabras: ["alderetes", "luisiana"] },
  { id: "posse", nombre: "Posse", etiqueta: "Posse en vivo", palabras: ["posse"] },
  { id: "todos", nombre: "Todos los colectivos", etiqueta: "Todos en vivo", palabras: null },
];
