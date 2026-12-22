import { els, setMode } from "./dom.js";
import { getTvControlsElems, episodeChange } from "./tvcontrols.js";
import { initThemes } from "./themes.js";
import { initQuickFind } from "./quickfind.js";
import { initFonts } from "./fonts.js";
import { restoreState, clearStorage } from "./storage.js";
import { play } from "./player.js";
import "./feedback.js";
import { toggleQuickFind } from "./quickfind.js";
import {
  acknowledgeAdsWarning,
  permanentlyAcknowledgeAdsWarning
} from "./handleadswarning.js";

/* Enter key handling */
document.addEventListener("keydown", (e) => {
  if (
    e.key === "Enter" &&
    e.target.matches("#showInput, #seasonInput, #episodeInput")
  ) {
    play();
  }
});

/* Mode toggle */
els.mode.addEventListener("change", () => setMode(els.mode.checked));

/* Init */
window.addEventListener("DOMContentLoaded", () => {
  initThemes();
  initQuickFind();
  initFonts();
  restoreState();

  document.getElementById("findButton").addEventListener("click", play);
  document.getElementById("optionsButton").addEventListener("click", toggleQuickFind);

  /* Next / Previous Buttons */
  const elems = getTvControlsElems(); 
  
  if (elems.prev && elems.next) {
      elems.prev.addEventListener("click", episodeChange);
      elems.next.addEventListener("click", episodeChange);
  } else {
      console.error("Previous or Next buttons not found in HTML!");
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const acknowledgeBtn = document.querySelector("#adsWarning button");
  if (acknowledgeBtn) acknowledgeBtn.addEventListener("click", acknowledgeAdsWarning);

  const permaBtn = document.getElementById("permaAcknowledgeButton");
  if (permaBtn) permaBtn.addEventListener("click", permanentlyAcknowledgeAdsWarning);
  
  const clearStorageBtn = document.getElementById("clearLocalStorageButton");
  if (clearStorageBtn) clearStorageBtn.addEventListener("click", clearStorage);

  const redirectBtn = document.getElementById("redirectButton");
  if (redirectBtn) {
    redirectBtn.addEventListener("click", () => {
      window.location.href = "https://absurd-oliver.github.io/landing/";
    });
  }
});


