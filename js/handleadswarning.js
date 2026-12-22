import { KEYS } from "./config.js";
import { applyFont } from "./fonts.js";

export function acknowledgeAdsWarning() {
  const warning = document.getElementById("adsWarning");
  const overlay = document.getElementById("dimOverlay");
  if (!warning) return;

  warning.classList.add("hidden");
  if (overlay) overlay.classList.add("hidden");
  document.body.classList.remove("unclickable");
  document.body.classList.add("clickable");

  const font = localStorage.getItem(KEYS.font) || "segoeUIfont";
  applyFont(font);
}

export function permanentlyAcknowledgeAdsWarning() {
  if (localStorage.getItem(KEYS.ack) === "true") {
    acknowledgeAdsWarning();
    return;
  }

  const ans = confirm(
    "Do you want to permanently acknowledge this warning until you clear site data?"
  );

  if (ans) {
    localStorage.setItem(KEYS.ack, "true");
    acknowledgeAdsWarning();
  }
}


