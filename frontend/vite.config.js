import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",

      // CRITICAL FOR OFFLINE MODE:
      // Instructs the Service Worker to pre-cache all core application files.
      workbox: {
        navigateFallback: '/index.html',
        globPatterns: ["**/*.{js,css,html,ico,png,svg,json}"],
      },

      manifest: {
        name: "UNN VPL CodeMirror",
        short_name: "VPL",
        description: "Low-bandwidth offline coding environment",
        theme_color: "#1e1e2e",
        background_color: "#000000",
        display: "standalone", // Makes it look like a native app when installed
        icons: [
          { src: "/icon.png", sizes: "192x192", type: "image/png" },
          { src: "/icon-512.png", sizes: "512x512", type: "image/png" }, // Recommended fallback size
        ],
      },
    }),
  ],
  server: {
    proxy: {
      "/api": {
        target: "http://localhost:5000",
        changeOrigin: true, // Ensures the host header matches the target
      },
    },
  },
});
