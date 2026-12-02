// Abre WhatsApp con el mensaje armado (en el celular abre la app).
export default function BotonWhatsApp({ texto }) {
  const url = `https://wa.me/?text=${encodeURIComponent(texto)}`;
  return (
    <a className="whatsapp" href={url} target="_blank" rel="noopener noreferrer">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Z" />
      </svg>
      Compartir por WhatsApp
    </a>
  );
}
