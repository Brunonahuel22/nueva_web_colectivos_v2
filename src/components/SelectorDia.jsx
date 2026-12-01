import { useEffect, useRef, useState } from "react";
import { useModoDia } from "../context/ModoDia.jsx";
import { DIAS } from "../utils/tiempo";

export default function SelectorDia() {
  const { modo, automatico, manual, elegir } = useModoDia();
  const [abierto, setAbierto] = useState(false);
  const contenedor = useRef(null);

  useEffect(() => {
    if (!abierto) return;
    const alTocar = (e) => {
      if (!contenedor.current?.contains(e.target)) setAbierto(false);
    };
    const alTeclear = (e) => e.key === "Escape" && setAbierto(false);
    document.addEventListener("pointerdown", alTocar);
    document.addEventListener("keydown", alTeclear);
    return () => {
      document.removeEventListener("pointerdown", alTocar);
      document.removeEventListener("keydown", alTeclear);
    };
  }, [abierto]);

  const opciones = [
    { valor: null, titulo: "Automático", detalle: `Según el día de hoy (${DIAS[automatico].largo.toLowerCase()})` },
    { valor: "lunesAViernes", titulo: "Como lunes a viernes", detalle: "Si la empresa avisa horario de semana" },
    { valor: "sabados", titulo: "Como sábado", detalle: "Feriado con horario de sábado" },
    { valor: "domingos", titulo: "Como domingo / feriado", detalle: "Feriado con horario de domingo" },
  ];

  return (
    <div className="dia" ref={contenedor}>
      <button
        type="button"
        className={`dia__boton ${manual ? "dia__boton--manual" : ""}`}
        aria-haspopup="true"
        aria-expanded={abierto}
        onClick={() => setAbierto(!abierto)}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M3 10h18M8 3v4M16 3v4" />
        </svg>
        {DIAS[modo].corto}
      </button>

      {abierto && (
        <div className="dia__menu" role="menu">
          <p className="dia__ayuda">¿Qué horario funciona hoy?</p>
          {opciones.map((o) => {
            const activa = (manual ?? null) === o.valor;
            return (
              <button
                key={o.titulo}
                type="button"
                role="menuitemradio"
                aria-checked={activa}
                className={`dia__opcion ${activa ? "dia__opcion--activa" : ""}`}
                onClick={() => {
                  elegir(o.valor ?? automatico);
                  setAbierto(false);
                }}
              >
                <strong>{o.titulo}</strong>
                <span>{o.detalle}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
