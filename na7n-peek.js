/* The picture block at the top of a guide: two views of one drawing, and a listen button. Nothing is stored. */
(() => {
  "use strict";
  const en = document.documentElement.lang === "en", t = (ar, english) => en ? english : ar;
  document.querySelectorAll(".nx-peek:not(.is-card)").forEach((box) => {
    const $ = (s) => box.querySelector(s), art = $(".nx-lesson-art"), listen = $("[data-listen]"), note = $("[data-voice]"), sides = [...box.querySelectorAll("[data-side]")], words = [...box.querySelectorAll("[data-say]")];
    let speaking = false;
    const show = () => { listen.lastElementChild.textContent = speaking ? t("إيقاف", "Stop") : t("استمع", "Listen"); listen.setAttribute("aria-pressed", String(speaking)); };
    const quiet = () => { if (speaking) window.na7nSpeaker?.stop(); speaking = false; show(); };
    sides.forEach((b) => b.addEventListener("click", () => {
      quiet(); art.dataset.state = b.dataset.side;
      sides.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      words.forEach((w) => { w.hidden = w.dataset.say !== b.dataset.side; });
    }));
    listen.addEventListener("click", () => {
      if (speaking) { quiet(); return; }
      note.textContent = "";
      if (!window.na7nSpeaker) { note.textContent = t("هذا المتصفح لا يدعم القراءة الصوتية.", "This browser cannot read aloud."); return; }
      const text = $("h2").textContent + " " + words.find((w) => !w.hidden).textContent;
      window.na7nSpeaker.say(window.na7nSpeaker.pieces(text), { onEnd: quiet, onFail: (m) => { quiet(); note.textContent = m; } });
      speaking = true; show();
    });
  });
})();
