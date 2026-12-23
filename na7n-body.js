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
    { id: "joint", side: "r", y: 268, at: [220, 314], name: t("المفاصل", "Joints"), text: t("قد تتأثر مفاصل متعددة، وقد يكون التيبس أوضح عند الاستيقاظ. ولألم المفاصل أسباب كثيرة.", "Several joints may be affected, and stiffness may be clearer on waking. Joint pain has many causes."), note: t("أي مفاصل؟ وكم يستمر التيبس صباحًا؟ وهل يوجد تورم؟", "Which joints? How long does morning stiffness last? Is there swelling?"), guide: "symptoms" }
  ];
  const since = [t("اليوم", "Today"), t("هذا الأسبوع", "This week"), t("منذ أسابيع", "For weeks"), t("منذ أشهر", "For months")];
  const stage = document.querySelector(".nx-body-stage"), svg = stage.querySelector("svg"), panel = document.querySelector(".nx-panel"), lines = svg.querySelector("[data-lines]");
  const store = window.na7nNotes;
  let current = "joint", figure = "woman";
  const el = (tag, className, text) => { const e = document.createElement(tag); if (className) e.className = className; if (text) e.textContent = text; return e; };
  const buttons = new Map();
  spots.forEach((s) => {
    const b = el("button", "nx-spot", s.name);
    b.type = "button"; b.lang = en ? "en" : "ar"; b.dir = en ? "ltr" : "rtl";
    b.style.top = (s.y / 424 * 100) + "%"; b.style[s.side === "l" ? "left" : "right"] = "2.5%";
    b.addEventListener("click", () => { current = s.id; draw(true); });
    buttons.set(s.id, b); stage.append(b);
  });
  const child = ([x, y]) => figure === "child" ? [195 + (x - 195) * .8, 400 - (400 - y) * .8] : [x, y];
  const NS = "http://www.w3.org/2000/svg";
  const drawLines = () => {
    lines.replaceChildren(...spots.flatMap((s) => {
      const [x, y] = child(s.at), from = s.side === "l" ? 112 : 278, d = `M${from} ${s.y + 22}L${x.toFixed(1)} ${y.toFixed(1)}`;
      return [["path", { d, stroke: "#fff", "stroke-width": 4.5, opacity: .75 }], ["path", { d, stroke: "#2f1b46", "stroke-width": 1.8 }], ["circle", { cx: x, cy: y, r: 4.5, fill: s.id === current ? "#ff6a1f" : "#fff", stroke: "#2f1b46", "stroke-width": 1.8 }]].map(([tag, attrs]) => {
        const n = document.createElementNS(NS, tag); Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, v)); return n;
      });
    }));
  };
  const draw = (moved) => {
    const s = spots.find((x) => x.id === current), data = store.get(), saved = data.notes.find((n) => n.id === current);
    buttons.forEach((b, id) => { b.setAttribute("aria-pressed", String(id === current)); const has = data.notes.some((n) => n.id === id); b.classList.toggle("has-note", has); b.setAttribute("aria-label", spots.find((x) => x.id === id).name + (has ? t("، توجد ملاحظة محفوظة", ", note added") : "")); });
    svg.querySelectorAll("[data-hl]").forEach((g) => g.classList.toggle("on", g.dataset.hl === current));
    svg.querySelectorAll("[data-figure]").forEach((g) => g.toggleAttribute("hidden", !g.dataset.figure.split(" ").includes(figure)));
    svg.querySelector("[data-figure-root]").setAttribute("transform", figure === "child" ? "translate(39 80) scale(.8)" : "");
    drawLines();
    const guide = el("a", "nx-btn is-soft", t("اقرأ الدليل", "Read the guide")); guide.href = s.guide + suffix;
    const parts = [el("h2", "", s.name)];
    if (s.urgent && s.stop) parts.push(el("p", "nx-urgent", s.urgent));
    parts.push(el("p", "", s.text));
    if (s.urgent) { const call = el("p", "nx-care"); if (!s.stop) call.append(s.urgent + " "); const tel = el("a", "", t("الإسعاف في الإمارات: 998", "Ambulance in the UAE: 998")); tel.href = "tel:998"; call.append(tel); parts.push(call); }
    if (s.stop) { const row = el("div", "nx-actions"); row.append(guide); parts.push(row); panel.replaceChildren(...parts); return; }
    const ask = el("div", "nx-ask"), label = el("label", ""), strong = el("b", "", t("ماذا أسجّل؟", "What should I write down?"));
    label.htmlFor = "nx-seen"; label.append(strong, " " + s.note);
    const field = el("textarea", "nx-field"); field.id = "nx-seen"; field.rows = 2; field.maxLength = 300; field.placeholder = t("اكتب بكلماتك، أو اتركها فارغة", "Use your own words, or leave it empty"); field.value = saved?.seen || "";
    ask.append(label, field); parts.push(ask);
    const chips = el("div", "nx-chips"); chips.setAttribute("role", "group"); chips.setAttribute("aria-label", t("متى بدأ؟", "When did it start?"));
    let when = saved?.since || "";
    since.forEach((w) => { const b = el("button", "", w); b.type = "button"; b.setAttribute("aria-pressed", String(w === when)); b.addEventListener("click", () => { when = when === w ? "" : w; [...chips.children].forEach((c) => c.setAttribute("aria-pressed", String(c.textContent === when))); }); chips.append(b); });
    parts.push(chips);
    const actions = el("div", "nx-actions"), add = el("button", "nx-btn", saved ? t("حدّث الملاحظة", "Update the note") : t("أضف إلى موعدي", "Add to my visit")); add.type = "button";
    const status = el("p", "nx-saved"); status.setAttribute("role", "status"); status.hidden = !saved;
    const sayDone = () => { const link = el("a", "", t("افتح بطاقة موعدي", "Open my visit card")); link.href = "my-visit" + suffix; status.replaceChildren(t("الملاحظة في بطاقة موعدك. ", "The note is on your visit card. "), link); status.hidden = false; };
    if (saved) sayDone();
    add.addEventListener("click", () => {
      const d = store.get(); d.notes = d.notes.filter((n) => n.id !== s.id); d.notes.push({ id: s.id, place: s.name, seen: field.value.trim(), since: when });
      if (!store.set(d)) { status.textContent = t("لم تُحفظ الملاحظة. يمنع هذا المتصفح الحفظ.", "The note was not saved. This browser blocks saving."); status.hidden = false; return; }
      buttons.get(s.id).classList.add("has-note"); add.textContent = t("حدّث الملاحظة", "Update the note"); sayDone();
    });
    actions.append(add, guide); parts.push(actions, status, el("p", "nx-quiet", t("هذا ليس تشخيصًا. قد تكون للعَرَض أسباب أخرى.", "This is not a diagnosis. A symptom can have other causes.")));
    panel.replaceChildren(...parts);
    if (moved && matchMedia("(max-width:860px)").matches) panel.scrollIntoView({ block: "nearest", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  document.querySelectorAll("[data-person]").forEach((b) => b.addEventListener("click", () => { figure = b.dataset.person; document.querySelectorAll("[data-person]").forEach((o) => o.setAttribute("aria-pressed", String(o === b))); draw(false); }));
  draw(false);
})();
