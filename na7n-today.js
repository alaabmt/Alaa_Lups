(() => {
  "use strict";
  const en = document.documentElement.lang === "en", t = (ar, english) => en ? english : ar;
  const suffix = en ? "-en.html" : ".html";
  const lessons = [["immune", "جهاز المناعة", "the immune system"], ["kidney", "الكلى", "the kidneys"], ["sun", "الشمس", "the sun"], ["joint", "المفاصل", "the joints"], ["energy", "الطاقة", "energy"], ["medicine", "الدواء", "medicine"]];
  const now = new Date(), day = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 864e5);
  const lesson = lessons[day % lessons.length];
  const steps = {
    listen: { name: t("استمع بدل أن تقرأ", "Listen instead of reading"), sub: t("درس قصير بالصوت والصورة", "A short lesson with pictures and sound"), to: "learn" + suffix + "#" + lesson[0], icon: "M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v6H5a1 1 0 0 1-1-1zM20 14h-3v6h2a1 1 0 0 0 1-1z" },
    log: { name: t("سجّل ما لاحظت", "Note what you noticed"), sub: t("المس المكان على صورة الجسم", "Touch the place on the body picture"), to: "my-body" + suffix, icon: "M4 20h4L19 9l-4-4L4 16zM13 7l4 4" },
    learn: { name: t("درس بالصور: ", "Picture lesson: ") + t(lesson[1], lesson[2]), sub: t("صورة تتغيّر وسؤال واحد", "One changing picture, one question"), to: "learn" + suffix + "#" + lesson[0], icon: "M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M15 9h.01" },
    visit: { name: t("حضّر موعدك", "Prepare your visit"), sub: t("اكتب أهم ثلاثة أسئلة", "Write your three main questions"), to: "my-visit" + suffix, icon: "M5 5h14v16H5zM8 3v4M16 3v4M9 14l2 2 4-4" }
  };
  const plan = {
    low: [t("قد تختلف قدرتك من يوم إلى آخر. شيء واحد يكفي، والباقي ينتظر.", "What you can do may change from day to day. One thing is enough. The rest can wait."), ["listen"]],
    mid: [t("خطوتان صغيرتان. ابدأ بالأسهل.", "Two small steps. Start with the easier one."), ["log", "learn"]],
    good: [t("ثلاث خطوات، ولا يلزم أن تنهيها كلها.", "Three steps. You do not have to finish them all."), ["log", "learn", "visit"]]
  };
  const scene = document.querySelector(".nx-scene"), list = document.querySelector(".nx-steps"), say = document.querySelector(".nx-say");
  const buttons = [...document.querySelectorAll("[data-pick]")];
  const show = (energy) => {
    scene.dataset.energy = energy;
    buttons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.pick === energy)));
    say.textContent = plan[energy][0];
    list.replaceChildren(...plan[energy][1].map((id) => {
      const s = steps[id], li = document.createElement("li"), a = document.createElement("a"), body = document.createElement("span"), strong = document.createElement("strong"), sub = document.createElement("span");
      a.className = "nx-step"; a.href = s.to;
      a.innerHTML = '<svg class="nx-i" viewBox="0 0 24 24" aria-hidden="true"><path d="' + s.icon + '"/></svg>';
      strong.textContent = s.name; sub.textContent = s.sub; body.append(strong, sub); a.append(body); li.append(a);
      return li;
    }));
  };
  buttons.forEach((b) => b.addEventListener("click", () => show(b.dataset.pick)));
  show("mid");
  const card = window.na7nNotes?.get(), line = document.querySelector("[data-card-line]");
  if (line && card && window.na7nNotes.filled(card)) line.hidden = false;
})();
