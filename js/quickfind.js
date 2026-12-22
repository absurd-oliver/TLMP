import { els } from "./dom.js";
import { catalog } from "./catalog.js";
import { playFromCatalog } from "./player.js";

export function initQuickFind() {
  for (const item of catalog) {
    const img = document.createElement("img");
    img.src = item.poster;
    img.loading = "lazy";
    img.alt = img.title = `${item.label} poster`;
    img.addEventListener("click", () => {
      playFromCatalog(item);
      els.iframe.scrollIntoView({ behavior: "smooth", block: "center" });
    });
    (item.type === "movie" ? els.movies : els.shows).append(img);
  }
}
