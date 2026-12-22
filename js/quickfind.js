import { els } from "./dom.js";
import { KEYS } from "./config.js";
import { catalog } from "./catalog.js";
import { playFromCatalog } from "./player.js";

function renderCatalog() {
  for (const item of catalog) {
    const img = document.createElement("img");
    img.src = item.poster;
    img.loading = "lazy";
    img.alt = img.title = `${item.label} poster`;
    img.addEventListener("click", () => playFromCatalog(item));
    els.shows.append(img);
  }
}

function toggleSection(section, button, label, key) {
  const hidden = section.classList.toggle("hidden");
  button.textContent = `${label}${hidden ? "→" : "↓"}`;
  localStorage.setItem(key, String(!hidden));
}

export function toggleQuickFind() {
  const hidden = els.quickFind.classList.toggle("hidden");
  localStorage.setItem(KEYS.quickFind, String(!hidden));
}

export function initQuickFind() {
  renderCatalog();
  els.showsBtn.onclick = () =>
    toggleSection(els.shows, els.showsBtn, "Suggestions: ", KEYS.shows);
}
