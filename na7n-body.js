(() => {
  "use strict";
  const en = document.documentElement.lang === "en", t = (ar, english) => en ? english : ar, suffix = en ? "-en.html" : ".html";
  // side, label height, target on the drawing
  const spots = [
    { id: "brain", side: "l", y: 34, at: [178, 40], name: t("الرأس والذاكرة", "Head and memory"), text: t("قد يعاني بعض المصابين صداعًا أو صعوبة في التركيز والتذكر. الصداع أو النسيان وحدهما لا يثبتان أن الذئبة تؤثر في الجهاز العصبي.", "Some people have headaches or trouble concentrating and remembering. Headache or forgetfulness alone does not prove that lupus affects the nervous system."), note: t("متى يحدث؟ وكم يستمر؟ وكيف يؤثر في يومك؟", "When does it happen, how long does it last, and how does it affect your day?"), urgent: t("ضعف مفاجئ في جهة من الجسم، أو صعوبة مفاجئة في الكلام، أو تشنج، أو إغماء، أو ارتباك شديد جديد: اطلب رعاية عاجلة الآن.", "Sudden weakness on one side, sudden trouble speaking, a seizure, fainting or new severe confusion: get urgent care now."), guide: "symptoms" },
    { id: "mouth", side: "l", y: 112, at: [186, 85], name: t("الفم والأنف", "Mouth and nose"), text: t("قد تظهر تقرحات، وبعضها قد يكون غير مؤلم. وللقرح أسباب كثيرة.", "Sores can appear, and some may not hurt. Sores have many possible causes."), note: t("أين القرحة؟ وكم مضى عليها؟ وهل تتكرر؟", "Where is the sore, how long has it been there, and does it come back?"), guide: "skin-sun" },
    { id: "fingers", side: "l", y: 190, at: [122, 252], name: t("لون الأصابع", "Finger colour"), text: t("قد تتحول الأصابع مع البرد أو التوتر إلى الأبيض أو الأزرق ثم الأحمر، وقد تشعر بخدر أو ألم. تسمى هذه ظاهرة رينو، وليست خاصة بالذئبة وحدها.", "With cold or stress, fingers may turn white or blue, then red, and feel numb or painful. This is called Raynaud’s phenomenon. It is not only seen in lupus."), note: t("أي أصابع؟ وماذا كان يحدث قبلها: برد، تكييف، توتر؟ وصورة إن أمكن.", "Which fingers? What came before: cold, air conditioning, stress? A photo helps."), guide: "symptoms" },
    { id: "tired", side: "l", y: 268, at: [158, 300], name: t("التعب", "Tiredness"), text: t("قد يظهر تعب ملحوظ، أو حرارة غير مفسرة، أو شعور بأن الجسم ليس على طبيعته. وللتعب أسباب أخرى أيضًا، مثل فقر الدم وقلة النوم والعدوى.", "You may feel marked tiredness, unexplained fever, or that your body is not itself. Tiredness has other causes too, such as anaemia, poor sleep and infection."), note: t("متى يكون التعب أسوأ؟ وهل يتحسن بالراحة؟ وهل معه حرارة؟", "When is it worst? Does rest help? Is there fever with it?"), guide: en ? "living" : "fatigue" },
    { id: "skin", side: "r", y: 34, at: [216, 62], name: t("الجلد والشعر", "Skin and hair"), text: t("قد يظهر طفح بأشكال مختلفة، وقد تزيد بعض أعراض الجلد بعد التعرض للشمس. وقد لا يبدو الطفح أحمر على البشرة الداكنة.", "A rash can take different forms, and some skin symptoms get worse after sun exposure. On darker skin a rash may not look red."), note: t("صورة واضحة، ومتى بدأ الطفح، وهل كان بعد الشمس؟", "A clear photo, when the rash started, and whether it came after sun."), guide: "skin-sun" },
    { id: "chest", side: "r", y: 112, at: [224, 166], name: t("الصدر", "Chest"), text: t("قد يكون لألم الصدر أو صعوبة التنفس أسباب مختلفة، وبعضها يحتاج إلى تقييم سريع.", "Chest pain or trouble breathing can have different causes, and some need quick assessment."), urgent: t("ألم جديد أو شديد في الصدر، أو صعوبة واضحة في التنفس: اطلب المساعدة الآن. لا تنتظر حتى تسجّل.", "New or severe chest pain, or clear trouble breathing: get help now. Do not wait to write it down."), stop: true, guide: "symptoms" },
    { id: "kidney", side: "r", y: 190, at: [220, 222], name: t("الكلى", "Kidneys"), text: t("قد لا تشعر بشيء في البداية. تحليل البول مهم، ولا يكفي الشعور الجيد وحده للاطمئنان.", "You may feel nothing at first. Urine tests matter: feeling well is not enough to be sure."), note: t("تاريخ آخر تحليل للبول. وهل لاحظت تورمًا في القدمين أو حول العينين، أو بولًا رغويًا يتكرر؟", "The date of your last urine test. Any swelling in the feet or around the eyes, or urine that is often foamy?"), guide: "kidneys" },
    { id: "joint", side: "r", y: 268, at: [220, 314], name: t("المفاصل", "Joints"), text: t("قد تتأثر مفاصل متعددة، وقد يكون التيبس أوضح عند الاستيقاظ. ولألم المفاصل أسباب كثيرة.", "Several joints may be affected, and stiffness may be clearer on waking. Joint pain has many causes."), note: t("تُكتب الجملة من الصورة، ويمكنك تعديلها. أضف مثلًا: ما الذي يخفّفه أو يزيده؟", "The picture writes this for you, and you can change it. You could add what makes it better or worse."), soon: t("ألم شديد مفاجئ في مفصل، مع تورم أو سخونة فوقه أو حرارة في الجسم: اطلب رعاية طبية عاجلة، ولا تنتظر موعدك.", "Sudden, severe pain in a joint, with swelling, heat over it or a fever: get urgent medical care. Do not wait for your appointment."), guide: "symptoms" }
  ];
  const since = window.na7nJoints.TIMES;
  const stage = document.querySelector(".nx-body-stage"), pic = stage.querySelector(".nx-body-pic"), svg = pic.querySelector("svg"), people = pic.querySelector(".nx-people"), panel = document.querySelector(".nx-panel"), lines = svg.querySelector("[data-lines]");
  const store = window.na7nNotes, J = window.na7nJoints;
  let current = "", figure = "woman";
  const el = (tag, className, text) => { const e = document.createElement(tag); if (className) e.className = className; if (text) e.textContent = text; return e; };
  const press = (className, text, onClick) => { const b = el("button", className, text); b.type = "button"; b.addEventListener("click", onClick); return b; };
  const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
  const buttons = new Map();
  spots.forEach((s) => {
    const b = press("nx-spot", s.name, () => choose(s.id));
    b.lang = en ? "en" : "ar"; b.dir = en ? "ltr" : "rtl";
    b.style.top = (s.y / 484 * 100) + "%"; b.style[s.side === "l" ? "left" : "right"] = "2.5%";
    buttons.set(s.id, b); pic.append(b);
  });
  const child = ([x, y]) => figure === "child" ? [195 + (x - 195) * .8, 400 - (400 - y) * .8] : [x, y];
  const drawLines = () => {
    lines.replaceChildren(...(mode() !== "map" ? [] : spots).flatMap((s) => {
      const [x, y] = child(s.at), from = s.side === "l" ? 112 : 278, d = `M${from} ${s.y + 22}L${x.toFixed(1)} ${y.toFixed(1)}`;
      return [J.draw("path", { d, stroke: "#fff", "stroke-width": 4.5, opacity: .75 }), J.draw("path", { d, stroke: "#2f1b46", "stroke-width": 1.8 }), J.draw("circle", { cx: x, cy: y, r: 4.5, fill: s.id === current ? "#ff6a1f" : "#fff", stroke: "#2f1b46", "stroke-width": 1.8 })];
    }));
  };

  /* ---------- joints: the arms open, every joint is a button, and each hand opens large ---------- */
  const FEEL = J.FEEL.map(([k]) => k);
  // the same joints while the arms are down (the first picture)
  const REST = { shoulder: [150, 138], elbow: [131, 190], wrist: [121, 236], hip: [172, 246], knee: [171, 314], ankle: [172, 398], foot: [150, 421], hand: [121, 254] };
  const old = store.get().notes.find((n) => n.id === "joint");
  let marks = { ...(old?.marks || {}) }, active = [], saved = !!old, own = old?.seen || "", when = old?.since || "", morning = old?.morning ?? null, written = "", undo = null, ui = null;
  // each joint carries its own time. A time chosen before any joint belongs to the first joints
  const settle = () => { if (when && Object.keys(marks).length) { marks = J.timed(marks, when); when = ""; } };
  const auto = () => J.sentence(marks, morning), without = () => Object.keys(marks).filter((id) => J.timeOf(marks[id]) < 0);
  settle();
  const mode = () => /^#hand-[rl]$/.test(location.hash) ? location.hash.slice(1) : location.hash === "#joints" ? "joints" : "map";
  const hash = (m) => m === "map" ? location.pathname + location.search : "#" + m;
  const go = (m) => { history.pushState({ nx: (history.state?.nx || 0) + 1 }, "", hash(m)); show(true); };
  const up = (m) => { if (history.state?.nx) history.back(); else { history.replaceState(null, "", hash(m)); show(true); } };
  const choose = (id) => { current = id; if (id === "joint") go("joints"); else draw(true); };

  const layer = el("div", "nx-joints"), handPic = J.draw("svg", { viewBox: "0 20 390 446", "aria-hidden": "true", class: "nx-hand" });
  const chevron = J.draw("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", class: "nx-i" }, J.draw("path", { d: en ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7" }));
  const back = press("nx-joint-back", "", () => up(mode() === "joints" ? "map" : "joints")), backText = el("span"); back.dir = en ? "ltr" : "rtl"; back.append(chevron, backText);
  const palette = el("div", "nx-palette"), question = el("p"), feel = el("div", "nx-feel"); palette.dir = en ? "ltr" : "rtl";
  question.id = "nx-feel-q"; question.tabIndex = -1; question.setAttribute("role", "status"); feel.setAttribute("role", "group"); feel.setAttribute("aria-labelledby", question.id);
  J.FEEL.forEach(([k, name]) => { const b = press("", "", () => setFeel(k)); b.dataset.feel = k; b.append(J.icon(k), el("span", "", name)); feel.append(b); });
  const time = el("div", "nx-palette-time"), timeName = el("p", "", t("متى بدأ؟", "When did it start?")); timeName.id = "nx-time-q"; time.setAttribute("role", "group"); time.setAttribute("aria-labelledby", timeName.id);
  const setTime = (ids, i) => { const off = ids.every((id) => J.timeOf(marks[id]) === i); ids.forEach((id) => { marks[id] = J.feelOf(marks[id]) + (off ? "" : i); }); changed(); };
  since.forEach((w, i) => time.append(press("", w, () => setTime(active, i))));
  // on a phone the panel is below the picture, so a stiff joint shows the way to the morning slider
  const toDawn = press("nx-palette-dawn", t("كم يستمر صباحًا؟", "How long in the morning?"), () => { const r = ui.dawn.querySelector("input"); r.focus({ preventScroll: true }); ui.dawn.scrollIntoView({ block: "center", behavior: calm() }); });
  // the next step stands under the picture, where the reader's eyes are: add the note, then open the card
  const next = el("div", "nx-palette-next"), nextSays = el("p", "nx-saved"), nextAdd = press("nx-btn", t("أضف إلى موعدي", "Add to my visit"), () => ui.add(nextOpen)), nextOpen = el("a", "nx-btn", t("افتح بطاقة موعدي", "Open my visit card"));
  nextOpen.href = "my-visit" + suffix; next.append(toDawn, nextAdd, nextOpen);
  palette.append(question, feel, timeName, time, nextSays, next);
  const put = (node, x, y, top = 0) => { node.style.left = (x / 390 * 100) + "%"; node.style.top = ((y - top) / 446 * 100) + "%"; return node; };
  const words = (f) => (J.feelOf(f) ? J.FEEL.filter(([k]) => f.includes(k)).map(([, w]) => w).join(t("، ", ", ")) : t("بلا وصف بعد", "not described yet")) + (J.timeOf(f) < 0 ? "" : J.AFTER[J.timeOf(f)]);
  const paint = (b, name, f, on) => { b.replaceChildren(J.icon(f)); b.classList.toggle("is-marked", f !== undefined); b.classList.toggle("is-active", on); b.setAttribute("aria-pressed", String(f !== undefined)); b.setAttribute("aria-label", name + (f === undefined ? "" : t("، ", ", ") + words(f))); };
  let dots = [], drawn = "";
  const build = () => {
    const m = mode(); if (drawn === m) return; drawn = m; dots = [];
    layer.replaceChildren(); handPic.replaceChildren();
    if (m === "map") return;
    const side = m.slice(5), list = m === "joints" ? J.body : J.hands[side];
    if (m === "joints") {
      [["r", 58, t("يمينك", "Your right")], ["l", 332, t("يسارك", "Your left")]].forEach(([, x, w]) => { const tag = put(el("span", "nx-joint-side", w), x, 104); tag.dir = en ? "ltr" : "rtl"; layer.append(tag); });
    } else handPic.append(J.handArt(side, "#d99b73", "#f6d6bd", { woman: "#4a2f73", hair: "#4a2f73", man: "#fffaf3" }[figure] || null));
    ["r", "l"].forEach((s) => {
      list.filter((j) => j.side === s).forEach((j) => { const b = put(press("nx-joint", "", () => touch(j.id)), j.x, j.y, m === "joints" ? 0 : 20); dots.push([b, () => paint(b, j.name, marks[j.id], active.includes(j.id))]); layer.append(b); });
      if (m !== "joints") return;
      const b = put(press("nx-joint is-hand", "", () => go("hand-" + s)), J.mirror(J.HAND_AT[0], s), J.HAND_AT[1] + 12), label = el("span", "", t("أصابع اليد", "Fingers")); label.dir = en ? "ltr" : "rtl";
      dots.push([b, () => { const u = J.union(marks, s), n = J.hands[s].filter((j) => j.id in marks).length; b.replaceChildren(u === undefined ? J.draw("svg", { viewBox: "-18.5 -18.5 37 37", "aria-hidden": "true" }, J.draw("circle", { r: 16, fill: "#4a2f73", stroke: "#fff", "stroke-width": 2.5 }), J.draw("path", { d: "M-7 0H7M0 -7V7", stroke: "#fff", "stroke-width": 3, "stroke-linecap": "round" })) : J.icon(u), label); b.setAttribute("aria-label", J.handName(s) + t("، افتح صورة الأصابع", ", open the finger picture") + (n ? t("، مفاصل محددة: ", ", joints marked: ") + n : "")); }]);
      layer.append(b);
    });
    if (m !== "joints") {
      const all = put(press("nx-joint-all", t("كل الأصابع", "All fingers"), () => touchAll(side)), side === "r" ? 206 : 184, 374, 20); all.dir = en ? "ltr" : "rtl"; layer.append(all);
      const pick = el("div", "nx-people"); pick.dir = en ? "ltr" : "rtl"; pick.setAttribute("role", "group"); pick.setAttribute("aria-label", t("اليد", "Hand"));
      ["r", "l"].forEach((s) => { const b = press("", J.handName(s), () => { if (s === side) return; history.replaceState(history.state, "", hash("hand-" + s)); show(); layer.querySelector(`[data-side=${s}]`).focus({ preventScroll: true }); }); b.dataset.side = s; b.setAttribute("aria-pressed", String(s === side)); pick.append(b); });
      layer.append(pick);
    }
    layer.prepend(back);
  };
  const drawDots = () => {
    dots.forEach(([, f]) => f());
    const f = active.length ? marks[active[0]] : undefined, short = (id) => mode().startsWith("hand") && J.known.get(id).short || J.nameOf(id), n = active.length;
    question.textContent = !n ? (Object.keys(marks).length ? t("المس مفصلًا آخر، أو راجع الجملة في الأسفل.", "Touch another joint, or check the sentence below.") : t("المس كل مفصل لاحظت فيه تغيّرًا.", "Touch each joint where you noticed a change."))
      : (n < 3 ? active.map(short).join(t(" و", " and ")) : n > 10 ? t(n + " مفصلًا", n + " joints") : t(n + " مفاصل", n + " joints")) + t(": بماذا تشعر؟", ": what do you feel?");
    [...feel.children].forEach((b) => { b.disabled = !n; b.setAttribute("aria-pressed", String(!!f && f.includes(b.dataset.feel))); });
    time.hidden = timeName.hidden = !f; // the time comes after the feeling
    toDawn.hidden = !f || !f.includes("s");
    palette.classList.toggle("is-asking", n > 0 && !J.feelOf(f)); nextAdd.classList.toggle("is-soft", n > 0 && !J.feelOf(f));
    if (f) [...time.children].forEach((b, i) => b.setAttribute("aria-pressed", String(active.every((id) => J.timeOf(marks[id]) === i))));
  };
  const changed = () => { undo = null; refresh(); };
  // touch: choose. Touch an earlier joint: change its signs. Touch the open joint again: remove it.
  const touch = (id) => {
    if (id in marks) { if (active.includes(id)) { delete marks[id]; active = active.filter((x) => x !== id); } else active = [id]; }
    else { if (active.length && marks[active[0]]) active = []; active.push(id); marks[id] = ""; }
    changed();
  };
  const touchAll = (side) => {
    const ids = J.hands[side].map((j) => j.id), left = ids.filter((id) => !(id in marks));
    if (!left.length) { ids.forEach((id) => delete marks[id]); active = active.filter((id) => id in marks); }
    else { if (active.length && marks[active[0]]) active = []; left.forEach((id) => { marks[id] = ""; active.push(id); }); }
    changed();
  };
  const setFeel = (k) => { const f = marks[active[0]], next = FEEL.filter((x) => x === k ? !f.includes(k) : f.includes(x)).join(""); active.forEach((id) => { marks[id] = next + marks[id].replace(/\D/g, ""); }); changed(); };
  const fit = (f) => { f.style.height = "auto"; f.style.height = Math.max(84, f.scrollHeight + 4) + "px"; };
  // put the new sentence in place of the old one, and never over the reader's own words
  const write = (force) => {
    const next = auto(), f = ui.field;
    if (force || !f.value.trim()) f.value = next;
    else if (written && f.value.includes(written)) f.value = f.value.replace(written, () => next).trim();
    else if (!written && next !== written) f.value = next + " " + f.value;
    ui.stale.hidden = !next || f.value.includes(next);
    written = next; own = f.value; fit(f);
  };
  const save = () => {
    const d = store.get(), at = d.notes.findIndex((n) => n.id === "joint"), empty = !Object.keys(marks).length && !own.trim();
    if (empty) { d.notes = d.notes.filter((n) => n.id !== "joint"); saved = false; }
    else { const n = { id: "joint", place: spots.find((s) => s.id === "joint").name, seen: own.trim(), since: when, marks, ...(morning !== null && J.stiff(marks) ? { morning } : {}) }; if (at < 0) d.notes.push(n); else d.notes[at] = n; }
    return store.set(d);
  };
  const refresh = (force) => {
    settle(); drawDots(); if (!ui) return;
    write(force);
    if (saved && !save()) { saved = false; ui.fail(); }
    ui.state();
  };
  // the morning slider: the sun climbs from waking, step by step. It starts empty, so no answer is suggested, and it gives no meaning to the length
  const LAST = J.MORNING.length - 1;
  const dawnPart = () => {
    const box = el("div", "nx-dawn"), q = el("b", "", t("كم يستمر التيبس صباحًا؟", "How long does the stiffness last in the morning?")), help = el("p", "", t("في صباح معتاد، من وقت استيقاظك إلى أن يخفّ أكثر ما يخفّ.", "On a usual morning, from waking until it is as good as it gets."));
    q.id = "nx-dawn-q"; help.id = "nx-dawn-help"; box.setAttribute("role", "group"); box.setAttribute("aria-labelledby", q.id); box.setAttribute("aria-live", "off");
    const sky = el("div", "nx-dawn-sky"), sun = el("span", "nx-dawn-sun"), range = el("input"), hill = J.draw("svg", { viewBox: "0 0 300 60", preserveAspectRatio: "none", "aria-hidden": "true" }, J.draw("path", { d: "M0 34C60 14 120 20 170 30C220 40 262 34 300 20V60H0Z", fill: "#8d63c8" }), J.draw("path", { d: "M0 48C70 34 130 46 190 46C240 46 270 40 300 44V60H0Z", fill: "#4a2f73" }));
    const at = (node, i) => { node.style.setProperty("--at", i / LAST); node.style.setProperty("--up", Math.sin(i / LAST * Math.PI / 2)); };
    const dots = J.MORNING.map((_, i) => { const d = el("i"); at(d, i); return d; });
    range.type = "range"; range.min = 0; range.max = LAST; range.step = 1; range.setAttribute("aria-labelledby", q.id); range.setAttribute("aria-describedby", help.id);
    sky.append(...dots, sun, hill, range);
    const scale = el("div", "nx-dawn-scale"); scale.setAttribute("aria-hidden", "true"); scale.append(el("span", "", t("الاستيقاظ", "Waking")), el("span", "", t("ساعة", "1 hour")), el("span", "", t("أكثر من 4 ساعات", "Over 4 hours")));
    const out = el("output"), row = el("div", "nx-dawn-row"), pick = (i, loud) => { out.setAttribute("aria-live", loud ? "polite" : "off"); morning = Math.min(LAST, Math.max(0, i)); changed(); };
    const step = (label, sign, n) => { const b = press("", sign, () => pick(morning === null ? (n < 0 ? 0 : 1) : morning + n, true)); b.setAttribute("aria-label", label); return b; };
    const less = step(t("أقل", "Less"), "−", -1), more = step(t("أكثر", "More"), "+", 1), off = press("nx-joint-clear", t("امسح المدة", "Clear the length"), () => { morning = null; changed(); range.focus({ preventScroll: true }); });
    // a touch on the place where the sun already stands is a choice too
    range.addEventListener("input", () => pick(+range.value)); ["click", "pointerup"].forEach((k) => range.addEventListener(k, () => { if (morning === null) pick(+range.value); }));
    range.addEventListener("keydown", (e) => { if (morning === null && ["Enter", " ", "Home"].includes(e.key)) { e.preventDefault(); pick(0); } });
    row.append(less, out, more); box.append(q, help, sky, scale, row, off);
    return { box, state: () => {
      const none = morning === null; box.hidden = !J.stiff(marks); box.classList.toggle("is-empty", none); range.value = morning ?? 0; at(sky, morning ?? 0);
      out.textContent = none ? t("حرّك الشمس", "Move the sun") : J.MORNING[morning]; range.setAttribute("aria-valuetext", none ? t("لم تُحدَّد بعد", "Not chosen yet") : J.MORNING[morning]);
      dots.forEach((d, i) => d.classList.toggle("is-past", !none && i <= morning)); less.disabled = morning === 0; more.disabled = morning === LAST; off.hidden = none;
    } };
  };
  const jointPanel = (s) => {
    const guide = el("a", "nx-btn is-soft", t("اقرأ الدليل", "Read the guide")); guide.href = s.guide + suffix;
    const ask = el("div", "nx-ask"), label = el("label", ""), field = el("textarea", "nx-field"); label.htmlFor = field.id = "nx-seen"; field.maxLength = 2400; field.rows = 2; field.value = own;
    field.placeholder = t("المس مفصلًا في الصورة، وستُكتب الجملة هنا", "Touch a joint on the picture and the sentence appears here");
    label.append(el("b", "", t("ماذا أسجّل؟", "What should I write down?")), " " + s.note);
    const stale = el("p", "nx-stale"); stale.hidden = true; stale.append(t("تغيّرت العلامات على الصورة. ", "The signs on the picture have changed. "), press("", t("اكتب الجملة من جديد", "Write the sentence again"), () => { refresh(true); field.focus({ preventScroll: true }); }));
    ask.append(label, field, stale);
    // here one touch gives a time to every joint that has none. Different times are changed on the picture, joint by joint
    const began = el("b"), chips = el("div", "nx-chips"), began2 = el("div", "nx-ask"); began.id = "nx-began"; chips.setAttribute("role", "group"); chips.setAttribute("aria-labelledby", began.id); began2.append(began, chips);
    since.forEach((w, i) => chips.append(press("", w, () => { const all = Object.keys(marks), none = without(); if (all.length) setTime(none.length ? none : all, i); else { when = when === w ? "" : w; refresh(); } })));
    const status = el("p", "nx-saved"), actions = el("div", "nx-actions"), open = el("a", "nx-btn", t("افتح بطاقة موعدي", "Open my visit card")); status.setAttribute("role", "status"); open.href = "my-visit" + suffix;
    const addNote = (then) => {
      if (!Object.keys(marks).length && !own.trim()) { ui.say(t("المس مفصلًا في الصورة أولًا، أو اكتب ملاحظتك.", "Touch a joint on the picture first, or write your note.")); return; }
      saved = save(); if (!saved) { ui.fail(); return; } ui.state(); then.focus({ preventScroll: true });
    }, add = press("nx-btn", t("أضف إلى موعدي", "Add to my visit"), () => addNote(open));
    const clear = press("nx-joint-clear", "", () => {
      if (undo) { ({ marks, own, when, morning } = undo); undo = null; active = []; field.value = own; written = auto(); refresh(); return; }
      const before = { marks, own, when, morning }; marks = {}; active = []; when = ""; morning = null; refresh(); undo = before; ui.state();
    });
    const dawn = dawnPart();
    ui = {
      field, stale, dawn: dawn.box, add: addNote, say: (m) => { status.hidden = nextSays.hidden = false; status.textContent = nextSays.textContent = m; }, fail: () => ui.say(t("لم تُحفظ الملاحظة. يمنع هذا المتصفح الحفظ.", "The note was not saved. This browser blocks saving.")),
      state: () => {
        dawn.state();
        const all = Object.values(marks).map(J.timeOf), none = without().length, times = new Set(all);
        began2.hidden = !none && times.size > 1; began.textContent = t("متى بدأ؟", "When did it start?") + (all.length < 2 ? "" : none && times.size > 1 ? t(" (المفاصل التي بلا مدة)", " (the joints without a time)") : t(" (كل المفاصل)", " (all the joints)"));
        [...chips.children].forEach((c, i) => c.setAttribute("aria-pressed", String(all.length ? times.size === 1 && times.has(i) : c.textContent === when)));
        const any = all.length > 0; panel.classList.toggle("has-next", any); next.hidden = !any; nextAdd.hidden = saved; nextOpen.hidden = !saved;
        add.hidden = saved; open.hidden = !saved; status.hidden = !saved; nextSays.hidden = !saved || !any;
        if (saved) status.textContent = nextSays.textContent = t("الملاحظة وصورتها في بطاقة موعدك، وتتغيّر مع كل تعديل هنا.", "The note and its picture are on your visit card. They follow every change you make here.");
        clear.hidden = !Object.keys(marks).length && !undo; clear.textContent = undo ? t("تراجع عن المسح", "Undo") : t("امسح العلامات", "Clear the signs");
        buttons.get("joint").classList.toggle("has-note", saved);
      }
    };
    field.addEventListener("input", () => { own = field.value; fit(field); ui.stale.hidden = true; if (saved) { if (!save()) ui.fail(); else ui.state(); } });
    actions.append(add, open, guide);
    panel.replaceChildren(el("h2", "", s.name), dawn.box, ask, began2, actions, status, clear, el("p", "", s.text), el("p", "nx-care", s.soon), el("p", "nx-quiet", t("هذا ليس تشخيصًا. قد تكون للعَرَض أسباب أخرى.", "This is not a diagnosis. A symptom can have other causes.")));
    written = own.includes(auto()) ? auto() : ""; ui.state(); fit(field);
  };
  const show = (moved) => {
    const m = mode(), on = m !== "map", was = drawn;
    if (on) current = "joint"; else if (current === "joint") current = "";
    build(); stage.classList.toggle("is-joints", on); stage.classList.toggle("is-hand", m.startsWith("hand"));
    svg.setAttribute("viewBox", m === "map" ? "0 0 390 484" : "0 0 390 446"); svg.toggleAttribute("hidden", m.startsWith("hand"));
    people.hidden = on; buttons.forEach((b) => { b.hidden = on; }); palette.hidden = !on; layer.hidden = !on;
    if (m.startsWith("hand")) svg.after(handPic); else handPic.remove();
    backText.textContent = m === "joints" ? t("كل الأماكن", "All places") : t("الجسم كله", "Whole body");
    draw(false);
    if (!moved || was === m) return;
    if (on) question.focus({ preventScroll: true }); else buttons.get("joint").focus({ preventScroll: true });
    stage.scrollIntoView({ block: matchMedia("(max-width:860px)").matches ? "start" : "nearest", behavior: calm() });
  };
  const drawMarks = () => {
    const g = svg.querySelector("[data-marks]"); g.replaceChildren(); if (mode() !== "map") return;
    const at = (key, side, f) => { const [x, y] = REST[key]; g.append(J.draw("g", { transform: `translate(${J.mirror(x, side)} ${y}) scale(.62)` }, ...J.icon(f).childNodes)); };
    J.body.forEach((j) => { if (j.id in marks) at(j.key, j.side, marks[j.id]); });
    ["r", "l"].forEach((s) => { const u = J.union(marks, s); if (u !== undefined) at("hand", s, u); });
  };

  const draw = (moved) => {
    const s = spots.find((x) => x.id === current), data = store.get(), note = data.notes.find((n) => n.id === current), m = mode();
    buttons.forEach((b, id) => { b.setAttribute("aria-pressed", String(id === current)); const has = data.notes.some((n) => n.id === id); b.classList.toggle("has-note", has); b.setAttribute("aria-label", spots.find((x) => x.id === id).name + (has ? t("، توجد ملاحظة محفوظة", ", note added") : "")); });
    svg.querySelectorAll("[data-hl]").forEach((g) => g.classList.toggle("on", g.dataset.hl === current));
    svg.querySelectorAll("[data-figure]").forEach((g) => g.toggleAttribute("hidden", !g.dataset.figure.split(" ").includes(figure)));
    svg.querySelector("[data-figure-root]").setAttribute("transform", figure === "child" && m === "map" ? "translate(39 80) scale(.8)" : "");
    drawLines(); drawMarks();
    if (m !== "map") { if (!ui) jointPanel(s); drawDots(); return; }
    ui = null; panel.classList.remove("has-next");
    if (!s) {
      const start = el("div", "nx-actions"); start.append(press("nx-btn", t("حدّد مفاصلك على الصورة", "Mark your joints on the picture"), () => choose("joint")));
      panel.replaceChildren(el("h2", "", t("المس الصورة، أو اختر اسم المكان", "Touch the picture, or choose a place by name")), el("p", "", t("للمفاصل صورة خاصة: تلمس المفصل، وتختار ما تشعر به، فتُكتب الجملة لطبيبك.", "Joints have their own picture: touch a joint, choose what you feel, and the sentence for your doctor writes itself.")), start, el("p", "nx-quiet", t("تساعدك هذه الصفحة على التسجيل، ولا تشخّص المرض.", "This page helps you write things down. It does not diagnose.")));
      return;
    }
    const guide = el("a", "nx-btn is-soft", t("اقرأ الدليل", "Read the guide")); guide.href = s.guide + suffix;
    const parts = [el("h2", "", s.name)], saved = note;
    if (s.urgent && s.stop) parts.push(el("p", "nx-urgent", s.urgent));
    parts.push(el("p", "", s.text));
    if (s.urgent) { const call = el("p", "nx-care"); if (!s.stop) call.append(s.urgent + " "); const tel = el("a", "", t("الإسعاف في الإمارات: 998", "Ambulance in the UAE: 998")); tel.href = "tel:998"; call.append(tel); parts.push(call); }
    if (s.stop) { const row = el("div", "nx-actions"); row.append(guide); parts.push(row); panel.replaceChildren(...parts); return; }
    const ask = el("div", "nx-ask"), label = el("label", ""), strong = el("b", "", t("ماذا أسجّل؟", "What should I write down?"));
    label.htmlFor = "nx-seen"; label.append(strong, " " + s.note);
    const field = el("textarea", "nx-field"); field.id = "nx-seen"; field.rows = 2; field.maxLength = 600; field.placeholder = t("المس جملة، أو اكتب بكلماتك", "Touch a sentence, or use your own words"); field.value = saved?.seen || "";
    ask.append(label, field, window.na7nCardWords.ready(field, window.na7nCardWords.PLACE_SAYS[s.id], t("جمل جاهزة", "Ready sentences"))); parts.push(ask);
    let when = saved?.since || "", onCard = !!saved;
    const began = el("div", "nx-ask"); parts.push(began);
    const status = el("p", "nx-saved"), actions = el("div", "nx-actions"), open = el("a", "nx-btn", t("افتح بطاقة موعدي", "Open my visit card")); status.setAttribute("role", "status"); open.href = "my-visit" + suffix;
    // once the note is on the card, the card follows every change, as it does for the joints
    const put = () => {
      const d = store.get(), n = { id: s.id, place: s.name, seen: field.value.trim(), since: when }, k = d.notes.findIndex((x) => x.id === s.id);
      if (k < 0) d.notes.push(n); else d.notes[k] = n;
      onCard = store.set(d); state(); if (!onCard) { status.textContent = t("لم تُحفظ الملاحظة. يمنع هذا المتصفح الحفظ.", "The note was not saved. This browser blocks saving."); status.hidden = false; }
      return onCard;
    };
    const follow = () => { if (onCard) put(); };
    const add = press("nx-btn", t("أضف إلى موعدي", "Add to my visit"), () => { if (put()) { buttons.get(s.id).classList.add("has-note"); open.focus({ preventScroll: true }); } });
    const state = () => { add.hidden = onCard; open.hidden = !onCard; status.hidden = !onCard; if (onCard) status.textContent = t("الملاحظة في بطاقة موعدك، وتتغيّر مع كل تعديل هنا.", "The note is on your visit card. It follows every change you make here."); };
    const grow = () => { field.style.height = "auto"; field.style.height = Math.max(84, field.scrollHeight + 4) + "px"; };
    field.addEventListener("input", () => { grow(); follow(); }); state();
    window.na7nCardWords.when(began, field, window.na7nCardWords.PLACE_SAYS[s.id], () => when, (v) => { when = v; follow(); });
    actions.append(add, open, guide); parts.push(actions, status, el("p", "nx-quiet", t("هذا ليس تشخيصًا. قد تكون للعَرَض أسباب أخرى.", "This is not a diagnosis. A symptom can have other causes.")));
    panel.replaceChildren(...parts); grow();
    if (moved && matchMedia("(max-width:860px)").matches) panel.scrollIntoView({ block: "nearest", behavior: calm() });
  };
  people.querySelectorAll("[data-person]").forEach((b) => b.addEventListener("click", () => { figure = b.dataset.person; people.querySelectorAll("[data-person]").forEach((o) => o.setAttribute("aria-pressed", String(o === b))); draw(false); }));

  // a touch on the drawing itself does the same as the name beside it; a joint opens the joint picture with that joint chosen
  svg.addEventListener("click", (e) => {
    if (mode() !== "map") return;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse()), s = figure === "child" ? .8 : 1, x = 195 + (p.x - 195) / s, y = figure === "child" ? (p.y - 80) / s : p.y;
    const side = x < 195 ? "r" : "l", rx = side === "l" ? 390 - x : x, near = ([a, b], r) => Math.hypot(rx - a, y - b) <= r;
    if (near(REST.hand, 17)) return choose("fingers");
    const joint = ["shoulder", "elbow", "wrist", "knee", "ankle", "foot"].find((k) => near(REST[k], 15));
    if (joint) { const id = joint + "-" + side; go("joints"); if (!(id in marks)) touch(id); return; }
    const id = near([195, 85], 12) ? "mouth" : rx > 147 && y > 10 && y < 48 ? "brain" : rx > 147 && y >= 48 && y < 126 ? "skin" : rx > 146 && y >= 126 && y < 203 ? "chest" : rx > 140 && y >= 203 && y < 252 ? "kidney" : rx > 118 && y >= 126 && y < 390 ? "tired" : "";
    if (id) choose(id);
  });
  stage.append(palette); pic.append(layer);
  // with large text or a short screen the box would cover the picture: then it rests under the picture, and the page moves to it
  if (window.ResizeObserver) new ResizeObserver(() => {
    const tall = palette.offsetHeight > innerHeight * .6, first = palette.classList.contains("is-asking") && palette.offsetHeight > innerHeight - 90;
    palette.classList.toggle("is-tall", tall); if (tall && active.length) palette.scrollIntoView({ block: first ? "start" : "end", behavior: calm() });
  }).observe(palette);
  window.addEventListener("popstate", () => show(true));
  show(false);
})();
