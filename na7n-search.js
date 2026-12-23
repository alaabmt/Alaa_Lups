/* Home search in the reader's own words. It runs in the browser: the words are not saved and not sent. */
(() => {
  "use strict";
  const en = document.documentElement.lang === "en", suffix = en ? "-en.html" : ".html";
  const input = document.querySelector("#nx-ask"), results = document.querySelector(".nx-results");
  if (!input || !results) return;
  // [page, Arabic title, English title, Arabic words, English words]. "@" marks a page that exists only in Arabic.
  const pages = [
    ["about-lupus", "ما هي الذئبة؟", "What is lupus?", "ذئبه ذئبي حمراء مرض مناعه مناعي معدي عدوي ينتقل وراثي وراثه سبب لماذا يعني شنو وش", "lupus what sle disease immune autoimmune contagious catch cause why inherited genes"],
    ["newly-diagnosed", "شُخّصت حديثًا", "I have just been diagnosed", "تشخيص تشخصت شخصوني حديثا جديد بدايه خايف خائف خوف صدمه اول توني", "new newly diagnosed diagnosis just first start begin scared afraid shock"],
    ["symptoms", "الأعراض: ماذا ألاحظ؟", "Symptoms: what to notice", "اعراض عرض علامات الم الام وجع يوجعني يعورني تورم ورم انتفاخ حراره حمي سخونه مفصل مفاصل متيبس تيبس تصلب ركبه ركب يد ايد يدي اصابع اصبع ازرق ابيض برد رينو صداع راس دوخه نسيان ذاكره تركيز كدمات", "symptom symptoms sign signs pain ache aching sore swelling swollen fever joint joints stiff stiffness knee hand hands finger fingers blue white cold raynaud headache dizzy memory forget fog bruise morning"],
    ["my-body", "سجّل ما لاحظت على صورة الجسم", "Note it on the body picture", "الم وجع يوجعني يعورني اصابع يدي يد ركبه مفاصل متيبس تيبس تورم قرحه تقرح فم انف طفح تغير لاحظت اسجل جسم جسمي", "pain ache hand hands finger fingers joint joints stiff stiffness swelling swollen sore sores mouth nose rash change noticed body record"],
    ["diagnosis-tests", "التشخيص والفحوصات", "Diagnosis and tests", "تحليل تحاليل فحص فحوصات نتيجه نتائج نتيجتي دم ana ايجابي سلبي dna اجسام مضاده مختبر تشخيص خزعه", "test tests result results blood ana dna positive negative antibody antibodies lab diagnosis biopsy"],
    ["treatment", "العلاج وأنواع الأدوية", "Treatment and medicines", "علاج ادويه دواء دواي دوا ادويتي حبوب حبه جرعه جرعات اثار جانبيه ابره ابر اوقف توقف نسيت", "treatment medicine medicines drug drugs tablet tablets pill pills dose side effect effects injection stop missed forgot"],
    ["medicine-hydroxychloroquine", "دليل الهيدروكسي كلوروكوين", "Hydroxychloroquine guide", "هيدروكسي كلوروكوين كلوروكين بلاكونيل بلاكنيل عين عيون ملاريا", "hydroxychloroquine plaquenil eye eyes malaria"],
    ["medicine-prednisone", "دليل الكورتيزون", "Steroid guide", "كورتيزون كورتزون بريدنيزون بريدنيزولون وزن سمنه وجهي منتفخ", "steroid steroids cortisone prednisone prednisolone weight moon face"],
    ["medicine-mycophenolate", "دليل الميكوفينولات", "Mycophenolate guide", "ميكوفينولات سيلسبت مايفورتك", "mycophenolate cellcept myfortic"],
    ["medicine-azathioprine", "دليل الأزاثيوبرين", "Azathioprine guide", "ازاثيوبرين ايموران", "azathioprine imuran"],
    ["medicine-methotrexate", "دليل الميثوتريكسات", "Methotrexate guide", "ميثوتريكسات ميثوتركسات", "methotrexate"],
    ["medicine-belimumab", "دليل البليموماب", "Belimumab guide", "بليموماب بينليستا بيولوجي", "belimumab benlysta biologic"],
    ["medicine-anifrolumab", "دليل الأنيفرولوماب", "Anifrolumab guide", "انيفرولوماب سافنيلو بيولوجي", "anifrolumab saphnelo biologic"],
    ["medicine-cyclophosphamide", "دليل السيكلوفوسفاميد", "Cyclophosphamide guide", "سيكلوفوسفاميد", "cyclophosphamide"],
    ["medicine-ibuprofen", "دليل المسكنات المضادة للالتهاب", "Anti-inflammatory painkillers guide", "ايبوبروفين بروفين مسكن مسكنات بنادول نابروكسين", "ibuprofen brufen painkiller painkillers nsaid naproxen advil"],
    ["kidneys", "الكلى والذئبة", "Kidneys and lupus", "كلي كليه كلوي بول بولي رغوه رغوي بروتين زلال كرياتينين قدمين رجلي تورم", "kidney kidneys renal urine pee foam foamy protein creatinine feet ankle ankles swollen nephritis"],
    ["skin-sun", "الجلد والشمس", "Skin and sun", "شمس جلد بشره طفح حبوب وجه وجهي خد احمر حكه واقي ضوء شعر شعري تساقط يتساقط بحر قرحه فم انف", "sun skin rash face cheek cheeks red itch sunscreen light hair loss falling beach mouth nose ulcer"],
    ["uae-life", "الشمس والحر ورمضان في الإمارات", "Sun, heat and Ramadan in the UAE", "حر حراره صيف رمضان صيام اصوم صوم افطار سحور شمس سياره امارات تكييف رطوبه عمره حج", "heat hot summer ramadan fast fasting iftar suhoor sun uv car uae emirates humidity umrah hajj"],
    ["pregnancy", "الحمل والذئبة", "Pregnancy and lupus", "حمل حامل اطفال طفل ولاده انجاب رضاعه زواج دوره منع", "pregnant pregnancy baby child birth breastfeeding fertility marriage contraception period"],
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
  const el = (tag, className, text) => { const e = document.createElement(tag); if (className) e.className = className; if (text) e.textContent = text; return e; };
  const phone = (label, number) => { const a = el("a", "", label); a.href = "tel:" + number; return a; };
  const t = (ar, english) => en ? english : ar;
  const search = () => {
    const raw = plain(input.value).replace(/\s+/g, " ").trim();
    results.replaceChildren();
    if (raw.length < 2) return;
    if (life.test(raw)) {
      const p = el("p", "nx-urgent"); p.setAttribute("role", "alert");
      p.append(t("حياتك مهمة. إذا كنت في خطر الآن، فلا تبقَ وحدك. ", "Your life matters. If you are in danger now, do not stay alone. "), phone(t("اتصل بالطوارئ 999", "Call emergency 999"), "999"), t(" أو اذهب إلى أقرب طوارئ. وللحديث مع مختص: ", " or go to the nearest emergency department. To talk to someone: "), phone(t("خط الدعم النفسي 800 4673", "Mental Support Line 800 4673"), "8004673"), t(" (قد تتغير ساعات العمل).", " (opening hours may change)."));
      results.append(p); return;
    }
    if (danger.test(raw)) {
      const p = el("p", "nx-urgent"); p.setAttribute("role", "alert");
      p.append(t("قد يحتاج هذا إلى رعاية طبية عاجلة. إذا كان جديدًا أو شديدًا أو مفاجئًا، فاطلب المساعدة الآن ولا تنتظر موقعًا. ", "This can need urgent medical care. If it is new, severe or sudden, get help now. Do not wait for a website. "), phone(t("الإسعاف في الإمارات 998", "Ambulance in the UAE, 998"), "998"));
      results.append(p); return;
    }
    const asked = [...new Set(words(raw).map(stem))].filter((w) => w.length > 1);
    const found = index.map((p) => ({ p, n: asked.reduce((sum, w) => sum + (p.keys.has(w) ? 2 : [...p.keys].some((k) => same(w, k)) ? 1 : 0), 0) })).filter((x) => x.n).sort((a, b) => b.n - a.n).slice(0, 3);
    found.forEach(({ p }) => { const a = el("a", "", p.title); a.href = p.page.startsWith("@") ? p.page.slice(1) + ".html" : p.page + suffix; results.append(a); });
    if (!found.length && raw.length > 2) results.append(el("p", "", t("لم أجد صفحة مناسبة. جرّب كلمة واحدة، مثل: شمس، مفاصل، تعب، كلى.", "No page matches yet. Try one word, such as sun, joints, tired or kidneys.")));
  };
  let wait = 0;
  input.addEventListener("input", () => { clearTimeout(wait); wait = setTimeout(search, 160); });
  input.form?.addEventListener("submit", (e) => { e.preventDefault(); clearTimeout(wait); search(); (results.querySelector("a") || input).focus(); });
  document.querySelectorAll("[data-try]").forEach((b) => b.addEventListener("click", () => { input.value = b.textContent; search(); input.focus(); }));
})();
/* Old links such as index.html#self-management open the folded part first. */
(() => {
  const open = () => { let target = null; try { target = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch (_) {} const box = target && target.closest("details"); if (box && !box.open) { box.open = true; target.scrollIntoView(); } };
  addEventListener("hashchange", open); open();
})();
