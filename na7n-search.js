/* Home search in the reader's own words. It runs in the browser: the words are not saved and not sent. */
(() => {
  "use strict";
  const en = document.documentElement.lang === "en", suffix = en ? "-en.html" : ".html";
  const input = document.querySelector("#nx-ask"), results = document.querySelector(".nx-results");
  if (!input || !results) return;
  // [page, Arabic title, English title, Arabic words, English words]. "@" marks a page that exists only in Arabic.
  const pages = [
    ["about-lupus", "ما هي الذئبة؟", "What is lupus?", "ذئبه ذئبي حمراء مرض مناعه مناعي معدي عدوي ينتقل وراثي وراثه سبب لماذا يعني شنو وش نوبه هبه انتكاسه هدوء خمول نشط نشاط انواع sle", "lupus what sle disease immune autoimmune contagious catch cause why inherited genes flare flares remission active type types"],
    ["newly-diagnosed", "شُخّصت حديثًا", "I have just been diagnosed", "تشخيص تشخصت شخصوني حديثا جديد بدايه خايف خائف خوف صدمه اول توني", "new newly diagnosed diagnosis just first start begin scared afraid shock"],
    ["symptoms", "الأعراض: ماذا ألاحظ؟", "Symptoms: what to notice", "اعراض عرض علامات الم الام وجع يوجعني يعورني تورم ورم انتفاخ حراره حمي سخونه مفصل مفاصل متيبس تيبس تصلب ركبه ركب يد ايد يدي اصابع اصبع ازرق ابيض برد رينو صداع راس دوخه نسيان ذاكره تركيز كدمات نوبه هبه انتكاسه قشعريره", "symptom symptoms sign signs pain ache aching sore swelling swollen fever joint joints stiff stiffness knee hand hands finger fingers blue white cold raynaud headache dizzy memory forget fog bruise morning flare flares chills"],
    ["my-body", "سجّل ما لاحظت على صورة الجسم", "Note it on the body picture", "الم وجع يوجعني يعورني اصابع يدي يد ركبه مفاصل متيبس تيبس تورم قرحه تقرح فم انف طفح تغير لاحظت اسجل جسم جسمي", "pain ache hand hands finger fingers joint joints stiff stiffness swelling swollen sore sores mouth nose rash change noticed body record"],
    ["diagnosis-tests", "التشخيص والفحوصات", "Diagnosis and tests", "تحليل تحاليل فحص فحوصات نتيجه نتائج نتيجتي دم ana ايجابي سلبي dna اجسام مضاده مختبر تشخيص خزعه متممه مكمل فقر هيموغلوبين هيموجلوبين صفايح كريات ترسيب التهاب روماتيزم c3 c4 dsdna anti sm ro la ssa ssb cbc esr crp egfr upcr فوسفوليبيد", "test tests result results blood ana dna positive negative antibody antibodies lab diagnosis biopsy c3 c4 complement dsdna anti sm ro la ssa ssb cbc esr crp egfr upcr anaemia anemia haemoglobin hemoglobin platelets antiphospholipid"],
    ["treatment", "العلاج وأنواع الأدوية", "Treatment and medicines", "علاج ادويه دواء دواي دوا ادويتي حبوب حبه جرعه جرعات اثار جانبيه ابره ابر اوقف توقف نسيت مناعه مثبط مثبطات تداخل تطعيم لقاح لقاحات", "treatment medicine medicines drug drugs tablet tablets pill pills dose side effect effects injection stop missed forgot immunosuppressant interaction cortisone vaccine vaccines vaccination"],
    ["medicine-hydroxychloroquine", "دليل الهيدروكسي كلوروكوين", "Hydroxychloroquine guide", "هيدروكسي كلوروكوين كلوروكين بلاكونيل بلاكنيل عين عيون ملاريا", "hydroxychloroquine plaquenil eye eyes malaria"],
    ["medicine-prednisone", "دليل الكورتيزون", "Steroid guide", "كورتيزون كورتزون بريدنيزون بريدنيزولون وزن وزني سمنت سمنه وجهي منتفخ", "steroid steroids cortisone prednisone prednisolone weight moon face"],
    ["medicine-mycophenolate", "دليل الميكوفينولات", "Mycophenolate guide", "ميكوفينولات سيلسبت مايفورتك", "mycophenolate cellcept myfortic"],
    ["medicine-azathioprine", "دليل الأزاثيوبرين", "Azathioprine guide", "ازاثيوبرين ايموران", "azathioprine imuran"],
    ["medicine-methotrexate", "دليل الميثوتريكسات", "Methotrexate guide", "ميثوتريكسات ميثوتركسات", "methotrexate"],
    ["medicine-belimumab", "دليل البليموماب", "Belimumab guide", "بليموماب بينليستا بيولوجي", "belimumab benlysta biologic"],
    ["medicine-anifrolumab", "دليل الأنيفرولوماب", "Anifrolumab guide", "انيفرولوماب سافنيلو بيولوجي", "anifrolumab saphnelo biologic"],
    ["medicine-cyclophosphamide", "دليل السيكلوفوسفاميد", "Cyclophosphamide guide", "سيكلوفوسفاميد", "cyclophosphamide"],
    ["medicine-ibuprofen", "دليل المسكنات المضادة للالتهاب", "Anti-inflammatory painkillers guide", "ايبوبروفين بروفين مسكن مسكنات بنادول نابروكسين", "ibuprofen brufen painkiller painkillers nsaid naproxen advil"],
    ["kidneys", "الكلى والذئبة", "Kidneys and lupus", "كلي كليه كلوي بول بولي رغوه رغوي بروتين زلال كرياتينين قدمين رجلي تورم upcr egfr خزعه ضغط", "kidney kidneys renal urine pee foam foamy protein creatinine feet ankle ankles swollen nephritis upcr egfr gfr biopsy pressure dialysis"],
    ["skin-sun", "الجلد والشمس", "Skin and sun", "شمس جلد بشره طفح حبوب وجه وجهي خد احمر حكه واقي ضوء شعر شعري تساقط يتساقط بحر قرحه فم انف ندبه ندبات بقعه بقع حلقات فقاعات فراشه", "sun skin rash face cheek cheeks red itch sunscreen light hair loss falling beach mouth nose ulcer scar scars patch patches blisters butterfly"],
    ["uae-life", "الشمس والحر ورمضان في الإمارات", "Sun, heat and Ramadan in the UAE", "حر حراره صيف رمضان صيام اصوم صوم افطار سحور شمس سياره امارات تكييف رطوبه عمره حج", "heat hot summer ramadan fast fasting iftar suhoor sun uv car uae emirates humidity umrah hajj"],
    ["pregnancy", "الحمل والذئبة", "Pregnancy and lupus", "حمل حامل اطفال طفل ولاده انجاب رضاعه زواج دوره منع احمل نحمل تحمل احبل حبل انجب اجهاض مانع", "pregnant pregnancy baby child birth breastfeeding fertility marriage contraception period conceive miscarriage birth control"],
    ["@fatigue", "التعب: من أين أبدأ؟", "", "تعب تعبان تعبانه متعب ارهاق مرهق مرهقه طاقه طاقتي خمول كسل نوم انام ضعف", ""],
    ["today", "كيف طاقتك اليوم؟", "How is your energy today?", "طاقه طاقتي تعبان تعبانه تعب اليوم مرهق خطوه", "tired energy today exhausted fatigue low step"],
    ["living", "الحياة اليومية مع الذئبة", "Everyday life with lupus", "حياه يوم نوم انام رياضه مشي حركه عمل دوام دراسه جامعه مدرسه اكل نفسيه حزن حزين اكتئاب قلق توتر ضغط سفر تعب", "life daily sleep exercise walk move work job study school food mood sad depressed depression anxiety stress travel tired tiredness fatigue exhausted"],
    ["family", "كيف أشرح الذئبة لعائلتي؟", "Explain lupus to my family", "عائله اهل اهلي زوج زوجي زوجتي امي ابوي والدي والدتي اولاد عيال طفلي صديق مدير اشرح يفهمون يفهمني محد", "family husband wife partner parents mother father children kids friend boss manager explain understand tell"],
    ["my-visit", "بطاقة موعدي", "My visit card", "موعد موعدي زياره طبيب دكتور دكتوره اسئله اسال سؤال احضر", "visit appointment doctor question questions ask prepare card"],
    ["appointment", "دليل التحضير للموعد", "Full visit guide", "موعد زياره طبيب دكتور عياده تحضير", "visit appointment doctor clinic prepare"],
    ["learn", "دروس بالصور والصوت", "Lessons with pictures and sound", "درس دروس صور صوت استمع اسمع اتعلم تعلم مناعه", "lesson lessons picture pictures listen audio learn immune"],
    ["video-library", "المكتبة المرئية", "Video library", "فيديو فيديوهات مقطع مرئي مشاهده", "video videos watch"],
    ["stories", "قصص المرضى", "Patient stories", "قصه قصص تجربه تجارب مرضي غيري وحدي", "story stories experience experiences others alone patients"],
    ["community", "مجتمع نَحْنُ", "NA7N community", "مجتمع نقاش مجموعه ناس اشارك وحدي", "community group people talk share discussion alone"],
    ["heritage-nutrition", "التراث والتغذية", "Heritage and nutrition", "اكل طعام تغذيه غذاء حميه رجيم تمر قهوه عسل فيتامين اعشاب عشبه", "food eat eating diet nutrition dates coffee honey vitamin herbs herbal"],
    ["assessment", "تابع صحتك", "Track your health", "متابعه استبيان مقياس نشاط تقييم", "track tracking questionnaire score activity assessment"],
    ["tools", "أدوات المريض", "Patient tools", "ادوات سجل اوراق طباعه قائمه", "tools log template print list"],
    ["articles", "اسأل وتعلّم", "Ask and learn", "مقال مقالات تطعيم لقاح لقاحات", "article articles vaccine vaccines vaccination"],
    ["faq", "أسئلة شائعة", "Common questions", "اسئله شائعه سؤال شفاء علاج نهائي اشفي", "faq question questions cure cured"],
    ["about", "عن نَحْنُ", "About NA7N", "نحن موقع من انتم تواصل", "na7n about contact who website"]
  ];
  const plain = (s) => s.toLowerCase().replace(/[\u064B-\u0652\u0670\u0640]/g, "").replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/ؤ/g, "و").replace(/ئ/g, "ي").replace(/ء/g, "");
  const words = (s) => plain(s).split(/[^\p{L}\p{N}]+/u).filter((w) => w.length > 1 && !STOP.has(w));
  const STOP = new Set(plain("ابي ابغي ابغى ودي بغيت اريد أحتاج في من عن على الى إلى مع ما ماذا هل كيف متى أين او أو و هو هي هذا هذه أن لا لي عندي لدي عند بعد قبل كل شي شيء أنا جدا مرة أبدأ وأنواع يعني اللي الي عشان بدل my the and or to is are am was in on of for with how what why when it i me do does have has had been can could should would about at this that a an your you so very too get got feel feeling").split(" "));
  const arabic = (w) => /[\u0600-\u06FF]/.test(w);
  const stem = (w) => {
    if (!arabic(w)) return w.replace(/(ing|ed|s)$/, (m) => w.length - m.length > 3 ? "" : m);
    let r = w.replace(/^(وال|بال|فال|كال|لل|ال)/, (m) => w.length - m.length > 2 ? "" : m);
    if (r === w && w.length > 4) r = r.replace(/^[وبف]/, "");
    return r.replace(/(كم|هم|ها|نا|ني|ي|ك|ه)$/, (m) => r.length - m.length > 2 ? "" : m);
  };
  const same = (a, b) => a === b || (a.length > 3 && b.startsWith(a)) || (b.length > 3 && a.startsWith(b) && a.length - b.length < 3);
  const index = pages.map(([page, ar, english, aw, ew]) => ({ page, title: en ? english : ar, keys: new Set([...words(aw + " " + ar), ...words(ew + " " + english)].map(stem)) })).filter((p) => p.title);
  const life = /\b(suicid\w*|kill myself|end my life|want to die|hurt myself|self harm)\b|انتحار|انتحر|اقتل نفسي|اذي نفسي|انهي حياتي|اريد ان اموت|ابي اموت|ابغي اموت|ودي اموت/;
  const danger = /\b(chest|breath\w*|can.?t breathe|faint\w*|passed out|seizure\w*|convulsion\w*|confus\w*|stroke|unconscious|paraly\w*|slurred|can.?t speak|bleeding|blood clot|heart attack|choking)\b|(^| )(ال|ب|بال|و)?صدر(ي|ه|ها|ك|نا)?( |$)|تنفس|اتنفس|ضيق نفس|ضيقه نفس|نفسي ضيق|نفسي مقطوع|اختناق|مخنوق|اغماء|اغمي|اغما|غاب عن الوعي|تشنج|صرع|ارتباك|سكته|جلطه|شلل|نزيف|انزف|ذبحه|ما اقدر اتكلم|لا استطيع الكلام/;
  /* More signs of an emergency. Every pattern in a row must be in the reader's words. The signs come from the guides on this site
     and from the NHS emergency lists (stroke, headache, vision loss, stomach ache, anaphylaxis, heatstroke, baby movements).
     This is a safety prompt, not triage. A clinician should review the list. No look-behind here: older iPhones cannot read it. */
  const swell = /\b(swell\w*|swollen)\b|تورم|ورم|وارم/;
  const signs = [
    // Weak or numb on one side, or suddenly
    [/\b(weak\w*|numb\w*|droop\w*)\b|ضعف|ضعيف|خدر|تنميل/, /\b(one|left|right|half) (side|arm|leg)\b|\b(side|half) of (my|the|his|her) (body|face)\b|\bface\b|\bsudden\w*|جهه|جانب|(^| )نصف? |فجاه|مفاجي|وجه|يمين|يسار|يمني|يسري|ايمن|ايسر/],
    // Trouble speaking
    [/\b(trouble|difficulty|problems?|hard|unable|cannot|can.?t)( with| in| to)? (my )?(speak|speaking|speech|talk|talking)\b(?! (to|with|about))|\bspeech (problems?|difficulty|trouble)\b|\bloss of speech\b|(صعوبه|مشكله|ثقل)( في)? (ال|ب|بال)?(كلام|نطق|لسان)(?! (مع|عن))|لساني ثقيل|كلامي (ثقيل|مو واضح|غير واضح)/],
    [/\b(heat|sun).?stroke\b|ضربه (ال)?(شمس|حر)|ضربتني الشمس/],
    // Blood when vomiting or coughing; black or bloody stool
    [/\b(vomit\w*|throw\w* up|threw up|cough\w*|spit\w*)\b|تقي|(^| )(ال)?قي( |$)|استفر|ترجيع|سعال|(^| )[اي]?كح/, /\bblood\w*\b|(^| )(ال|ب|و)?دم( |$)/],
    [/\b(stools?|poo|poop)\b|براز/, /\bblack\b|\bblood\w*\b|اسود|سودا|(^| )(ال|ب|و)?دم( |$)/],
    // Swelling of the lips, tongue, throat or face; severe allergy
    [/\b(swell\w*|swollen)\b|تورم|ورم|وارم|انتفاخ|منتفخ|انتفخ/, /\b(lips?|tongue|throat)\b|شفاه|شفايف|شفتي|شفتاي|(^| )(ال)?شفه|لسان|(^| )(ال|ب|بال)?حلق/],
    [swell, /\bface\b|(^| )(ال|ب|بال)?وجه/],
    [/\banaphyla\w*|\b(severe|serious) allerg\w*(?!.*\bsun)|صدمه تحسسيه|حساسيه (مفرطه|شديده)(?!.*(شمس|ضو))/],
    // One leg that is swollen and painful
    [/\b(swell\w*|swollen)\b|تورم|ورم|وارم|انتفاخ|منتفخ/, /\b(leg|calf)\b|(^| )(ال|ب|بال)?(ساق|رجل|قدم)(ي|ه|ها|ك)?( |$)/, /\b(one|left|right|pain\w*|hurts?|sudden\w*)\b|واحده|وحده|يمين|يسار|يمني|يسري|فجاه|مفاجي|[يت]ولم|(^| )(ال|ب)?الم( |$)|وجع|يعور|تعور/],
    // Headache with a warning sign; sudden loss of sight
    [/\bhead ?aches?\b|صداع/, /\b(vision|sight|blind\w*|sudden\w*|worst|weak\w*|numb\w*|stiff)\b|\b(can.?t|cannot) see\b|(^| )(ال|ب|بال)?(نظر|بصر|رويه)|زغلل|فجاه|مفاجي|اسوا|رقب/],
    [/\b(sudden\w*|lost|loss|losing)\b.{0,24}\b(vision|sight|eyesight)\b|\b(vision|sight|eyesight)\b.{0,16}\b(sudden\w*|gone|lost)\b|\bsudden\w* blind\w*|\b(can.?t|cannot) see( anything)?$|(فقدان|فقدت|فقد|راح) (ال)?(نظر|بصر|رويه)ي?|(نظر|بصر|رويه).{0,14}(فجاه|مفاجي|راح)|عمي مفاجي|ما (اقدر )?اشوف( شي)?$/],
    // No urine
    [/\b(no|not|can.?t|cannot|stopped|unable|hardly|barely)( any| to| pass| passing| making)* (urine|urinate|urinating|pee|peeing)\b|(لا يوجد|ما في|مافي|ما فيه|انقطاع|انقطع|توقف|احتباس|ما ينزل|ما يطلع|لا ينزل) (ال)?بول|(ما|لا) (اقدر |استطيع |قادر )?(ان )?(ال|ا)?تبول|مو قادر اتبول|مب قادر اتبول/],
    // Too much medicine taken
    [/\boverdos\w*|\b(took|taken|swallowed)\b.{0,24}\b(too (many|much)|extra|double)\b.{0,24}\b(pills?|tablets?|medicines?|doses?|methotrexate|it)\b|\bmethotrexate\b.{0,20}\b(every day|daily|by mistake)\b|جرعه (زايده|مفرطه)|جرعات زايده|(اخذت|تناولت|بلعت|شربت) .{0,16}(حبوب|حبات|جرعه|جرعات|اقراص) .{0,10}(كثير|زياده|زايد|وايد)|ميثوتريكسات.{0,12}(كل يوم|يوميا|بالخطا|بالغلط)/],
    // Pregnancy: baby moves less, or severe belly pain. Severe belly pain that starts suddenly
    [/\b(baby|fetus|foetus)\b|جنين|بيبي/, /\b(not|isn.?t|stopped|less|doesn.?t|hasn.?t|no|reduced|fewer)\b.{0,12}\b(mov\w*|kick\w*)|(ما|لا|لم|مو|توقفت?|وقفت?|قله|قلت|خفت|ضعف) .{0,8}(تحرك|حرك)|حركه .{0,14}(توقفت|وقفت|قلت|اقل|خفت|خفيفه|ضعيفه)/],
    [/\bpregnan\w*|\bsudden\w*|حامل|(^| )(ال|ب|بال)?حمل|فجاه|مفاجي/, /\b(severe|strong|upper)\b.{0,16}\b(belly|stomach|abdom\w*|tummy)\b|بطن.*(شديد|قوي|حاد)|(شديد|قوي|حاد).*بطن/],
    // Stiff neck with fever, headache, rash or light pain
    [/\bstiff neck\b|\bneck\b.{0,12}\bstiff|(تيبس|تصلب|متيبس).{0,10}رقب|رقب.{0,12}(تيبس|تصلب|متيبس)/, /\b(fever|temperature|head ?ache|light|rash)\b|حمي|حراره|سخونه|صداع|(^| )(ال)?ضو|طفح/]
  ];
  const calm = (s) => s.replace(/\bblood (tests?|pressure|sugar|work|results?)\b|\bswollen (glands?|lymph nodes?)\b|(فحص|فحوصات|تحليل|تحاليل|ضغط|سكر|فقر) (ال)?دم/g, " ");
  const urgent = (raw) => danger.test(raw) || signs.some((row) => row.every((r) => r.test(calm(raw))));
  const el = (tag, className, text) => { const e = document.createElement(tag); if (className) e.className = className; if (text) e.textContent = text; return e; };
  const phone = (label, number) => { const a = el("a", "", label); a.href = "tel:" + number; return a; };
  const t = (ar, english) => en ? english : ar;
  const search = (sent) => {
    const raw = plain(input.value).replace(/\s+/g, " ").trim();
    results.replaceChildren();
    if (raw.length < 2) return;
    if (life.test(raw)) {
      const p = el("p", "nx-urgent"); p.setAttribute("role", "alert");
      p.append(t("حياتك مهمة. إذا كنت في خطر الآن، فلا تبقَ وحدك. ", "Your life matters. If you are in danger now, do not stay alone. "), phone(t("اتصل بالطوارئ 999", "Call emergency 999"), "999"), t(" أو اذهب إلى أقرب طوارئ. وللحديث مع مختص: ", " or go to the nearest emergency department. To talk to someone: "), phone(t("خط الدعم النفسي 800 4673", "Mental Support Line 800 4673"), "8004673"), t(" (قد تتغير ساعات العمل).", " (opening hours may change)."));
      results.append(p); return;
    }
    if (urgent(raw)) {
      const p = el("p", "nx-urgent"); p.setAttribute("role", "alert");
      p.append(t("قد يحتاج هذا إلى رعاية طبية عاجلة. إذا كان جديدًا أو شديدًا أو مفاجئًا، فاطلب المساعدة الآن ولا تنتظر موقعًا. ", "This can need urgent medical care. If it is new, severe or sudden, get help now. Do not wait for a website. "), phone(t("الإسعاف في الإمارات 998", "Ambulance in the UAE, 998"), "998"));
      results.append(p); return;
    }
    const asked = [...new Set(words(raw).map(stem))].filter((w) => w.length > 1);
    const found = index.map((p) => ({ p, n: asked.reduce((sum, w) => sum + (p.keys.has(w) ? 2 : [...p.keys].some((k) => same(w, k)) ? 1 : 0), 0) })).filter((x) => x.n).sort((a, b) => b.n - a.n).slice(0, 3);
    found.forEach(({ p }) => { const a = el("a", "", p.title); a.href = p.page.startsWith("@") ? p.page.slice(1) + ".html" : p.page + suffix; results.append(a); });
    if (!found.length && (raw.length > 2 || sent === true)) results.append(el("p", "", t("لم أجد صفحة مناسبة. جرّب كلمة واحدة، مثل: شمس، مفاصل، تعب، كلى.", "No page matches yet. Try one word, such as sun, joints, tired or kidneys.")));
  };
  let wait = 0;
  input.addEventListener("input", () => { clearTimeout(wait); wait = setTimeout(search, 160); });
  input.form?.addEventListener("submit", (e) => { e.preventDefault(); clearTimeout(wait); search(true); (results.querySelector("a") || input).focus(); });
  document.querySelectorAll("[data-try]").forEach((b) => b.addEventListener("click", () => { input.value = b.textContent; search(); input.focus(); }));
})();
/* The four-step text moved to the patient tools page: old links such as index.html#self-management go there. */
(() => {
  const go = () => { if (/^#(self-management|daily-life)$/.test(location.hash)) location.replace((document.documentElement.lang === "en" ? "tools-en.html" : "tools.html") + location.hash); };
  addEventListener("hashchange", go); go();
})();
