/* Additive enhancements for the redesigned lyrics mode.
   Does NOT modify the original engine — it only keeps the new
   left-panel progress bar/time labels in sync on every tick.
   All elements it touches are guarded, so it is safe if absent. */
(function () {
  function fmt(s) {
    if (isNaN(s)) return "0:00";
    var m = Math.floor(s / 60);
    return m + ":" + String(Math.floor(s % 60)).padStart(2, "0");
  }
  function tick() {
    var audio = document.getElementById("audio");
    var view = document.getElementById("lyricsView");
    if (!audio || !view || !view.classList.contains("show")) return;
    var fill = document.getElementById("lyrProgressFill");
    var cur = document.getElementById("lyrCurTime");
    var dur = document.getElementById("lyrDurTime");
    if (audio.duration) {
      if (fill) fill.style.width = (audio.currentTime / audio.duration) * 100 + "%";
      if (cur) cur.textContent = fmt(audio.currentTime);
      if (dur) dur.textContent = fmt(audio.duration);
    }
  }
  function bind() {
    var audio = document.getElementById("audio");
    if (!audio) {
      setTimeout(bind, 200);
      return;
    }
    audio.addEventListener("timeupdate", tick);
    audio.addEventListener("loadedmetadata", tick);
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bind);
  } else {
    bind();
  }
})();
