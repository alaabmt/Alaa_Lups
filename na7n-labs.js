/* The lab tests page: touch the sample, touch a word on the picture, read one card, and take its question to the visit card.
   It says what a test is for. It never asks for a result, and never says what a result means for the reader.
   Without this script all the cards are open, one under the other. Nothing is sent. */
(() => {
  "use strict";
  const en = document.documentElement.lang === "en", t = (ar, english) => en ? english : ar;
  const visit = "my-visit" + (en ? "-en" : "") + ".html";
  // every word on the picture: its corner, the place it points to, the part that lights up, and its tests
  const SPOTS = {
    blood: [
      { side: "l", y: 12, at: [140, 90], part: "cells", name: t("خلايا الدم", "Blood cells"), tests: ["cbc"] },
      { side: "r", y: 12, at: [250, 76], part: "antibodies", name: t("أجسام مضادة", "Antibodies"), tests: ["ana", "dsdna", "sm", "apl", "ro"] },
      { side: "l", y: 226, at: [138, 184], part: "complement", name: t("المتممة", "Complement"), tests: ["c3"] },
      { side: "r", y: 226, at: [254, 184], part: "inflam", name: t("الالتهاب", "Inflammation"), tests: ["esr"] },
      { side: "l", y: 288, at: [182, 222], part: "organs", name: t("الكلى والكبد", "Kidneys and liver"), tests: ["egfr", "liver"] }
    ],
    urine: [
      { side: "l", y: 12, at: [150, 96], part: "urine", name: t("تحليل البول", "Urine test"), tests: ["urine"] },
      { side: "r", y: 12, at: [238, 92], part: "protein", name: t("كمية البروتين", "Amount of protein"), tests: ["upcr"] }
    ],
    kidney: [
      { side: "l", y: 12, at: [146, 108], part: "work", name: t("عمل الكلى", "How they work"), tests: ["egfr"] },
      { side: "l", y: 226, at: [194, 292], part: "water", name: t("البول", "Urine"), tests: ["urine", "upcr"] },
      { side: "r", y: 226, at: [264, 222], part: "sample", name: t("عينة صغيرة", "Small sample"), tests: ["biopsy"] }
    ]
  };
  const main = document.querySelector("main"), samples = main.querySelector(".nx-lab-samples"), pic = main.querySelector(".nx-lab-pic"), panel = main.querySelector(".nx-panel"), store = window.na7nNotes;
  const cards = new Map([...panel.querySelectorAll(".nx-lab")].map((c) => [c.id.slice(4), c]));
  const el = (tag, className, text) => { const e = document.createElement(tag); if (className) e.className = className; if (text) e.textContent = text; return e; };
  const press = (className, text, onClick) => { const b = el("button", className, text); b.type = "button"; b.addEventListener("click", onClick); return b; };
  const draw = (tag, attrs) => { const e = document.createElementNS("http://www.w3.org/2000/svg", tag); Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v)); return e; };
  const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
  const paper = (id) => { const b = press("", cards.get(id).dataset.paper, () => open(id)); b.lang = "en"; b.dir = "ltr"; b.dataset.test = id; return b; };
  let sample = "blood", spot = null, test = "";

  /* the picture: words around the drawing, and a line from each word to its place */
  const buttons = new Map();
  Object.entries(SPOTS).forEach(([k, list]) => list.forEach((s) => {
    const b = press("nx-spot", s.name, () => open(s.tests[0], s));
    b.lang = en ? "en" : "ar"; b.dir = en ? "ltr" : "rtl"; b.style.top = (s.y / 350 * 100) + "%"; b.style[s.side === "l" ? "left" : "right"] = "2.5%";
    buttons.set(s, [k, b]); pic.append(b);
  }));
  [...samples.children].forEach((b) => b.addEventListener("click", () => { sample = b.dataset.sample; spot = null; test = ""; show(); }));
  samples.hidden = false;

  /* one open card, with the other tests of the same word above it and the next step inside it */
  const hint = el("p", "nx-lab-hint", t("المس كلمة على الصورة.", "Touch a word on the picture.")), box = el("div", "nx-lab-open"), row = el("div", "nx-chips nx-lab-row");
  row.setAttribute("role", "group"); row.setAttribute("aria-label", t("فحوصات أخرى في هذه المجموعة", "Other tests in this group"));
  const names = el("div", "nx-lab-names"), nameTitle = el("h3", "", t("أو اختر الاسم المكتوب في ورقتك", "Or choose the name on your paper")), all = el("div", "nx-chips");
  nameTitle.id = "nx-lab-names"; all.setAttribute("role", "group"); all.setAttribute("aria-labelledby", nameTitle.id);
  all.append(...[...cards.keys()].map(paper)); names.append(nameTitle, all);
  box.append(row, ...cards.values()); panel.replaceChildren(hint, box); panel.after(names);

  const next = el("div", "nx-lab-next"), said = el("p", "nx-saved");
  const link = () => { const a = el("a", "nx-btn", t("افتح بطاقة موعدي", "Open my visit card")); a.href = visit; return a; };
  const add = press("nx-btn", t("أضف إلى موعدي", "Add to my visit"), () => { if (store.addQuestion(ask())) { paint(); toCard.focus({ preventScroll: true }); } else fail(said); }), toCard = link();
  const fail = (p) => { p.hidden = false; p.textContent = t("لم يُضف السؤال. يمنع هذا المتصفح الحفظ.", "The question was not added. This browser blocks saving."); };
  const ask = () => cards.get(test).querySelector("[data-question]").textContent.trim();
  const paint = () => { const has = store.get().questions.includes(ask()); add.hidden = has; toCard.hidden = said.hidden = !has; said.textContent = has ? t("السؤال في بطاقة موعدك.", "The question is on your visit card.") : ""; };
  next.append(said, add, toCard);

  const show = () => {
    [...samples.children].forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.sample === sample)));
    pic.querySelectorAll("[data-scene]").forEach((svg) => {
      svg.toggleAttribute("hidden", svg.dataset.scene !== sample); if (svg.dataset.scene !== sample) return;
      svg.classList.toggle("is-picked", !!spot); svg.querySelectorAll("[data-part]").forEach((g) => g.classList.toggle("is-on", g.dataset.part === spot?.part));
      svg.querySelector("[data-lines]").replaceChildren(...SPOTS[sample].flatMap((s) => {
        const d = `M${s.side === "l" ? 112 : 278} ${s.y + 22}L${s.at[0]} ${s.at[1]}`;
        return [draw("path", { d, stroke: "#fff", "stroke-width": 4.5, opacity: .75 }), draw("path", { d, stroke: "#2f1b46", "stroke-width": 1.8 }), draw("circle", { cx: s.at[0], cy: s.at[1], r: 5, fill: s === spot ? "#ff6a1f" : "#fff", stroke: "#2f1b46", "stroke-width": 1.8 })];
      }));
    });
    buttons.forEach(([k, b], s) => { b.hidden = k !== sample; b.setAttribute("aria-pressed", String(s === spot)); });
    const group = spot?.tests || [];
    row.hidden = group.length < 2; if ([...row.children].map((b) => b.dataset.test).join() !== group.join()) row.replaceChildren(...group.map(paper));
    [...row.children, ...all.children].forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.test === test)));
    cards.forEach((c, id) => { c.hidden = id !== test; });
    hint.hidden = !!test; box.hidden = !test;
    if (test && visit) { cards.get(test).querySelector(".nx-lab-ask").append(next); paint(); }
  };
  const open = (id, from) => {
    const here = (k) => SPOTS[k].find((s) => s.tests.includes(id));
    if (!from) { if (!here(sample)) sample = Object.keys(SPOTS).find(here); from = spot?.tests.includes(id) && SPOTS[sample].includes(spot) ? spot : here(sample); }
    spot = from; test = id; show();
    history.replaceState(history.state, "", "#lab-" + id);
    // on a phone the card is under the picture: bring all of it, with its button, into view. On a small phone the names above it may leave the screen
    const c = cards.get(id), edge = parseFloat(getComputedStyle(box).scrollMarginBottom) || 0;
    (box.offsetHeight + edge > innerHeight ? c : box).scrollIntoView({ block: "nearest", behavior: calm() });
  };

  /* the general questions: a touch adds one, a second touch takes it back */
  const asks = main.querySelector(".nx-lab-asks");
  if (visit) {
    const note = el("p", "nx-saved"), card = link(), foot = el("div", "nx-lab-next"); note.setAttribute("role", "status"); foot.append(note, card);
    const list = [...asks.children].map((li) => {
      const q = li.textContent.trim(), b = press("", q, () => {
        const d = store.get(); d.questions = d.questions.includes(q) ? d.questions.filter((x) => x !== q) : [...d.questions, q];
        if (store.set(d)) state(); else { foot.hidden = false; card.hidden = true; fail(note); }
      });
      li.replaceChildren(b); return [q, b];
    });
    const state = () => {
      const have = store.get().questions; let n = 0;
      list.forEach(([q, b]) => { const on = have.includes(q); n += on; b.setAttribute("aria-pressed", String(on)); });
      foot.hidden = !n; card.hidden = false; note.hidden = false; note.textContent = n ? t("أضيف ما اخترته إلى بطاقة موعدك.", "What you chose is on your visit card.") : "";
    };
    asks.classList.add("is-live"); asks.before(el("p", "nx-lab-tip", t("المس السؤال لتضيفه إلى بطاقة موعدك.", "Touch a question to add it to your visit card."))); asks.after(foot); state();
  }

  const first = location.hash.replace(/^#lab-/, "");
  if (location.hash.startsWith("#lab-") && cards.has(first)) open(first); else show();
})();
