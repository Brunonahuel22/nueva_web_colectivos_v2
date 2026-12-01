import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { fechaISO, tipoDeDia } from "../utils/tiempo";

// Guarda qué horario usar cuando es feriado (o cuando la empresa avisa un cambio).
// Se guarda con la fecha de hoy, así que se borra solo al día siguiente.
const CLAVE = "modoDiaManual";
const Contexto = createContext(null);

function leerGuardado() {
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE));
    if (guardado && guardado.fecha === fechaISO(new Date())) return guardado.modo;
  } catch {
    /* sin acceso a localStorage: seguimos en automático */
  }
  return null;
}

export function ModoDiaProvider({ children }) {
  const [manual, setManual] = useState(leerGuardado);
  const automatico = tipoDeDia();

  useEffect(() => {
    try {
      if (manual) {
        localStorage.setItem(CLAVE, JSON.stringify({ modo: manual, fecha: fechaISO(new Date()) }));
      } else {
        localStorage.removeItem(CLAVE);
      }
    } catch {
      /* ignorar */
    }
  }, [manual]);

  const value = useMemo(
    () => ({
      modo: manual ?? automatico, // el horario que se está mostrando
      automatico, // el que corresponde por el día de la semana
      manual, // null si está en automático
      elegir: (modo) => setManual(modo === automatico ? null : modo),
    }),
    [manual, automatico]
  );

  return <Contexto.Provider value={value}>{children}</Contexto.Provider>;
}

export const useModoDia = () => useContext(Contexto);
