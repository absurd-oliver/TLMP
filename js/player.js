import { els, setMode } from "./dom.js";
import { OMDB_URL, EMBED_URL, KEYS } from "./config.js";

export async function omdb(params) {
  const res = await fetch(`${OMDB_URL}&${new URLSearchParams(params)}`);
  return res.json();
}

/* Plays whatever is currently in the inputs. */
export async function play() {
  const title = els.show.value.trim();
  if (!title) return;

  const isMovie = els.mode.checked;
  const season = els.season.value || "1";
  const episode = els.episode.value || "1";

  localStorage.setItem(KEYS.title, title);
  localStorage.setItem(KEYS.isMovie, String(isMovie));

  try {
    const data = await omdb({ t: title, type: isMovie ? "movie" : "series" });
    if (!data?.imdbID) throw new Error("Title not found");

    const query = new URLSearchParams({ imdb: data.imdbID });
    if (!isMovie) {
      query.set("season", season);
      query.set("episode", episode);
      localStorage.setItem(KEYS.season, season);
      localStorage.setItem(KEYS.episode, episode);
    }
    query.set("t", Date.now());
    els.iframe.src = `${EMBED_URL}/${isMovie ? "movie" : "tv"}?${query}`;

    const tag = isMovie ? "" : `-S${season.padStart(2, "0")}E${episode.padStart(2, "0")}`;
    document.title = `${title}${tag} on TLMP`;
  } catch (err) {
    alert("Title not found");
    console.error(err);
  }
}

export function playFromCatalog({ title, type, imdbId }) {
  if (imdbId) {
    els.iframe.src = `${EMBED_URL}/${type === "movie" ? "movie" : "tv"}?imdb=${imdbId}`;
    return;
  }
  els.show.value = title;
  setMode(type === "movie");
  els.season.value = "1";
  els.episode.value = "1";
  play();
}
