import { KEYS } from "./config.js";
import { els, setMode } from "./dom.js";
import { applyTheme } from "./themes.js";
import { applyFont, fontClasses } from "./fonts.js";
import { play } from "./player.js";
import { acknowledgeAdsWarning } from "./handleadswarning.js";
import { toggleQuickFind } from "./quickfind.js"

export function restoreState() {
  els.show.value = localStorage.getItem(KEYS.title) || "";

  const isMovie = localStorage.getItem(KEYS.isMovie) === "true";
  setMode(isMovie);

  els.season.value = localStorage.getItem(KEYS.season) || "1";
  els.episode.value = localStorage.getItem(KEYS.episode) || "1";

  if (localStorage.getItem(KEYS.shows) === "false") els.shows.classList.add("hidden"); else els.showsBtn.textContent = 'Suggestions: ↓';
  if (localStorage.getItem(KEYS.quickFind) === "false") els.quickFind.classList.add("hidden");

  const theme = localStorage.getItem(KEYS.theme);
  applyTheme(theme);
  els.themeLight.checked = theme === "light";
  els.themePink.checked = theme === "pink";

  const font = localStorage.getItem(KEYS.font) || "segoeUIfont";
  applyFont(font);
  els.fontSelect.value = fontClasses.indexOf(font);

  if (els.show.value) play(); 
  if (localStorage.getItem(KEYS.ack) === "true") {
    acknowledgeAdsWarning();
  }
}

export function clearStorage() {
    const ans = confirm(
    "Do you want to clear all site data?"
  );

  if (ans) {
    for (const item of Object.values(KEYS)) {
        localStorage.removeItem(item);
    }
    window.location.reload();
  }
   
}