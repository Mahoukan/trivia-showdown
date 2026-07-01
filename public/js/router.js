import { state } from "./state.js";

const app = document.querySelector("#app");

export function showScreen(html, screenName = "home") {
  state.currentScreen = screenName;
  app.innerHTML = html;
}