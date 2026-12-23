/* Fixed English words for the visit card, so a doctor who does not read Arabic can use it.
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
  const PHRASES = [...TIMES, ...QUESTIONS, ["كما على العلبة", "As on the label"], ["إرهاق أكثر من السابق", "More tired than before"]];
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
  const phrase = (s) => PHRASES.find(([ar]) => ar === s.trim())?.[1] || "";
  // a name alone, or a name with only a number and "mg". Any other word ("stopped", "sometimes") means: do not translate
  const medicine = (s) => {
    const bare = plain(s).replace(/\s*[\d\u0660-\u0669.,٫]+\s*(?:ملغ|ملغم|مجم|ملجم|mg)?$/i, "").trim();
    return names.get(bare) || names.get(bare.replace(/^ال/, "")) || "";
  };
  return { TIMES, QUESTIONS, PLACES, MEDICINES, isArabic, phrase, medicine };
})();
