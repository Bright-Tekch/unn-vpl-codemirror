import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

// Import the Service Worker registration from the Vite PWA plugin
import { registerSW } from "virtual:pwa-register";

// Register the service worker to immediately start caching UI assets for offline use
const updateSW = registerSW({
  onNeedRefresh() {
    console.log("New content available, please refresh.");
  },
  onOfflineReady() {
    console.log("UNN VPL is now ready to work completely offline!");
  },
});

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
