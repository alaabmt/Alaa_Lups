/* Joints on the body picture: their places, the three signs, the sentence, and the picture on the visit card.
   It only repeats what the reader chose. It gives no score and no meaning. Nothing is sent. */
window.na7nJoints = (() => {
  "use strict";
  const speak = (en) => {
  const t = (ar, english) => en ? english : ar;
  const NS = "http://www.w3.org/2000/svg";
  const draw = (tag, attrs = {}, ...inside) => { const n = document.createElementNS(NS, tag); Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, v)); n.append(...inside); return n; };

  const FEEL = [["p", t("ألم", "Pain")], ["w", t("تورم", "Swelling")], ["s", t("تيبس", "Stiffness")]];
  // place on the picture (the person faces you, so their right is on the left), then: right, left, both
  const BODY = {
    shoulder: [150, 140, t("الكتف اليمنى", "right shoulder"), t("الكتف اليسرى", "left shoulder"), t("الكتفين", "both shoulders")],
    elbow: [105, 174, t("المرفق الأيمن", "right elbow"), t("المرفق الأيسر", "left elbow"), t("المرفقين", "both elbows")],
    wrist: [75, 208, t("الرسغ الأيمن", "right wrist"), t("الرسغ الأيسر", "left wrist"), t("الرسغين", "both wrists")],
    hip: [171, 246, t("الورك اليمنى", "right hip"), t("الورك اليسرى", "left hip"), t("الوركين", "both hips")],
    knee: [170, 316, t("الركبة اليمنى", "right knee"), t("الركبة اليسرى", "left knee"), t("الركبتين", "both knees")],
    ankle: [172, 392, t("الكاحل الأيمن", "right ankle"), t("الكاحل الأيسر", "left ankle"), t("الكاحلين", "both ankles")],
    foot: [148, 424, t("القدم اليمنى", "right foot"), t("القدم اليسرى", "left foot"), t("القدمين", "both feet")]
  };
  const HAND_AT = [49, 250];
  const TIMES = [t("اليوم", "Today"), t("هذا الأسبوع", "This week"), t("منذ أسابيع", "For weeks"), t("منذ أشهر", "For months")];
  const STARTED = [t("بدأ اليوم.", "It started today."), t("بدأ هذا الأسبوع.", "It started this week."), t("بدأ منذ أسابيع.", "It has lasted for weeks."), t("بدأ منذ أشهر.", "It has lasted for months.")];
  // the same time inside a sentence, when the signs did not start together
  const AFTER = [t("، بدأ اليوم", ", since today"), t("، بدأ هذا الأسبوع", ", since this week"), t("، منذ أسابيع", ", for weeks"), t("، منذ أشهر", ", for months")];
  const feelOf = (mark) => mark.replace(/\d/, ""), timeOf = (mark) => /\d$/.test(mark) ? Number(mark.slice(-1)) : -1;
  const FINGERS = [t("الإبهام", "thumb"), t("السبابة", "index finger"), t("الوسطى", "middle finger"), t("البنصر", "ring finger"), t("الخنصر", "little finger")];
  const PARTS = [t("القاعدة", "base"), t("المنتصف", "middle joint"), t("قرب الظفر", "near the nail")];
  // the right hand seen from its back: finger root, tip, then its joints from the base to the nail
  const HAND = [
    { root: [150, 384], tip: [50, 236], width: 46, at: [[93, 330], [66, 272]] },
    { root: [132, 330], tip: [112, 100], width: 43, at: [[128, 288], [120, 204], [115, 146]] },
    { root: [181, 330], tip: [177, 72], width: 44, at: [[180, 278], [178, 186], [177, 122]] },
    { root: [231, 330], tip: [241, 96], width: 43, at: [[232, 286], [236, 200], [239, 142]] },
    { root: [276, 344], tip: [303, 174], width: 38, at: [[279, 310], [290, 250], [298, 203]] }
  ];
  const SIDES = ["r", "l"], mirror = (x, side) => side === "l" ? 390 - x : x;
  const body = SIDES.flatMap((side, i) => Object.entries(BODY).map(([key, v]) => ({ id: key + "-" + side, key, side, x: mirror(v[0], side), y: v[1], name: v[2 + i] })));
  const hand = (side) => HAND.flatMap((f, i) => f.at.map(([x, y], j) => ({ id: `f${i + 1}-${j + 1}-${side}`, finger: i, part: j, side, x: mirror(x, side), y, short: `${FINGERS[i]} (${PARTS[j]})`, name: `${handName(side)}: ${FINGERS[i]} (${PARTS[j]})` })));
  const handName = (side) => side === "r" ? t("اليد اليمنى", "Right hand") : t("اليد اليسرى", "Left hand");
  const hands = { r: hand("r"), l: hand("l") };
  const known = new Map([...body, ...hands.r, ...hands.l].map((j) => [j.id, j]));
  const order = [...known.keys()];

  /* ---------- the signs: a disc for pain, a ring for swelling, a bar for stiffness ---------- */
  const sign = (feel, scale = 1) => {
    const g = draw("g", { transform: `scale(${scale})` });
    if (feel === undefined) { g.append(draw("circle", { r: 9.5, fill: "#fff", stroke: "#4a2f73", "stroke-width": 2.5 })); return g; }
    g.append(draw("circle", { r: 17, fill: "#fff", stroke: "#2f1b46", "stroke-width": 1.6 }));
    feel = feelOf(feel);
    if (!feel) g.append(draw("circle", { r: 10, fill: "none", stroke: "#2f1b46", "stroke-width": 2.4, "stroke-dasharray": "4.5 3.35" }));
    if (feel.includes("w")) g.append(draw("circle", { r: 13.2, fill: "none", stroke: "#1f6fb2", "stroke-width": 4.6 }));
    if (feel.includes("p")) g.append(draw("circle", { r: 8.4, fill: "#e5531b" }));
    if (feel.includes("s")) g.append(draw("rect", { x: -11.5, y: -3.6, width: 23, height: 7.2, rx: 2, fill: "#2f1b46", stroke: "#fff", "stroke-width": 1.5 }));
    return g;
  };
  const icon = (feel) => draw("svg", { viewBox: "-18.5 -18.5 37 37", "aria-hidden": "true", focusable: "false" }, sign(feel));

  /* ---------- the words ---------- */
  const and = (list) => en ? (list.length < 2 ? list.join("") : list.slice(0, -1).join(", ") + " and " + list[list.length - 1]) : list.join(" و");
  const feelings = (feel) => { const l = FEEL.filter(([k]) => feel.includes(k)).map(([, w], i) => en && i ? w.toLowerCase() : w); return l.length ? and(l) : t("تغيّر", "A change"); };
  const nameOf = (id) => known.get(id)?.name || "";
  const fingersOf = (side, ids) => {
    const all = hands[side].filter((j) => ids.includes(j.id));
    const whole = t("أصابع اليد ", "") + (side === "r" ? t("اليمنى", "right hand") : t("اليسرى", "left hand"));
    if (all.length === hands[side].length) return t("كل ", "all the fingers of the ") + whole;
    const each = FINGERS.map((name, i) => { const parts = all.filter((j) => j.finger === i); return !parts.length ? "" : name + " (" + (parts.length === HAND[i].at.length ? t("كل المفاصل", "all joints") : parts.map((j) => PARTS[j.part]).join(t("، ", ", "))) + ")"; }).filter(Boolean);
    return t("", "the fingers of the ") + whole + ": " + each.join(t("، ", ", "));
  };
  // how long morning stiffness lasts, from waking to best improvement (the way it is measured in studies). Shown as told, with no meaning added
  const MORNING = en ? ["No morning stiffness", "a few minutes", "about 15 minutes", "about half an hour", "about 45 minutes", "about an hour", "about an hour and a half", "about 2 hours", "about 3 hours", "about 4 hours", "more than 4 hours"]
    : ["لا تيبس في الصباح", "بضع دقائق", "نحو ربع ساعة", "نحو نصف ساعة", "نحو 45 دقيقة", "نحو ساعة", "نحو ساعة ونصف", "نحو ساعتين", "نحو 3 ساعات", "نحو 4 ساعات", "أكثر من 4 ساعات"];
  const stiff = (marks) => Object.values(marks).some((m) => m.includes("s"));
  const morningLine = (i) => !i ? MORNING[0] + "." : t("تيبس الصباح: ", "Morning stiffness: ") + MORNING[i] + t("، من الاستيقاظ إلى أكبر تحسّن.", ", from waking to best improvement.");
  // one time for all the signs is said once at the end; different times are said with each sign
  const sentence = (marks, morning) => {
    const times = new Set(Object.values(marks).map(timeOf)), same = times.size === 1 ? [...times][0] : -1, groups = new Map();
    order.forEach((id) => { if (id in marks) groups.set(marks[id], [...(groups.get(marks[id]) || []), id]); });
    const out = [...groups].flatMap(([mark, ids]) => {
      const places = Object.entries(BODY).flatMap(([key, v]) => { const r = ids.includes(key + "-r"), l = ids.includes(key + "-l"); return r && l ? [v[4]] : r || l ? [t("", "the ") + v[r ? 2 : 3]] : []; });
      const end = (times.size > 1 && timeOf(mark) >= 0 ? AFTER[timeOf(mark)] : "") + ".", feel = feelings(feelOf(mark)) + t(" في ", " in ");
      return [...(places.length ? [feel + and(places) + end] : []), ...SIDES.filter((side) => hands[side].some((j) => ids.includes(j.id))).map((side) => feel + fingersOf(side, ids) + end)];
    });
    return [...out, ...(same >= 0 ? [STARTED[same]] : []), ...(MORNING[morning] && stiff(marks) ? [morningLine(morning)] : [])].join(" ");
  };
  // gives a time to the signs that have none
  const timed = (marks, time) => { const i = TIMES.indexOf(time); return i < 0 ? marks : Object.fromEntries(Object.entries(marks).map(([id, m]) => [id, timeOf(m) < 0 ? m + i : m])); };
  const union = (marks, side) => { const l = hands[side].filter((j) => j.id in marks).map((j) => marks[j.id]); return l.length ? FEEL.map(([k]) => k).filter((k) => l.some((v) => v.includes(k))).join("") : undefined; };

  /* ---------- the pictures ---------- */
  const line = (points, stroke, width) => draw("path", { d: "M" + points.map((p) => p.join(" ")).join("L"), stroke, "stroke-width": width, "stroke-linecap": "round", "stroke-linejoin": "round", fill: "none" });
  const palm = "M112 300C150 284 250 286 296 326C300 360 290 398 262 422V500H146V428C118 402 104 360 112 300Z";
  const handArt = (side, skin, nail, cuff, edge) => {
    const g = draw("g", side === "l" ? { transform: "translate(390 0) scale(-1 1)" } : {});
    if (edge) { HAND.forEach((f) => g.append(line([f.root, f.tip], edge, f.width + 7))); g.append(draw("path", { d: palm, fill: edge, stroke: edge, "stroke-width": 7 })); }
    HAND.forEach((f) => g.append(line([f.root, f.tip], skin, f.width)));
    g.append(draw("path", { d: palm, fill: skin }));
    HAND.forEach((f) => { const [x, y] = f.tip, a = Math.atan2(f.root[1] - y, f.root[0] - x) * 180 / Math.PI - 90; g.append(draw("rect", { x: x - f.width * .27, y: y - f.width * .33, width: f.width * .54, height: f.width * .6, rx: f.width * .24, fill: nail, transform: `rotate(${a.toFixed(1)} ${x} ${y})` })); });
    if (cuff) g.append(draw("path", { d: "M126 448H282V520H126Z", fill: cuff }));
    return g;
  };
  const place = (x, y, feel, scale) => draw("g", { transform: `translate(${x} ${y})` }, feel === undefined ? draw("circle", { r: 4 * scale, fill: "#8a74a8" }) : sign(feel, scale));
  const outline = () => {
    const both = (f) => SIDES.map((s) => f.map(([x, y]) => [mirror(x, s), y]));
    const limbs = [...both([[150, 140], [105, 174], [75, 208], [49, 250]]).map((p) => [p, 24]), ...both([[171, 160], [171, 246]]).map((p) => [p, 50]), ...both([[171, 246], [170, 316], [172, 392]]).map((p) => [p, 34]), ...both([[172, 402], [148, 424]]).map((p) => [p, 22]), [[[195, 118], [195, 150]], 24]];
    const g = draw("g");
    limbs.forEach(([p, w]) => g.append(line(p, "#8a74a8", w + 5)));
    g.append(draw("circle", { cx: 195, cy: 72, r: 38.5, fill: "#8a74a8" }));
    limbs.forEach(([p, w]) => g.append(line(p, "#f6f0fc", w)));
    g.append(draw("circle", { cx: 195, cy: 72, r: 36, fill: "#f6f0fc" }), draw("path", { d: "M182 68h.1M208 68h.1M186 86c6 5 12 5 18 0", stroke: "#8a74a8", "stroke-width": 4, "stroke-linecap": "round", fill: "none" }));
    return g;
  };
  // what the doctor sees: a plain body with the signs, and each hand that has a sign
  const picture = (marks) => {
    const box = document.createElement("div"); box.className = "nx-joint-card"; box.dir = "ltr";
    if (!Object.keys(marks).length) return null;
    const figure = (cls, art, words) => { const f = document.createElement("figure"), c = document.createElement("figcaption"); f.className = cls; words.forEach((w) => { const s = document.createElement("span"); s.dir = en ? "ltr" : "rtl"; s.textContent = w; c.append(s); }); f.append(c, art); return f; };
    const main = draw("svg", { viewBox: "24 26 342 418", role: "img", "aria-label": t("صورة الجسم وعليها العلامات. ", "Body picture with the signs. ") + sentence(marks) }, outline());
    body.forEach((j) => main.append(place(j.x, j.y, marks[j.id], 1.1)));
    SIDES.forEach((s) => { const u = union(marks, s); if (u !== undefined) main.append(place(mirror(HAND_AT[0], s), HAND_AT[1], u, 1.1)); });
    box.append(figure("is-body", main, [t("يمين المريض", "Patient’s right"), t("يسار المريض", "Patient’s left")]));
    SIDES.forEach((s) => {
      if (union(marks, s) === undefined) return;
      const art = draw("svg", { viewBox: "20 44 350 420", "aria-hidden": "true" }, handArt(s, "#f6f0fc", "#fff", null, "#8a74a8"));
      hands[s].forEach((j) => art.append(place(j.x, j.y, marks[j.id], 1.5)));
      box.append(figure("is-hand", art, [handName(s) + t(" (من ظهرها)", " (back)")]));
    });
    const used = Object.values(marks).map(feelOf), key = document.createElement("p"); key.className = "nx-joint-key"; key.dir = en ? "ltr" : "rtl";
    [...FEEL.filter(([k]) => used.some((v) => v.includes(k))), ...(used.includes("") ? [["", t("تغيّر", "A change")]] : [])].forEach(([k, w]) => { const s = document.createElement("span"); s.append(icon(k), w); key.append(s); });
    box.append(key);
    return box;
  };
  return { FEEL, TIMES, AFTER, MORNING, stiff, feelOf, timeOf, timed, known, body, hands, HAND_AT, mirror, nameOf, handName, sentence, union, icon, handArt, picture, draw };
  };
  const arabic = speak(false), english = speak(true);
  return { ...(document.documentElement.lang === "en" ? english : arabic), arabic, english };
})();
