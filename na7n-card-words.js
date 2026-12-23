/* The ready sentences a reader can touch (my-visit, my-body), and the fixed English words for the visit card,
   so a doctor who does not read Arabic can use it.
   Only ready phrases of this site and exact medicine names are here. The reader's own words are never translated
   and never sent anywhere: the card shows them in Arabic, inside a frame. */
window.na7nCardWords = (() => {
  "use strict";
  const TIMES = [["اليوم", "Today"], ["هذا الأسبوع", "This week"], ["منذ أسابيع", "For weeks"], ["منذ أشهر", "For months"]];
  // the first four are the ready questions of the card, the others come from the Ramadan part of uae-life
  const QUESTIONS = [
    ["ما التفسير المحتمل لهذا التغيّر؟", "What could explain this change?"],
    ["هل أحتاج إلى فحص أو تحليل؟", "Do I need an examination or a test?"],
    ["ما الخيارات، وعلى ماذا اتفقنا؟", "What are the options, and what have we agreed?"],
    ["ماذا سأراقب، ومتى نراجع النتيجة؟", "What should I watch for, and when do we review it?"],
    ["هل الصيام آمن لي الآن، حسب نشاط المرض وتحاليل الكلى؟", "Is fasting safe for me now, given my disease activity and kidney tests?"],
    ["كيف أوزّع أدويتي بين الإفطار والسحور؟", "How do I arrange my medicines between iftar and suhoor?"],
    ["ما العلامات التي يجب أن أفطر عندها وأتصل بكم؟", "Which signs mean I should break the fast and call you?"],
    ["هل أحتاج إلى تحليل قبل رمضان أو بعده؟", "Do I need a test before or after Ramadan?"]
  ];
  /* Ready sentences: [Arabic, English, what to tell the reader at once]. They say what the reader feels or cannot do.
     They name no disease, give no dose and no score. Chest signs and fever have none on purpose: they should not wait for a visit. */
  const TELL = {
    mood: ["إذا استمر الحزن أو القلق، فاطلب الدعم. خط الدعم النفسي في الإمارات: 800 4673. وإذا فكرت في إيذاء نفسك، فاتصل بالطوارئ 999 الآن.", "If the sadness or worry goes on, ask for support. Mental Support Line in the UAE: 800 4673. If you think about harming yourself, call emergency 999 now."],
    stopped: ["إذا أوقفت الدواء من نفسك، فأخبر فريقك الطبي الآن، ولا تنتظر موعدك. بعض الأدوية لا ينبغي إيقافها فجأة.", "If you stopped it on your own, tell your care team now. Do not wait for your appointment. Some medicines should not be stopped suddenly."],
    effect: ["أثر جانبي مهم أو مستمر: تواصل مع فريقك الطبي الآن. لا توقف الدواء من نفسك.", "A side effect that is serious or does not go away: contact your care team now. Do not stop the medicine on your own."],
    kidney: ["تورم جديد أو متزايد، أو تغيّر مستمر في البول: تواصل مع فريقك الطبي الآن، ولا تنتظر موعدك.", "New or growing swelling, or a lasting change in your urine: contact your care team now. Do not wait for your appointment."]
  };
  const FORGET = ["أنسى أشياء أكثر من السابق", "I forget things more than before"], FOCUS = ["يصعب عليّ التركيز", "It is hard for me to concentrate"], PHOTO = ["لديّ صورة", "I have a photo"];
  const CHANGES = [["إرهاق أكثر من السابق", "More tired than before"], ["ألم أكثر في المفاصل", "More joint pain"], ["طفح جديد أو أسوأ", "A new or worse rash"], ["أنا أفضل من السابق", "I feel better than before"], ["لا تغيّر مهم", "No important change"]];
  const DAY = [
    [["البيت", "Home"], [["لا أستطيع فتح العلب", "I cannot open jars"], ["يصعب عليّ الطبخ أو التنظيف", "Cooking or cleaning is hard for me"], ["أحتاج إلى مساعدة في اللبس أو الاستحمام", "I need help to dress or wash"], ["يصعب عليّ الاعتناء بأطفالي", "Caring for my children is hard for me"]]],
    [["الحركة", "Moving"], [["يصعب عليّ صعود الدرج", "Climbing stairs is hard for me"], ["أمشي مسافة أقل من السابق", "I walk less far than before"], ["يصعب عليّ الإمساك بالأشياء أو الكتابة", "Holding things or writing is hard for me"], ["يصعب عليّ الركوع أو السجود في الصلاة", "Bowing or kneeling in prayer is hard for me"]]],
    [["العمل والدراسة", "Work and study"], [["غبت عن العمل أو الدراسة", "I missed work or classes"], ["لا أستطيع إكمال يوم العمل أو الدراسة", "I cannot finish a full day of work or study"], ["أحتاج إلى الراحة مرات كثيرة في اليوم", "I need to rest many times a day"]]],
    [["النوم", "Sleep"], [["أستيقظ من الألم", "Pain wakes me up"], ["يصعب عليّ أن أنام", "It is hard for me to fall asleep"], ["أستيقظ وأنا أشعر بالتعب", "I wake up tired"]]],
    [["التركيز والمزاج", "Focus and mood"], [FOCUS, FORGET, ["أشعر بالحزن أو القلق أكثر من السابق", "I feel sad or worried more than before", "mood"], ["أخرج وأقابل الناس أقل من السابق", "I go out and see people less than before"]]]
  ];
  const TAKING = [["كما على العلبة", "As on the label"], ["أنساه أحيانًا", "I sometimes forget it"], ["أوقفته", "I stopped it", "stopped"], ["يزعجني أثر جانبي", "A side effect bothers me", "effect"]];
  const PLACE_SAYS = {
    brain: [["صداع متكرر", "Headaches that keep coming back"], FORGET, FOCUS],
    mouth: [["القرحة تؤلمني", "The sore hurts"], ["القرحة لا تؤلمني", "The sore does not hurt"], ["تعود القرحة كل فترة", "The sore keeps coming back"], PHOTO],
    fingers: [["يتحول لون أصابعي إلى الأبيض أو الأزرق", "My fingers turn white or blue"], ["يحدث مع البرد أو التكييف", "It happens with cold or air conditioning"], ["أشعر بخدر أو ألم في أصابعي", "My fingers feel numb or painful"], PHOTO],
    tired: [["تساعدني الراحة", "Rest helps"], ["لا تساعدني الراحة", "Rest does not help"], ["التعب أسوأ في الصباح", "The tiredness is worst in the morning"], ["التعب أسوأ في المساء", "The tiredness is worst in the evening"]],
    skin: [["طفح على الخدين والأنف", "A rash on my cheeks and nose"], ["ظهر الطفح بعد الشمس", "The rash came after sun"], ["يتساقط شعري أكثر من السابق", "I lose more hair than before"], PHOTO],
    kidney: [["تورم في القدمين", "Swelling in my feet", "kidney"], ["تورم حول العينين", "Swelling around my eyes", "kidney"], ["بول رغوي يتكرر", "Urine that is often foamy", "kidney"]]
  };
  // choosing one of these takes the other away; "*" stands for the rest of its row
  const OPPOSITE = [["لا تغيّر مهم", "*"], ["القرحة تؤلمني", "القرحة لا تؤلمني"], ["تساعدني الراحة", "لا تساعدني الراحة"], ["كما على العلبة", "أوقفته"]];
  const PHRASES = [...TIMES, ...QUESTIONS, ...CHANGES, ...DAY.flatMap(([, says]) => says), ...TAKING, ...Object.values(PLACE_SAYS).flat()];
  const PLACES = { brain: "Head and memory", mouth: "Mouth and nose", fingers: "Finger colour", tired: "Tiredness", skin: "Skin and hair", chest: "Chest", kidney: "Kidneys", joint: "Joints" };
  const MEDICINES = [
    ["هيدروكسي كلوروكوين", "Hydroxychloroquine"], ["هيدروكسي كلوروكين", "Hydroxychloroquine"], ["هيدروكسيكلوروكوين", "Hydroxychloroquine"], ["هيدروكسيكلوروكين", "Hydroxychloroquine"],
    ["بريدنيزون", "Prednisone"], ["بريدنيزولون", "Prednisolone"], ["كورتيزون", "Corticosteroid"],
    ["أزاثيوبرين", "Azathioprine"], ["ميثوتريكسات", "Methotrexate"], ["ميكوفينولات", "Mycophenolate"], ["ميكوفينولات موفيتيل", "Mycophenolate mofetil"], ["سيكلوفوسفاميد", "Cyclophosphamide"],
    ["بليموماب", "Belimumab"], ["بيليموماب", "Belimumab"], ["أنيفرولوماب", "Anifrolumab"],
    ["إيبوبروفين", "Ibuprofen"], ["أسبرين", "Aspirin"], ["باراسيتامول", "Paracetamol"], ["فيتامين د", "Vitamin D"], ["كالسيوم", "Calcium"], ["حمض الفوليك", "Folic acid"]
  ];
  const plain = (s) => s.replace(/[\u064b-\u0652\u0640]/g, "").replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/\s+/g, " ").trim();
  const names = new Map(MEDICINES.map(([ar, en]) => [plain(ar), en]));
  const isArabic = (s) => /[\u0600-\u06ff]/.test(s);
  const phrase = (s) => PHRASES.find(([ar, e]) => ar === s.trim() || e === s.trim())?.[1] || "";
  // a name alone, or a name with only a number and "mg". Any other word ("stopped", "sometimes") means: do not translate
  const medicine = (s) => {
    const bare = plain(s).replace(/\s*[\d\u0660-\u0669.,٫]+\s*(?:ملغ|ملغم|مجم|ملجم|mg)?$/i, "").trim();
    return names.get(bare) || names.get(bare.replace(/^ال/, "")) || "";
  };

  // a text is read sentence by sentence, and what lies between two ready sentences is left exactly as it was written
  const sentences = (s) => s.match(/[^.؟?!\n]*[.؟?!\n]+|[^.؟?!\n]+$/g) || [];
  const bare = (s) => s.replace(/[.\s]+$/, "").trim();
  const has = (s, say) => sentences(s).some((x) => bare(x) === say);
  const drop = (s, say) => sentences(s).filter((x) => bare(x) !== say).join("").trim();
  const add = (s, say) => { const own = s.trim(); return own + (!own ? "" : /[.؟?!:،,;؛…]$/.test(own) ? " " : ". ") + say + "."; };

  /* The buttons under a field. A touch writes the sentence into the field, a second touch takes it out;
     whatever the reader wrote stays. "na7n-paint" asks the buttons to look at the field again. */
  const en = document.documentElement.lang === "en", at = en ? 1 : 0;
  const el = (tag, className, text) => { const e = document.createElement(tag); if (className) e.className = className; if (text) e.textContent = text; return e; };
  const watch = (field, paint) => { field.addEventListener("input", paint); field.addEventListener("na7n-paint", paint); paint(); };
  const tellBox = (field, says) => {
    const p = el("p", "nx-care nx-ready-tell"); p.setAttribute("role", "status"); let last = null;
    watch(field, () => {
      const lines = [...new Set(says.filter((x) => x[2] && has(field.value, x[at])).map((x) => TELL[x[2]][at]))].join(" ");
      if (lines === last) return;
      last = lines; p.hidden = !lines;
      p.replaceChildren(...lines.split(/(800 4673|999)/).map((x, i) => { if (i % 2 === 0) return x; const a = el("a", "", x); a.href = "tel:" + x.replace(" ", ""); a.dir = "ltr"; return a; }));
    });
    return p;
  };
  const row = (field, says, label) => {
    const chips = el("div", "nx-chips"); chips.setAttribute("role", "group"); chips.setAttribute("aria-label", label);
    chips.append(...says.map((x) => {
      const b = el("button", "", x[at]); b.type = "button";
      b.addEventListener("click", () => {
        let next = field.value;
        if (has(next, x[at])) next = drop(next, x[at]);
        else {
          OPPOSITE.forEach(([a, other]) => says.forEach((y) => { if (y !== x && (x[0] === a && (other === "*" || other === y[0]) || y[0] === a && (other === "*" || other === x[0]))) next = drop(next, y[at]); }));
          next = add(next, x[at]);
          if (field.maxLength > 0 && next.length > field.maxLength) return;
        }
        field.value = next; field.dispatchEvent(new Event("input", { bubbles: true }));
      });
      return b;
    }));
    watch(field, () => [...chips.children].forEach((b, i) => b.setAttribute("aria-pressed", String(has(field.value, says[i][at])))));
    return chips;
  };
  const ready = (field, says, label) => { const box = el("div", "nx-ready"); box.append(row(field, says, label), tellBox(field, says)); return box; };
  // several rows behind their names, one open at a time, so the page stays short
  const groups = (field, list, label) => {
    const box = el("div", "nx-ready"), tabs = el("div", "nx-chips nx-ready-tabs"); tabs.setAttribute("role", "group"); tabs.setAttribute("aria-label", label);
    const rows = list.map(([name, says], i) => { const r = row(field, says, name[at]); r.id = "nx-ready-" + i; r.hidden = true; return r; });
    const names = list.map(([name, says], i) => {
      const b = el("button"); b.type = "button"; b.setAttribute("aria-expanded", "false"); b.setAttribute("aria-controls", rows[i].id);
      b.addEventListener("click", () => rows.forEach((r, k) => { r.hidden = k === i ? !r.hidden : true; names[k].setAttribute("aria-expanded", String(!r.hidden)); }));
      watch(field, () => { const n = says.filter((x) => has(field.value, x[at])).length; b.textContent = name[at] + (n ? " (" + n + ")" : ""); });
      return b;
    });
    tabs.append(...names); box.append(tabs, ...rows, tellBox(field, list.flatMap(([, says]) => says))); return box;
  };
  return { TIMES, QUESTIONS, CHANGES, DAY, TAKING, PLACE_SAYS, PHRASES, PLACES, MEDICINES, isArabic, phrase, medicine, sentences, bare, has, ready, groups };
})();
