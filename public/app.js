import { state } from "./js/state.js";
import { showScreen } from "./js/router.js";
import { renderHome } from "./js/render.js";

function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) return;

  navigator.serviceWorker
    .register("/service-worker.js")
    .catch((error) => {
      console.warn("Service worker registration failed:", error);
    });
}

function startApp() {
  state.appStarted = true;
  showScreen(renderHome());
  registerServiceWorker();
}

startApp();