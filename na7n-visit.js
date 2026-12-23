(() => {
  "use strict";
  const en = document.documentElement.lang === "en", t = (ar, english) => en ? english : ar;
  const store = window.na7nNotes, $ = (s) => document.querySelector(s);
  const el = (tag, className, text) => { const e = document.createElement(tag); if (className) e.className = className; if (text) e.textContent = text; return e; };
  const button = (className, text, onClick) => { const b = el("button", className, text); b.type = "button"; b.addEventListener("click", onClick); return b; };
  const cross = () => { const s = document.createElementNS("http://www.w3.org/2000/svg", "svg"), p = document.createElementNS("http://www.w3.org/2000/svg", "path"); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true"); s.classList.add("nx-i"); p.setAttribute("d", "M6 6l12 12M18 6L6 18"); s.append(p); return s; };
  const remove = (label, onClick) => { const b = button("", "", onClick); b.setAttribute("aria-label", label); b.title = label; b.append(cross()); return b; };
  const words = window.na7nCardWords, times = words.TIMES.map((w) => t(...w)), ideas = words.QUESTIONS.slice(0, 4).map((w) => t(...w));
  let data = store.get();
  const joints = window.na7nJoints, marked = (n) => n.marks && Object.keys(n.marks).length > 0;
  // the time is written once, even when the sentence already says it
  const when = (n) => n.since && !n.seen.toLowerCase().includes(n.since.toLowerCase()) ? n.since : "";
  const what = $("#nx-what"), effect = $("#nx-effect"), chips = $("[data-since]"), notes = $("[data-notes]"), meds = $("[data-meds]"), asks = $("[data-asks]"), own = $("[data-own]"), status = $("[data-status]"), keepBox = $("#nx-keep");
  const say = (m) => { status.textContent = m; };
  const save = () => { if (!store.set(data)) say(t("لا يستطيع هذا المتصفح حفظ البطاقة. اعرضها أو انسخها قبل إغلاق الصفحة.", "This browser cannot save the card. Show it or copy it before you close the page.")); };

  const drawNotes = () => {
    notes.replaceChildren(...data.notes.map((n) => {
      const li = el("li", "nx-item"), body = el("div");
      body.append(el("strong", "", n.place), document.createTextNode([n.seen, when(n)].filter(Boolean).join(en ? ". " : "، ")));
      if (marked(n)) { const edit = el("a", "nx-item-edit", t("عدّل على الصورة", "Change on the picture")); edit.href = "my-body" + (en ? "-en" : "") + ".html#joints"; body.append(joints.picture(n.marks), edit); }
      li.append(body, remove(t("احذف ملاحظة: ", "Delete note: ") + n.place, () => { data.notes = data.notes.filter((x) => x.id !== n.id); save(); drawNotes(); }));
      return li;
    }));
    notes.hidden = !data.notes.length;
  };
  const drawMeds = (focusLast) => {
    const rows = data.medicines.length ? data.medicines : [{ name: "", how: "" }];
    if (!data.medicines.length) data.medicines = rows;
    meds.replaceChildren(...rows.map((m, i) => {
      const li = el("li", "nx-row");
      const field = (key, label, holder) => { const f = el("input", "nx-field"); f.type = "text"; f.maxLength = 120; f.value = m[key]; f.placeholder = holder; f.setAttribute("aria-label", label + " " + (i + 1)); f.autocomplete = "off"; f.addEventListener("input", () => { m[key] = f.value; save(); }); return f; };
      const how = field("how", t("كيف آخذه", "How I take it"), t("كما على العلبة", "As on the label")), says = words.ready(how, words.TAKING, t("جمل جاهزة: كيف آخذه", "Ready sentences: how I take it"));
      // the sentences belong to the medicine being written, so only one row shows them
      const chips = says.firstChild; chips.hidden = true;
      li.addEventListener("focusin", (e) => { if (!e.target.matches("input") || !chips.hidden) return; meds.querySelectorAll(".nx-ready .nx-chips").forEach((c) => { c.hidden = c !== chips; }); });
      li.append(field("name", t("اسم الدواء", "Medicine name"), t("اسم الدواء", "Medicine name")), how, remove(t("احذف الدواء ", "Delete medicine ") + (i + 1), () => { data.medicines.splice(i, 1); save(); drawMeds(); }), says);
      return li;
    }));
    if (focusLast) meds.lastElementChild.querySelector("input").focus();
  };
  const drawAsks = () => {
    const extra = data.questions.filter((q) => !ideas.includes(q));
    asks.replaceChildren(...[...ideas, ...extra].map((q) => {
      const li = el("li"), label = el("label", "nx-check"), box = el("input"); box.type = "checkbox"; box.checked = data.questions.includes(q);
      box.addEventListener("change", () => { data.questions = box.checked ? [...data.questions, q] : data.questions.filter((x) => x !== q); save(); if (!ideas.includes(q)) drawAsks(); });
      label.append(box, el("span", "", q)); li.append(label); return li;
    }));
  };
  const addOwn = () => { const q = own.value.trim(); if (!q) { own.focus(); return; } if (!data.questions.includes(q)) data.questions.push(q); own.value = ""; save(); drawAsks(); own.focus(); };
  const fit = (f) => { f.style.height = "auto"; f.style.height = f.scrollHeight + 4 + "px"; };
  new MutationObserver(() => [what, effect].forEach(fit)).observe(document.documentElement, { attributes: true, attributeFilter: ["data-nx-size"] }); // larger text needs a taller field
  what.after(words.ready(what, words.CHANGES, t("جمل جاهزة: ما الذي تغيّر؟", "Ready sentences: what changed?")));
  effect.after(words.groups(effect, words.DAY, t("جمل جاهزة: كيف أثّر في يومك؟", "Ready sentences: how did it affect your day?")));
  const drawAll = () => {
    what.value = data.change.what; effect.value = data.change.effect;
    [what, effect].forEach((f) => { f.dispatchEvent(new Event("na7n-paint")); fit(f); });
    [...chips.children].forEach((c) => c.setAttribute("aria-pressed", String(c.textContent === data.change.since)));
    drawNotes(); drawMeds(); drawAsks(); keepBox.checked = store.kept();
  };
  chips.append(...times.map((w) => button("", w, () => { data.change.since = data.change.since === w ? "" : w; save(); [...chips.children].forEach((c) => c.setAttribute("aria-pressed", String(c.textContent === data.change.since))); })));
  what.addEventListener("input", () => { data.change.what = what.value; fit(what); save(); });
  effect.addEventListener("input", () => { data.change.effect = effect.value; fit(effect); save(); });
  $("[data-add-med]").addEventListener("click", () => { data.medicines.push({ name: "", how: "" }); save(); drawMeds(true); });
  $("[data-add-ask]").addEventListener("click", addOwn);
  own.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); addOwn(); } });

  /* ---------- the card the doctor reads ---------- */
  const exampleMarks = { "wrist-r": "p", "knee-l": "pw", "f2-1-r": "ps", "f2-2-r": "ps", "f3-1-r": "ps", "f3-2-r": "ps" };
  const example = {
    change: { what: t("إرهاق أكثر من السابق", "More tired than before"), since: t("منذ أسابيع", "For weeks"), effect: t("أستيقظ من الألم. يصعب عليّ صعود الدرج. أوقفت المشي المسائي.", "Pain wakes me up. Climbing stairs is hard for me. I stopped my evening walk.") },
    notes: [{ id: "joint", place: t("المفاصل", "Joints"), seen: joints.sentence(exampleMarks) + t(" بدأ هذا الأسبوع. يستمر التيبس صباحًا نحو ساعة.", " It started this week. The stiffness lasts about an hour in the morning."), since: t("هذا الأسبوع", "This week"), marks: exampleMarks }],
    medicines: [{ name: t("هيدروكسي كلوروكوين", "Hydroxychloroquine"), how: t("كما على العلبة", "As on the label") }, { name: t("فيتامين د", "Vitamin D"), how: t("كما على العلبة", "As on the label") }],
    questions: [ideas[0], ideas[1], ideas[3]]
  };
  /* The card is made of rows; a row is a list of pieces. { own } is what the reader wrote in Arabic: in the
     English card it stays as written, in a frame, because a wrong translation could mislead the doctor. */
  const time = (s) => words.TIMES.findIndex((w) => w.includes(s));
  const english = (s) => {
    const out = []; let own = "";
    const put = (x) => { if (out.length) out.push(" "); out.push(x); };
    const flush = () => { const x = own.trim(); if (x) put(words.isArabic(x) ? { own: x } : x); own = ""; };
    words.sentences(s).forEach((x) => { const fixed = words.phrase(words.bare(x)); if (!fixed) { own += x; return; } flush(); put(fixed + (/\.\s*$/.test(x) ? "." : "")); });
    flush(); return out;
  };
  const jointWords = (n) => {
    const from = [joints.arabic, joints.english].find((j) => n.seen.includes(j.sentence(n.marks))), i = time(n.since);
    if (!from && !words.isArabic(n.seen)) return english(n.seen);
    const rest = from ? n.seen.replace(from.sentence(n.marks), "").replace(i < 0 ? "" : from.STARTED[i], "").trim() : n.seen.trim();
    return [joints.english.sentence(n.marks) + (i < 0 ? "" : " " + joints.english.STARTED[i]), ...(rest ? [" ", ...english(rest)] : [])];
  };
  const noteRow = (n, inEnglish) => {
    if (!inEnglish) return [n.place + (n.seen ? ": " + n.seen : "") + (when(n) ? " (" + when(n) + ")" : "")];
    const place = words.PLACES[n.id] ? [words.PLACES[n.id]] : english(n.place);
    if (marked(n)) return [...place, ": ", ...jointWords(n)];
    return [...place, ...(n.seen ? [": ", ...english(n.seen)] : []), ...(when(n) ? [" (", ...english(n.since), ")"] : [])];
  };
  const medicineRow = (m, inEnglish) => {
    const name = m.name.trim(), how = m.how.trim();
    if (!inEnglish) return [name + (how ? ": " + how : "")];
    const known = words.isArabic(name) && words.medicine(name);
    return [...(known ? [known, " ", { own: name }] : english(name)), ...(how ? [": ", ...english(how)] : [])];
  };
  const sections = (d, inEnglish = en) => {
    const pick = (ar, e) => inEnglish ? e : ar, own = (s) => inEnglish ? english(s) : [s];
    const out = [], change = [];
    if (d.change.what) change.push(["strong", own(d.change.what)]);
    if (d.change.since) change.push(["p", [pick("متى بدأ: ", "Started: "), ...own(d.change.since)]]);
    if (d.change.effect) change.push(["p", [pick("أثره في يومي: ", "Effect on my day: "), ...own(d.change.effect)]]);
    if (change.length) out.push([pick("أهم تغيّر منذ الزيارة السابقة", "Main change since the last visit"), change]);
    if (d.notes.length) out.push([pick("ما لاحظته", "What I noticed"), [...d.notes.map((n) => ["li", noteRow(n, inEnglish)]), ...d.notes.filter(marked).map((n) => ["picture", (inEnglish ? joints.english : joints.arabic).picture(n.marks)])]]);
    const list = d.medicines.filter((m) => m.name.trim());
    if (list.length) out.push([pick("أدويتي الحالية", "My current medicines"), list.map((m) => ["li", medicineRow(m, inEnglish)])]);
    if (d.questions.length) out.push([pick("أسئلتي", "My questions"), d.questions.map((q) => ["oli", own(q)])]);
    return out;
  };
  const piece = (x) => { if (typeof x === "string") return x; const s = el("span", "nx-own", x.own); s.lang = "ar"; s.dir = "rtl"; return s; };
  const show = $(".nx-show"), card = $("[data-card]"), closeButton = $("[data-close]"), languages = [...document.querySelectorAll("[data-card-lang]")];
  const footer = (e) => e ? "Written by the patient. It does not diagnose and does not change the treatment plan." : "كتبها المريض بنفسه. لا تشخّص المرض ولا تغيّر خطة العلاج.";
  let back = null, shown = null;
  const fill = (inEnglish) => {
    const [d, isExample] = shown, s = sections(d, inEnglish), pick = (ar, e) => inEnglish ? e : ar;
    card.lang = inEnglish ? "en" : "ar"; card.dir = inEnglish ? "ltr" : "rtl";
    card.replaceChildren(...s.map(([title, rows]) => {
      const part = el("section"); part.append(el("h2", "", title));
      let list = null;
      rows.forEach(([kind, content]) => {
        if (kind === "picture") { part.append(content); return; }
        if (kind.endsWith("li")) { if (!list) { list = el(kind === "oli" ? "ol" : "ul"); part.append(list); } const li = el("li"); li.append(...content.map(piece)); list.append(li); return; }
        const p = el("p"), inner = kind === "strong" ? el("strong") : p; p.style.margin = "2px 0 0"; inner.append(...content.map(piece)); if (inner !== p) p.append(inner); part.append(p);
      });
      return part;
    }));
    const foot = el("p", "nx-quiet", (isExample ? pick("مثال فقط: هذه المعلومات خيالية. ", "Example only: this information is invented. ") : "") + footer(inEnglish));
    if (card.querySelector(".nx-own")) card.prepend(el("p", "nx-own-note", "Words in a frame are the patient’s own words in Arabic. They are not translated."));
    card.append(foot);
    languages.forEach((b) => b.setAttribute("aria-pressed", String((b.dataset.cardLang === "en") === inEnglish)));
  };
  const open = (d, isExample, inEnglish = en) => {
    if (!sections(d).length) { say(t("اكتب شيئًا واحدًا أولًا، ثم اعرض البطاقة.", "Write one thing first, then show the card.")); what.focus(); return; }
    shown = [d, isExample]; fill(inEnglish);
    back = document.activeElement; show.hidden = false; document.body.style.overflow = "hidden"; show.scrollTop = 0; closeButton.focus({ preventScroll: true });
  };
  languages.forEach((b) => b.addEventListener("click", () => { fill(b.dataset.cardLang === "en"); show.scrollTop = 0; }));
  const close = () => { show.hidden = true; document.body.style.overflow = ""; document.body.classList.remove("nx-printing"); back?.focus(); };
  const print = () => { document.body.classList.add("nx-printing"); window.print(); };
  $("[data-show]").addEventListener("click", () => open(data));
  $("[data-example]").addEventListener("click", () => open(example, true));
  $("[data-show-en]")?.addEventListener("click", () => open(data, false, true));
  closeButton.addEventListener("click", close);
  $("[data-print]").addEventListener("click", print);
  window.addEventListener("beforeprint", () => { if (!show.hidden) document.body.classList.add("nx-printing"); });
  window.addEventListener("afterprint", () => document.body.classList.remove("nx-printing"));
  document.addEventListener("keydown", (e) => {
    if (show.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "Tab") { const f = [...show.querySelectorAll("button")], first = f[0], last = f[f.length - 1]; if (!show.contains(document.activeElement)) { e.preventDefault(); first.focus(); } else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); } else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); } }
  });
  $("[data-copy]").addEventListener("click", async () => {
    const s = sections(data);
    if (!s.length) { say(t("اكتب شيئًا واحدًا أولًا، ثم انسخ البطاقة.", "Write one thing first, then copy the card.")); return; }
    const text = s.map(([title, rows]) => title + "\n" + rows.filter(([k]) => k !== "picture").map(([k, v]) => (k.endsWith("li") ? "- " : "") + v.map((x) => x.own || x).join("")).join("\n")).join("\n\n") + "\n\n" + footer(en);
    try { await navigator.clipboard.writeText(text); say(t("نُسخت البطاقة. الصقها حيث تريد.", "The card is copied. Paste it where you want.")); }
    catch (_) { say(t("لم يسمح المتصفح بالنسخ. اعرض البطاقة ثم انسخها يدويًا.", "The browser did not allow copying. Show the card and copy it by hand.")); }
  });
  keepBox.addEventListener("change", () => {
    const ok = store.keep(keepBox.checked);
    if (!ok) keepBox.checked = false;
    say(!ok ? t("لا يسمح هذا المتصفح بالحفظ على الجهاز.", "This browser does not allow saving on the device.") : keepBox.checked ? t("ستبقى البطاقة على هذا الجهاز حتى تمسحها.", "The card stays on this device until you delete it.") : t("لن تبقى البطاقة بعد إغلاق هذه الصفحة.", "The card will not stay after you close this page."));
  });
  const wipe = $("[data-wipe]"), sure = $("[data-sure]");
  wipe.addEventListener("click", () => { sure.hidden = false; sure.querySelector("button").focus(); });
  $("[data-wipe-no]").addEventListener("click", () => { sure.hidden = true; wipe.focus(); });
  $("[data-wipe-yes]").addEventListener("click", () => { store.clear(); data = store.empty(); sure.hidden = true; drawAll(); say(t("مُسحت البطاقة من هذا الجهاز.", "The card is deleted from this device.")); wipe.focus(); });
  drawAll();
})();
