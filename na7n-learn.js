/* Picture lessons: one drawing with two states, one spoken sentence, one question. Answers are not kept. */
(() => {
  "use strict";
  const en = document.documentElement.lang === "en", t = (ar, english) => en ? english : ar, suffix = en ? "-en.html" : ".html";
  const lessons = {
    immune: { title: t("ماذا يحدث في الذئبة؟", "What happens in lupus?"), a: t("المناعة تحمي", "Defence works"), b: t("المناعة تخطئ", "Defence mistakes"), start: "b",
      sayA: t("جهاز المناعة يحمي الجسم من العدوى والمرض.", "The immune system protects the body from infection and disease."),
      sayB: t("في الذئبة يهاجم جهاز المناعة أنسجة من الجسم بالخطأ، وقد يسبب ذلك التهابًا.", "In lupus, the immune system attacks the body’s own tissues by mistake. This can cause inflammation."),
      ask: t("هل تنتقل الذئبة من شخص إلى آخر؟", "Can you catch lupus from another person?"), right: t("لا، الذئبة ليست معدية", "No, lupus is not contagious"), other: t("نعم، بالمصافحة أو الطعام", "Yes, by shaking hands or sharing food"),
      yes: t("صحيح. المصافحة والطعام والسكن معًا لا تنقلها.", "Right. Shaking hands, sharing food or living together does not pass it on."), hint: t("الذئبة تبدأ من جهاز المناعة نفسه، لا من جرثومة تنتقل.", "Lupus comes from the immune system itself, not from a germ that spreads."), guide: "about-lupus", tags: [[t("خلية مناعة", "Defence cell"), "dark", 4, 5], [t("نسيج الجسم", "Body tissue"), "", 4, 87]] },
    kidney: { title: t("ماذا تفعل الكلى؟", "What do the kidneys do?"), a: t("مرشّح سليم", "Healthy filter"), b: t("مرشّح ملتهب", "Inflamed filter"), start: "b",
      sayA: t("تزيل الكلى الفضلات والماء الزائد، ويبقى معظم البروتين في الدم.", "The kidneys remove waste and extra water. Most protein stays in the blood."),
      sayB: t("عند الالتهاب قد تصبح مرشّحات الكلى أكثر تسرّبًا، فيمكن أن يمرّ البروتين أو الدم إلى البول.", "With inflammation, the kidney filters can leak. Protein or blood may then pass into the urine."),
      ask: t("لماذا يطلب الطبيب تحليل البول؟", "Why does the doctor ask for a urine test?"), right: t("ليرى هل يتسرّب البروتين أو الدم", "To see if protein or blood is leaking"), other: t("ليعرف كم شربتُ من الماء", "To know how much water I drank"),
      yes: t("نعم. والنتيجة تحتاج دائمًا إلى تفسير الطبيب.", "Yes. The doctor always needs to explain the result."), hint: t("ليس هذا السبب الأساسي. انظر إلى الصورة مرة أخرى.", "That is not the main reason. Look at the picture again."), guide: "kidneys", tags: [[t("الدم", "Blood"), "", 4, 5], [t("البروتين", "Protein"), "dark", 78, 5], [t("البول", "Urine"), "", 4, 87]] },
    sun: { title: t("لماذا تهمّ الشمس؟", "Why does the sun matter?"), a: t("بلا حماية", "No protection"), b: t("مع الحماية", "With protection"), start: "a",
      sayA: t("الأشعة فوق البنفسجية قد تثير طفحًا جديدًا أو تزيد مشكلة جلدية موجودة لدى بعض المصابين.", "Ultraviolet rays can start a new rash, or make a skin problem worse, in some people with lupus."),
      sayB: t("الظل، والملابس التي تغطي الجلد، والقبعة، والواقي الشمسي تعمل معًا وتقلل ما يصل إلى الجلد.", "Shade, covering clothes, a hat and sunscreen work together. Less ultraviolet reaches the skin."),
      ask: t("بشرتي حساسة جدًا للشمس. هل يكفي الواقي الشمسي وحده؟", "My skin is very sensitive to sun. Is sunscreen alone enough?"), right: t("لا، أجمع بين الظل والملابس والواقي", "No, I use shade, clothes and sunscreen together"), other: t("نعم، يكفي وحده", "Yes, it is enough alone"),
      yes: t("صحيح. الجمع بينها يعطي حماية أفضل.", "Right. Together they protect better."), hint: t("انظر إلى الصورة: أكثر من طبقة تمنع الأشعة.", "Look at the picture: more than one layer stops the rays."), guide: "skin-sun", tags: [[t("أشعة فوق بنفسجية", "Ultraviolet rays"), "", 4, 5], [t("الجلد", "Skin"), "", 4, 87]] },
    joint: { title: t("لماذا تتيبس المفاصل؟", "Why do joints get stiff?"), a: t("مفصل هادئ", "Calm joint"), b: t("مفصل ملتهب", "Inflamed joint"), start: "b",
      sayA: t("بين العظمين غضروف أملس وسائل قليل، فيتحرك المفصل بسهولة.", "Smooth cartilage and a little fluid sit between the bones, so the joint moves easily."),
      sayB: t("عند الالتهاب تنتفخ بطانة المفصل، فقد تشعر بألم أو تيبس أوضح عند الاستيقاظ.", "With inflammation, the lining of the joint swells. You may feel pain, or stiffness that is clearer on waking."),
      ask: t("ما الأفيد أن أخبر به الطبيب؟", "What is most useful to tell the doctor?"), right: t("أي مفاصل، وكم يستمر التيبس صباحًا", "Which joints, and how long morning stiffness lasts"), other: t("أن الألم من الذئبة بالتأكيد", "That the pain is surely from lupus"),
      yes: t("نعم. هذه تفاصيل تساعد الطبيب على البحث عن السبب.", "Yes. These details help the doctor look for the cause."), hint: t("لألم المفاصل أسباب كثيرة. صف ما تلاحظه، والطبيب يبحث عن السبب.", "Joint pain has many causes. Describe what you notice; the doctor looks for the cause."), guide: "symptoms", tags: [[t("العظم", "Bone"), "", 4, 5], [t("بطانة المفصل", "Joint lining"), "dark", 4, 87]] },
    energy: { title: t("كيف أوزّع طاقتي؟", "How do I share out my energy?"), a: t("كل شيء صباحًا", "All in the morning"), b: t("موزّعة على اليوم", "Shared over the day"), start: "a",
      sayA: t("إذا ذهبت الطاقة كلها في الصباح، فقد لا يبقى شيء لما يهمّك في المساء.", "If all the energy goes in the morning, there may be nothing left for what matters to you in the evening."),
      sayB: t("قد يساعد توزيع المهام مع فترات راحة قصيرة. ابدأ بما يهمّك أكثر.", "It may help to spread tasks out, with short rests between them. Start with what matters most to you."),
      ask: t("يوم طاقته قليلة. من أين أبدأ؟", "It is a low-energy day. Where do I start?"), right: t("بشيء واحد يهمّني، ثم أرتاح", "With one thing that matters to me, then rest"), other: t("بكل المهام قبل أن تنتهي طاقتي", "With every task before my energy ends"),
      yes: t("نعم. وإذا كان التعب جديدًا أو يزداد، فتواصل مع فريقك الطبي.", "Yes. If tiredness is new or getting worse, contact your care team."), hint: t("انظر إلى البطارية في المساء ثم اختر مرة أخرى.", "Look at the battery in the evening, then choose again."), guide: en ? "living" : "fatigue", tags: [[t("الصباح", "Morning"), "", 6, 87], [t("الظهر", "Midday"), "", 41, 87], [t("المساء", "Evening"), "", 75, 87]] },
    medicine: { title: t("كيف يساعد الهيدروكسي كلوروكوين؟", "How does hydroxychloroquine help?"), a: t("إنذار شديد الحساسية", "Alarm too sensitive"), b: t("إنذار أهدأ", "Calmer alarm"), start: "b",
      sayA: t("تخيّل جهاز إنذار شديد الحساسية: يرسل إشارات كثيرة حتى دون خطر حقيقي.", "Imagine an alarm that is too sensitive: it sends many signals even without real danger."),
      sayB: t("يخفف هذا الدواء بعض الإشارات المبالغ فيها، ولا يطفئ جهاز المناعة كله. وفائدته لا تظهر عادة في أيام قليلة.", "This medicine reduces some of the extra signals. It does not switch off the whole immune system. The benefit does not usually appear in a few days."),
      ask: t("شعرت بتحسن. هل أوقف الدواء؟", "I feel better. Should I stop the medicine?"), right: t("لا أوقفه وحدي، أسأل طبيبي أولًا", "I do not stop alone. I ask my doctor first"), other: t("نعم، فقد انتهى المرض", "Yes, the disease is finished"),
      yes: t("صحيح. لا توقف أي دواء ولا تغيّر جرعته بنفسك.", "Right. Do not stop any medicine or change its dose on your own."), hint: t("الشعور بالتحسن قد يعني أن العلاج يعمل. اسأل طبيبك قبل أي تغيير.", "Feeling better may mean the treatment is working. Ask your doctor before any change."), guide: "medicine-hydroxychloroquine", tags: [[t("تشبيه لتقريب الفكرة", "A comparison, to explain the idea"), "", 4, 87]] }
  };
  const $ = (s) => document.querySelector(s), art = $(".nx-lesson-art"), title = $("[data-title]"), text = $(".nx-lesson-text"), quiz = $(".nx-quiz"), guide = $("[data-guide]"), listen = $("[data-listen]"), problem = $("[data-voice]");
  const picks = [...document.querySelectorAll("[data-lesson]")], seg = [$("[data-side=a]"), $("[data-side=b]")];
  let id = "kidney", side = "b", speaking = false;
  const quiet = () => { window.na7nSpeaker?.stop(); speaking = false; listen.lastElementChild.textContent = t("استمع", "Listen"); listen.setAttribute("aria-pressed", "false"); };
  const setSide = (s) => {
    quiet(); side = s; art.dataset.state = s; const l = lessons[id];
    seg.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.side === s)));
    text.textContent = s === "a" ? l.sayA : l.sayB;
  };
  const load = (next, focus) => {
    if (!lessons[next]) next = "kidney";
    id = next; const l = lessons[id];
    picks.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lesson === id)));
    art.querySelectorAll("[data-art]").forEach((s) => s.toggleAttribute("hidden", s.dataset.art !== id));
    art.querySelectorAll(".nx-tag").forEach((x) => x.remove());
    l.tags.forEach(([name, tone, x, y]) => { const tag = document.createElement("span"); tag.className = "nx-tag " + tone; tag.textContent = name; if (x > 60) tag.style.insetInlineEnd = "5%"; else tag.style.insetInlineStart = x + "%"; tag.style[y > 50 ? "bottom" : "top"] = y > 50 ? "4%" : "4%"; art.append(tag); });
    title.textContent = l.title; seg[0].textContent = l.a; seg[1].textContent = l.b; guide.href = l.guide + suffix;
    quiz.querySelector("h3").textContent = l.ask;
    const reply = quiz.querySelector("p"); reply.textContent = t("اختر إجابة. لا توجد درجات، ولا أحد يرى إجابتك.", "Choose an answer. There are no scores, and nobody sees it.");
    const options = [[l.right, true], [l.other, false]]; if (["immune", "sun", "medicine"].includes(id)) options.reverse();
    quiz.querySelector("div").replaceChildren(...options.map(([label, ok]) => {
      const b = document.createElement("button"); b.type = "button"; b.textContent = label; b.setAttribute("aria-pressed", "false");
      b.addEventListener("click", () => { [...b.parentElement.children].forEach((o) => { o.className = ""; o.setAttribute("aria-pressed", String(o === b)); }); b.className = ok ? "right" : "think"; reply.textContent = ok ? l.yes : l.hint; });
      return b;
    }));
    problem.textContent = ""; setSide(l.start);
    if (focus) title.focus({ preventScroll: true });
  };
  picks.forEach((b) => b.addEventListener("click", () => { load(b.dataset.lesson, false); history.replaceState(null, "", "#" + id); }));
  seg.forEach((b) => b.addEventListener("click", () => setSide(b.dataset.side)));
  listen.addEventListener("click", () => {
    if (speaking) { quiet(); return; }
    problem.textContent = "";
    if (!window.na7nSpeaker) { problem.textContent = t("هذا المتصفح لا يدعم القراءة الصوتية.", "This browser cannot read aloud."); return; }
    speaking = true; listen.lastElementChild.textContent = t("إيقاف", "Stop"); listen.setAttribute("aria-pressed", "true");
    window.na7nSpeaker.say(window.na7nSpeaker.pieces(lessons[id].title + " " + text.textContent), { onEnd: quiet, onFail: (m) => { quiet(); problem.textContent = m; } });
  });
  window.addEventListener("hashchange", () => { const h = location.hash.slice(1); if (lessons[h]) load(h, true); });
  load(location.hash.slice(1) || "kidney", false);
})();
