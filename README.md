# Horarios Florida (React + Vite)

    npm install
    npm run dev      # desarrollo en http://localhost:5173
    npm run build    # genera /dist para subir a Netlify

## Dónde está cada cosa
- `src/data/horarios.json`  los horarios (el mismo JSON de antes)
- `src/data/rutas.js`       las rutas: agregar una línea nueva = agregar un objeto
- `src/pages/Horarios.jsx`  la pantalla de horarios (reemplaza las 6 páginas HTML)
- `src/context/ModoDia.jsx` el modo manual de feriados (se borra solo al día siguiente)
- `public/_redirects`       para que Netlify abra cualquier URL de la app

## En vivo
- `src/pages/EnVivo.jsx` + `src/components/MapaVivo.jsx`: mapa con Leaflet, se actualiza cada 15 s.
- `src/data/lineasVivo.js`: palabras que se buscan en `recorrido_publico` para asignar la línea.
- `/api/flota` pasa por un proxy (Vite en desarrollo, `public/_redirects` en Netlify) para evitar CORS.
- Después de actualizar, correr `npm install` otra vez (se agregó `leaflet`).
