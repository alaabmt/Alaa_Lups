/* Small helpers of the UAE page (UV number) and the family page (words to share). Nothing is stored or sent. */
(() => {
  "use strict";
  const en = document.documentElement.lang === "en", t = (ar, english) => en ? english : ar;
  const range = document.querySelector("#nx-uv");
  if (range) {
    const out = document.querySelector(".nx-uv output"), level = document.querySelector(".nx-uv-level"), text = document.querySelector("[data-uv-text]");
    const steps = [
      [2, t("منخفض", "Low"), "#cfe8dc", t("يمكن لمعظم الناس البقاء في الخارج بأمان. إذا كانت بشرتك حساسة جدًا للضوء، فاتبع ما اتفقت عليه مع طبيبك.", "Most people can safely enjoy being outside. If your skin is very sensitive to light, follow what you agreed with your doctor.")],
      [7, t("يحتاج إلى حماية", "Protection needed"), "#ffdcc4", t("ابحث عن الظل في منتصف النهار. البس ما يغطي الجلد، وقبعة، وضع الواقي الشمسي.", "Seek shade during midday hours. Wear covering clothes and a hat, and use sunscreen.")],
      [12, t("حماية كاملة", "Full protection"), "#ffa46e", t("تجنّب الخروج في منتصف النهار. الظل والملابس والقبعة والواقي الشمسي ضرورية معًا.", "Avoid being outside during midday hours. Shade, covering clothes, a hat and sunscreen are all a must.")]
    ];
    const draw = () => { const v = Number(range.value), s = steps.find((x) => v <= x[0]); out.textContent = v >= 11 ? "11+" : String(v); level.textContent = s[1]; text.textContent = s[3]; level.style.background = s[2]; range.setAttribute("aria-valuetext", (v >= 11 ? "11+" : v) + ", " + s[1]); };
    range.addEventListener("input", draw); draw();
  }
  document.querySelectorAll("[data-ask-doctor]").forEach((b) => b.addEventListener("click", () => {
    const ok = [...document.querySelectorAll(b.dataset.askDoctor + " li")].map((li) => window.na7nNotes?.addQuestion(li.textContent.trim())).every(Boolean);
    const note = b.parentElement.querySelector("[role=status]"); note.hidden = false;
    if (ok) { const a = document.createElement("a"); a.href = en ? "my-visit-en.html" : "my-visit.html"; a.textContent = t("افتح بطاقة موعدي", "Open my visit card"); note.replaceChildren(t("أضيفت الأسئلة إلى بطاقة موعدك. ", "The questions are on your visit card. "), a); }
    else note.textContent = t("لم تُضف الأسئلة. يمنع هذا المتصفح الحفظ.", "The questions were not added. This browser blocks saving.");
  }));
  const card = document.querySelector("[data-words]");
  if (card) {
    const picks = [...document.querySelectorAll("[data-who]")], text = card.querySelector("p"), status = card.querySelector("[role=status]"), listen = card.querySelector("[data-hear]");
    let speaking = false;
    const quiet = () => { window.na7nSpeaker?.stop(); speaking = false; listen.textContent = t("استمع", "Listen"); };
    const pick = (who) => { quiet(); text.textContent = document.getElementById("words-" + who).content.textContent.trim(); status.textContent = ""; picks.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.who === who))); };
    picks.forEach((b) => b.addEventListener("click", () => pick(b.dataset.who)));
    listen.addEventListener("click", () => { if (speaking || !window.na7nSpeaker) { quiet(); return; } speaking = true; listen.textContent = t("إيقاف", "Stop"); window.na7nSpeaker.say(window.na7nSpeaker.pieces(text.textContent), { onEnd: quiet, onFail: (m) => { quiet(); status.textContent = m; } }); });
    card.querySelector("[data-copy-words]").addEventListener("click", async () => { try { await navigator.clipboard.writeText(text.textContent); status.textContent = t("نُسخت الكلمات. عدّلها كما تريد قبل إرسالها.", "Copied. Change the words as you like before you send them."); } catch (_) { status.textContent = t("لم يسمح المتصفح بالنسخ. حدّد النص وانسخه.", "The browser did not allow copying. Select the text and copy it."); } });
    const share = card.querySelector("[data-share-words]");
    if (navigator.share) { share.hidden = false; share.addEventListener("click", () => navigator.share({ text: text.textContent }).catch(() => {})); }
    pick("partner");
  }
})();
