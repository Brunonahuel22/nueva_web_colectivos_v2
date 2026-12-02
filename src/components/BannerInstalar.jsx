import useInstalar from "../hooks/useInstalar";

export default function BannerInstalar() {
  const { instalada, puedeInstalar, guiaIOS, instalar } = useInstalar();
  if (instalada || (!puedeInstalar && !guiaIOS)) return null;

  return (
    <div className="instalar">
      <div>
        <strong>Instalá la app</strong>
        <span>
          {puedeInstalar
            ? "Los horarios quedan guardados y funcionan sin internet."
            : "En iPhone: tocá Compartir y después “Agregar a pantalla de inicio”."}
        </span>
      </div>
      {puedeInstalar && (
        <button type="button" onClick={instalar}>
          Instalar
        </button>
      )}
    </div>
  );
}
