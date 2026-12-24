/* Pages with a picture to touch (lab tests, kidneys, sun and skin, symptoms, about lupus, questions, treatment): choose a picture, touch a word on it, read one card, and take its question to the visit card.
   The words, their places and the cards are in the page. It never asks for a result, and never says what a result means for the reader.
   Without this script all the cards are open, one under the other. Nothing is sent. */
(() => {
  "use strict";
  const en = document.documentElement.lang === "en", t = (ar, english) => en ? english : ar;
  const visit = "my-visit" + (en ? "-en" : "") + ".html";
  const main = document.querySelector("main"), samples = main.querySelector(".nx-lab-samples"), pic = main.querySelector(".nx-lab-pic"), panel = main.querySelector(".nx-panel"), store = window.na7nNotes;
  // every word on a picture: its corner, the place it points to, the parts that light up, and its cards
  const SPOTS = {};
  pic.querySelectorAll(".nx-spot").forEach((b) => { const d = b.dataset; (SPOTS[d.on] ||= []).push({ b, side: d.side, y: +d.y, at: d.at.split(" ").map(Number), parts: d.lights.split(" "), tests: d.cards.split(" ") }); });
  const cards = new Map([...panel.querySelectorAll(".nx-lab")].map((c) => [c.id.slice(4), c]));
  const el = (tag, className, text) => { const e = document.createElement(tag); if (className) e.className = className; if (text) e.textContent = text; return e; };
  const press = (className, text, onClick) => { const b = el("button", className, text); b.type = "button"; b.addEventListener("click", onClick); return b; };
  const draw = (tag, attrs) => { const e = document.createElementNS("http://www.w3.org/2000/svg", tag); Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v)); return e; };
  const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
  const paper = (id) => { const { paper: code, name } = cards.get(id).dataset, b = press("", code || name, () => open(id)); if (code) { b.lang = "en"; b.dir = "ltr"; } b.dataset.test = id; return b; };
  let sample = samples.children[0].dataset.sample, spot = null, test = "";

  /* the picture: words around the drawing, and a line from each word to its place */
  const buttons = new Map();
  Object.entries(SPOTS).forEach(([k, list]) => list.forEach((s) => {
    s.b.addEventListener("click", () => open(s.tests[0], s));
    s.b.style.top = (s.y / 350 * 100) + "%"; s.b.style[s.side === "l" ? "left" : "right"] = "2.5%";
    buttons.set(s, [k, s.b]);
  }));
  [...samples.children].forEach((b) => b.addEventListener("click", () => { sample = b.dataset.sample; spot = null; test = ""; show(); }));
  samples.hidden = false;

  /* one open card, with the other cards of the same word above it and the next step inside it */
  const hint = el("p", "nx-lab-hint", t("المس كلمة على الصورة.", "Touch a word on the picture.")), box = el("div", "nx-lab-open"), row = panel.querySelector(".nx-lab-row"), names = panel.querySelector(".nx-lab-names"), all = names.querySelector(".nx-chips");
  all.append(...[...cards.keys()].map(paper)); names.hidden = false;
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
      svg.classList.toggle("is-picked", !!spot); svg.querySelectorAll("[data-part]").forEach((g) => g.classList.toggle("is-on", !!spot?.parts.includes(g.dataset.part)));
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

  // a link to a card: its own name, or the name that this place had on the older page
  const go = () => { const at = document.getElementById(location.hash.slice(1)), id = at?.closest(".nx-lab")?.id.slice(4); if (id) open(id); return !!id; };
  if (!go()) show();
  addEventListener("hashchange", go);
})();
