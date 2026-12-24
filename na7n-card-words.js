/* The ready sentences a reader can touch (my-visit, my-body), and the fixed English words for the visit card,
   so a doctor who does not read Arabic can use it.
   Only ready phrases of this site and exact medicine names are here. The reader's own words are never translated
   and never sent anywhere: the card shows them in Arabic, inside a frame. */
window.na7nCardWords = (() => {
  "use strict";
  const J = window.na7nJoints, both = (key) => J.arabic[key].map((x, i) => [x, J.english[key][i]]);
  const TIMES = both("TIMES"), AFTER = both("AFTER");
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
  // the questions of the lab tests page (diagnosis-tests)
  const LABS = [
    ["هل تتوافق نتيجة ANA مع أعراضي، وهل أحتاج إلى فحوصات أخرى؟", "Does my ANA result fit my symptoms, and do I need other tests?"],
    ["هل تغيّر Anti-dsDNA عن نتائجي السابقة، وهل هذا التغيّر مهم؟", "Has my anti-dsDNA changed from my earlier results, and does the change matter?"],
    ["هل تضيف نتيجة Anti-Sm شيئًا إلى التشخيص في حالتي؟", "Does the anti-Sm result add something to the diagnosis in my case?"],
    ["هل أحتاج إلى إعادة فحص الأجسام المضادة للفوسفوليبيد، وهل تؤثر النتيجة في خطة الحمل أو خطر الجلطات؟", "Do I need to repeat the antiphospholipid test, and does it affect pregnancy plans or the risk of clots?"],
    ["هل أحتاج إلى فحص Anti-Ro وAnti-La قبل الحمل؟", "Do I need the anti-Ro and anti-La test before a pregnancy?"],
    ["هل التغيّر في تعداد الدم من المرض أم من الدواء أم من سبب آخر؟", "Is the change in my blood count from the disease, from the medicine or from something else?"],
    ["هل لتغيّر C3 أو C4 معنى في حالتي؟", "Does a change in C3 or C4 mean something in my case?"],
    ["إذا ارتفع ESR أو CRP، فهل السبب الذئبة أم شيء آخر مثل العدوى؟", "If my ESR or CRP is high, is it from lupus or from something else, such as an infection?"],
    ["هل عمل الكلى عندي مستقر مقارنة بنتائجي السابقة؟", "Is the work of my kidneys stable compared with my earlier results?"],
    ["هل هذا الفحص لمتابعة المرض أم لمراقبة أمان الدواء؟", "Is this test to follow the disease or to check that my medicine is safe?"],
    ["هل ظهر في تحليل البول شيء جديد، وهل أحتاج إلى قياس كمية البروتين؟", "Is there something new in my urine test, and do I need to have the protein measured?"],
    ["هل نسبة البروتين في البول مستقرة أم تتغيّر؟", "Is the protein in my urine stable or changing?"],
    ["ماذا ستضيف الخزعة، وهل ستغيّر العلاج؟", "What will the biopsy add, and will it change the treatment?"],
    ["لماذا طُلب هذا الفحص؟", "Why was this test ordered?"],
    ["هل هذا التغيّر في النتيجة مهم أم متوقع؟", "Is this change in the result important or expected?"],
    ["هل يمكن أن يكون للنتيجة سبب غير الذئبة؟", "Could something other than lupus explain the result?"],
    ["هل أحتاج إلى إعادة الفحص، ومتى؟", "Do I need to repeat the test, and when?"],
    ["هل تؤثر النتيجة في أمان علاجي؟", "Does the result affect the safety of my treatment?"]
  ];
  // the questions of the kidney page (kidneys); two more of them are in the list above
  const KIDNEYS = [
    ["هل كليتاي بخير الآن؟", "Are my kidneys well now?"],
    ["هل عندي التهاب في الكلى؟", "Do I have kidney inflammation?"],
    ["هل يوجد بروتين في بولي؟", "Is there protein in my urine?"],
    ["متى فحص البول القادم؟", "When is my next urine test?"],
    ["ما سبب التورم في قدميّ أو حول عينيّ؟", "What causes the swelling in my feet or around my eyes?"],
    ["هل تغيّر البول عندي يحتاج إلى فحص؟", "Does the change in my urine need a test?"],
    ["هل ضغط دمي مناسب لحماية الكلى؟", "Is my blood pressure right to protect my kidneys?"],
    ["هل ظهر في فحص البول شيء لم يكن من قبل؟", "Does my urine test show something that was not there before?"],
    ["ما هدفنا للبروتين في البول، ومتى نعيد القياس؟", "What is our goal for the protein in my urine, and when do we measure it again?"],
    ["هل تتحسن نتائج الكلى عندي مع الوقت؟", "Are my kidney results getting better over time?"],
    ["ما هدف علاج الكلى، ومتى نعرف أنه يعمل؟", "What is the goal of my kidney treatment, and when will we know that it works?"],
    ["هل أحتاج إلى طبيب كلى؟", "Do I need a kidney doctor?"],
    ["متى أتصل بكم قبل الموعد؟", "When should I call you before my visit?"]
  ];
  // the questions of the other guides (skin-sun, symptoms, about-lupus, faq, treatment); some of them are in the lists above
  const GUIDES = [
    ["هل جلدي حساس للشمس بسبب الذئبة؟", "Is my skin sensitive to the sun because of lupus?"],
    ["ما الحماية من الشمس التي تناسب حالتي؟", "How much sun protection is right for me?"],
    ["أي واقٍ شمسي يناسب جلدي؟", "Which sunscreen suits my skin?"],
    ["هل أحتاج إلى ملابس خاصة للحماية من الشمس؟", "Do I need special clothes for sun protection?"],
    ["هل هذا الطفح من الذئبة أم له سبب آخر؟", "Is this rash from lupus, or does it have another cause?"],
    ["ما سبب تساقط شعري، وهل سينمو من جديد؟", "Why is my hair falling out, and will it grow back?"],
    ["هل قروح الفم أو الأنف عندي من الذئبة؟", "Are the sores in my mouth or nose from lupus?"],
    ["هل تغيّر لون جلدي أثر قديم أم التهاب جديد؟", "Is the change in my skin colour an old mark or new inflammation?"],
    ["ماذا ترى في صور الطفح التي معي؟", "What do you see in the photos of my rash?"],
    ["هل أحتاج إلى فحص عينة صغيرة من الجلد؟", "Do I need a test of a small piece of skin?"],
    ["هل أحتاج إلى حماية من الضوء داخل البيت أو العمل؟", "Do I need protection from light at home or at work?"],
    ["هل يزيد أحد أدويتي حساسية جلدي للشمس؟", "Does one of my medicines make my skin more sensitive to the sun?"],
    ["هل يمكن أن يترك هذا الطفح ندبة إذا تأخر العلاج؟", "Can this rash leave a scar if treatment comes late?"],
    ["ما العلاج المناسب لجلدي، ومتى نرى النتيجة؟", "Which treatment is right for my skin, and when will we see a result?"],
    ["هل أحتاج إلى طبيب جلدية؟", "Do I need a skin doctor?"],
    ["ماذا أفعل إذا عاد الطفح قبل موعدي؟", "What do I do if the rash comes back before my visit?"],
    ["هل أحتاج إلى فحص فيتامين د لأنني أتجنب الشمس؟", "Do I need a vitamin D test because I avoid the sun?"],
    ["ما سبب تعبي، وهل أحتاج إلى فحص؟", "What causes my tiredness, and do I need a test?"],
    ["هل في مفاصلي التهاب، أم للألم سبب آخر؟", "Is there inflammation in my joints, or does the pain have another cause?"],
    ["هل يحتاج تغيّر لون أصابعي إلى فحص أو علاج؟", "Does the colour change in my fingers need a test or treatment?"],
    ["عند أي درجة حرارة أتصل بكم، وعلى أي رقم؟", "At what temperature should I call you, and on which number?"],
    ["هل الصداع أو النسيان عندي من الذئبة أم من سبب آخر؟", "Are my headaches or forgetting from lupus or from another cause?"],
    ["أي ألم في الصدر يحتاج إلى الإسعاف، وأي ألم أتصل بكم بسببه؟", "Which chest pain needs an ambulance, and which one should I call you about?"],
    ["هل خطر الجلطات عندي أعلى من المعتاد؟", "Is my risk of blood clots higher than usual?"],
    ["من أتصل به خارج وقت العيادة؟", "Whom do I call outside clinic hours?"],
    ["ما الأعراض التي أراقبها في البيت؟", "Which symptoms should I watch at home?"],
    ["هل هذه نوبة، أم للعرض سبب آخر؟", "Is this a flare, or does the symptom have another cause?"],
    ["ما العلامات الأولى لنوبة الذئبة عندي؟", "What are the first signs of a flare in my case?"],
    ["ماذا أفعل في البيت إذا عاد هذا العرض؟", "What do I do at home if this symptom comes back?"],
    ["كيف تؤثر الذئبة في جهاز المناعة عندي؟", "How does lupus affect my immune system?"],
    ["هل المرض نشط عندي الآن؟", "Is the disease active in my body now?"],
    ["ما الذي قد يزيد نشاط المرض عندي؟", "What can make the disease more active in my case?"],
    ["كيف أشرح الذئبة لعائلتي؟", "How can I explain lupus to my family?"],
    ["هل يحتاج أحد من عائلتي إلى فحص؟", "Does anyone in my family need a test?"],
    ["أي أجزاء من جسمي تأثرت بالذئبة؟", "Which parts of my body are affected by lupus?"],
    ["هل أحتاج إلى فحص للقلب أو الرئتين؟", "Do I need a test of my heart or lungs?"],
    ["ما الأعضاء التي نتابعها عندي، وكيف؟", "Which organs do we follow in my case, and how?"],
    ["على ماذا اعتمد تشخيصي؟", "What is my diagnosis based on?"],
    ["ما خطتنا للوصول إلى الهدوء؟", "What is our plan to reach a calm time?"],
    ["متى موعدي القادم، وما التحاليل قبله؟", "When is my next visit, and which lab tests come before it?"],
    ["ما نوع الذئبة عندي؟", "Which type of lupus do I have?"],
    ["ما أهم شيء أفعله الآن؟", "What is the most important thing for me to do now?"],
    ["كيف نعرف أن العلاج يعمل عندي؟", "How will we know that my treatment works?"],
    ["هل أستطيع أن أعمل وأسافر وأصوم؟", "Can I work, travel and fast?"],
    ["بمن أتصل إذا تغيّر شيء؟", "Whom do I call if something changes?"],
    ["إلى متى أحتاج إلى كل دواء؟", "How long do I need each medicine?"],
    ["متى موعد فحص العين؟", "When is my eye check?"],
    ["ما خطتنا لتقليل الكورتيزون؟", "What is our plan to lower the cortisone?"],
    ["ما الآثار الجانبية التي أتصل بكم بسببها؟", "Which side effects should I call you about?"],
    ["ما أهم شيء نتفق عليه اليوم؟", "What is the most important thing to agree on today?"],
    ["هل أشرح لك الخطة بكلماتي لنتأكد أنني فهمتها؟", "Can I explain the plan in my own words, so we can see that I understood it?"],
    ["هل يوجد طعام أو مكمل يجب أن أتجنبه؟", "Is there a food or supplement that I should avoid?"],
    ["ما الرياضة المناسبة لي الآن؟", "Which sport is right for me now?"],
    ["هل الوقت مناسب للحمل الآن؟", "Is now a good time for a pregnancy?"],
    ["أي أدويتي مناسب في الحمل، وأيها يجب أن يتغيّر؟", "Which of my medicines are right for pregnancy, and which must change?"],
    ["ما أهم شيء أفعله قبل الموعد القادم؟", "What is the most important thing for me to do before the next visit?"],
    ["ما هدف العلاج عندي، ومتى نتوقع أن نرى فائدة؟", "What is the goal of my treatment, and when do we expect to see a benefit?"],
    ["ما البدائل، وماذا يحدث إذا لم أبدأ هذا الدواء؟", "What are the other choices, and what happens if I do not start this medicine?"],
    ["ما المسكّن الآمن لي؟", "Which pain medicine is safe for me?"],
    ["لماذا اخترنا هذا الدواء لي؟", "Why did we choose this medicine for me?"],
    ["هل يناسبني دواء بيولوجي، ولماذا؟", "Is a biologic medicine right for me, and why?"],
    ["متى نستطيع أن نقلل الأدوية بأمان؟", "When can we safely take fewer medicines?"],
    ["ماذا أفعل إذا نسيت جرعة من كل دواء؟", "What do I do if I miss a dose of each medicine?"],
    ["ما التحاليل التي أحتاج إليها مع أدويتي، ومتى؟", "Which lab tests do I need with my medicines, and when?"],
    ["ما اللقاحات التي أحتاج إليها، ومتى؟", "Which vaccines do I need, and when?"],
    ["ما اليوم والجرعة الصحيحان لميثوتريكسات؟", "What are the right day and dose for my methotrexate?"],
    ["هل يناسب هذا الدواء بقية أدويتي؟", "Does this medicine go with my other medicines?"],
    ["ما هدف هذا الدواء عندي؟", "What is the goal of this medicine for me?"],
    ["إذا لم يعمل الدواء، فما الخطوة التالية؟", "If the medicine does not work, what is the next step?"],
    ["كيف آخذ أدويتي في رمضان أو في السفر؟", "How do I take my medicines in Ramadan or when I travel?"],
    ["بمن أتصل إذا أزعجني الدواء؟", "Whom do I call if the medicine bothers me?"]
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
  // these can start at different times, so each can carry its own time: "a new rash, since today."
  const TIMED = new Set([...CHANGES.slice(0, 4), ...PLACE_SAYS.brain, PLACE_SAYS.skin[0], PLACE_SAYS.skin[2], ...PLACE_SAYS.kidney].map(([ar]) => ar)), TIMELESS = CHANGES[4];
  const PHRASES = [...TIMES, ...QUESTIONS, ...LABS, ...KIDNEYS, ...GUIDES, ...CHANGES, ...DAY.flatMap(([, says]) => says), ...TAKING, ...Object.values(PLACE_SAYS).flat()];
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
  // a sentence without its time, and the number of that time
  const core = (x) => {
    const b = bare(x), i = AFTER.findIndex((a) => a.some((w) => b.endsWith(w) && TIMED.has(arabicOf(b.slice(0, -w.length)))));
    return i < 0 ? [b, -1] : [b.slice(0, -AFTER[i].find((w) => b.endsWith(w)).length), i];
  };
  const arabicOf = (s) => PHRASES.find((x) => x[0] === s || x[1] === s)?.[0] || "";
  const has = (s, say) => sentences(s).some((x) => core(x)[0] === say);
  const drop = (s, say) => sentences(s).filter((x) => core(x)[0] !== say).join("").trim();
  // ready sentences one by one, and between them the reader's own words as they were written
  const parts = (s) => {
    const out = []; let own = "";
    const flush = () => { if (own.trim()) out.push({ text: own.trim() }); own = ""; };
    sentences(s).forEach((x) => { const [say, i] = core(x), fixed = phrase(say); if (!fixed) { own += x; return; } flush(); out.push({ text: x.trim(), say: fixed, time: i, english: fixed + (i < 0 ? "" : AFTER[i][1]) + (/\.\s*$/.test(x) ? "." : "") }); });
    flush(); return out;
  };
  const add = (s, say) => { const own = s.trim(); return own + (!own ? "" : /[.؟?!:،,;؛…]$/.test(own) ? " " : ". ") + say + "."; };

  /* The buttons under a field. A touch writes the sentence into the field, a second touch takes it out;
     whatever the reader wrote stays. "na7n-paint" asks the buttons to look at the field again. */
  const en = document.documentElement.lang === "en", at = en ? 1 : 0;
  const el = (tag, className, text) => { const e = document.createElement(tag); if (className) e.className = className; if (text) e.textContent = text; return e; };
  const enter = (field, text) => { field.value = text; field.dispatchEvent(new Event("input", { bubbles: true })); };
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
        enter(field, next);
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
  /* "When did it start?" One row for one sign, and a row with a name for each when there are more.
     A ready sentence keeps its time in the text. The time of the reader's own words is kept by get and set. */
  const when = (box, field, says, get, set) => {
    const title = el("b", "", en ? "When did it start?" : "متى بدأ؟"), rows = el("div", "nx-when-rows"); box.classList.add("nx-when"); box.append(title, rows);
    let shape = null, paints = [];
    const timeOf = (x) => { const s = sentences(field.value).find((y) => core(y)[0] === x[at]); return s ? core(s)[1] : -1; };
    const put = (x, i) => sentences(field.value).map((y) => core(y)[0] === x[at] ? /^\s*/.exec(y)[0] + x[at] + (i < 0 ? "" : AFTER[i][at]) + "." + /\s*$/.exec(y)[0] : y).join("");
    const paint = () => {
      const on = says.filter((x) => TIMED.has(x[0]) && has(field.value, x[at])), own = parts(field.value).some((p) => !p.say), none = has(field.value, TIMELESS[at]) && !own;
      // a time chosen before the sentence belongs to that sentence
      if (get() && (none || on.length && !own)) { const i = TIMES.findIndex((w) => w.includes(get())); set(""); const wait = on.filter((x) => timeOf(x) < 0); if (i >= 0 && wait.length) { wait.forEach((x) => { field.value = put(x, i); }); enter(field, field.value); return; } }
      const signs = [...on.map((x) => ({ name: x[at], now: () => timeOf(x), pick: (i) => enter(field, put(x, i)) })), ...(own || !on.length ? [{ name: en ? "What you wrote" : "ما كتبته بكلماتك", now: () => TIMES.findIndex((w) => w[at] === get()), pick: (i) => { set(i < 0 ? "" : TIMES[i][at]); paint(); } }] : [])];
      box.hidden = none; const next = signs.map((s) => s.name).join("|");
      if (next !== shape) {
        shape = next; rows.classList.toggle("is-many", signs.length > 1);
        paints = signs.map((s) => {
          const chips = el("div", "nx-chips"), name = el("span", "nx-when-name", s.name); chips.setAttribute("role", "group"); chips.setAttribute("aria-label", title.textContent + (signs.length > 1 ? " " + s.name : ""));
          chips.append(...TIMES.map((w, i) => { const b = el("button", "", w[at]); b.type = "button"; b.addEventListener("click", () => s.pick(s.now() === i ? -1 : i)); return b; }));
          return [signs.length > 1 ? [name, chips] : [chips], () => [...chips.children].forEach((b, i) => b.setAttribute("aria-pressed", String(s.now() === i)))];
        });
        rows.replaceChildren(...paints.flatMap(([nodes]) => nodes));
      }
      paints.forEach(([, p]) => p());
    };
    watch(field, paint); return box;
  };
  return { TIMES, AFTER, TIMED, parts, when, QUESTIONS, CHANGES, DAY, TAKING, PLACE_SAYS, LABS, KIDNEYS, GUIDES, PHRASES, PLACES, MEDICINES, isArabic, phrase, medicine, sentences, bare, has, ready, groups };
})();
