export const $ = (id) => document.getElementById(id);

export const els = {
  show: $("showInput"),
  season: $("seasonInput"),
  episode: $("episodeInput"),
  iframe: $("showDisplay"),
  mode: $("modeToggle"),
  tvControls: $("tvControls"),
  prevnextbuttons: $("prevNextButtons"),

  themeLight: $("themeToggle"),
  themePink: $("themeTogglePink"),

  quickFind: $("quickFindOptionsDiv"),
  shows: $("divchildshows"),
  movies: $("divchildmovies"),
  showsBtn: $("divchildshowtextparent"),

  fontSelect: $("fontSelect"),
};

export function setMode(isMovie) {
  els.mode.checked = isMovie;
  const display = isMovie ? "none" : ""; // "" falls back to the stylesheet
  els.tvControls.style.display = display;
  els.prevnextbuttons.style.display = display;
}
