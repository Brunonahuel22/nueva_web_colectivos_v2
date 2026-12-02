import { useEffect, useState } from "react";

// Maneja el botón "Instalar app". Android/Chrome avisa con "beforeinstallprompt";
// iPhone no lo tiene, ahí solo se puede explicar el paso manual.
export default function useInstalar() {
  const [evento, setEvento] = useState(null);

  useEffect(() => {
    const alPreguntar = (e) => {
      e.preventDefault();
      setEvento(e);
    };
    const alInstalar = () => setEvento(null);
    window.addEventListener("beforeinstallprompt", alPreguntar);
    window.addEventListener("appinstalled", alInstalar);
    return () => {
      window.removeEventListener("beforeinstallprompt", alPreguntar);
      window.removeEventListener("appinstalled", alInstalar);
    };
  }, []);

  const instalada = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  const esIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);

  return {
    instalada,
    puedeInstalar: evento !== null,
    guiaIOS: esIOS && !instalada,
    instalar: async () => {
      evento.prompt();
      await evento.userChoice;
      setEvento(null);
    },
  };
}
