import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate", // cuando hay versión nueva, se actualiza sola
      includeAssets: ["img/*"],
      manifest: {
        name: "Horarios de Colectivos · Florida",
        short_name: "Horarios",
        description: "Horarios de colectivos y ubicación en vivo.",
        lang: "es",
        start_url: "/",
        scope: "/",
        display: "standalone",
        background_color: "#eef1f4",
        theme_color: "#0d3b4f",
        icons: [
          { src: "/img/icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "/img/icon-512.png", sizes: "512x512", type: "image/png" },
        ],
      },
      workbox: {
        // Todo lo de la app (incluidos los horarios, que van dentro del JS) queda guardado en el celular
        globPatterns: ["**/*.{js,css,html,png,jpg,jpeg,svg,json,woff2}"],
        navigateFallback: "/index.html",
        navigateFallbackDenylist: [/^\/api\//], // la API en vivo nunca se guarda
        cleanupOutdatedCaches: true,
        clientsClaim: true,
        skipWaiting: true,
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/fonts\.(googleapis|gstatic)\.com\/.*/i,
            handler: "StaleWhileRevalidate",
            options: { cacheName: "fuentes" },
          },
        ],
      },
    }),
  ],
  server: {
    proxy: {
      "/api": { target: "https://www.empresaflorida.com", changeOrigin: true },
    },
  },
});
