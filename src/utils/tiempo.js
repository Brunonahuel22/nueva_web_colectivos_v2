// Las claves coinciden con las del JSON: lunesAViernes, sabados, domingos
export const DIAS = {
  lunesAViernes: { corto: "Lun a Vie", largo: "Lunes a viernes" },
  sabados: { corto: "Sábado", largo: "Sábado" },
  domingos: { corto: "Dom / feriado", largo: "Domingo y feriados" },
};

export function tipoDeDia(fecha = new Date()) {
  const d = fecha.getDay();
  if (d === 6) return "sabados";
  if (d === 0) return "domingos";
  return "lunesAViernes";
}

export function fechaISO(f) {
  const mes = String(f.getMonth() + 1).padStart(2, "0");
  const dia = String(f.getDate()).padStart(2, "0");
  return `${f.getFullYear()}-${mes}-${dia}`;
}

export const minutosDelDia = (f) => f.getHours() * 60 + f.getMinutes();

export function formatDuracion(min) {
  if (min < 60) return `${min} min`;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m === 0 ? `${h} h` : `${h} h ${m} min`;
}
