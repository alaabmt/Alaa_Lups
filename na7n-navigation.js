/* NA7N public navigation - Arabic first, progressive enhancement, no health data storage. */
(() => {
  "use strict";
  const lang = document.documentElement.lang === "en" ? "en" : "ar";
  const en = lang === "en";
  const home = en ? "index-en.html" : "index.html";
  const accountPage = en ? "account-en.html" : "account.html";
  const file = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  const slug = file.replace(/-en\.html$|\.html$/g, "");
  const isHome = file === "index.html" || file === "index-en.html" || file === "";
  const labels = {
    "about-lupus": ["افهم الذئبة", "Understand lupus"],
    "newly-diagnosed": ["شُخِّصت حديثًا", "Newly diagnosed"],
    symptoms: ["الأعراض والتغيرات الصحية", "Symptoms and changes"],
    treatment: ["فهم العلاج", "Understanding treatment"],
    appointment: ["الاستعداد للموعد", "Prepare for an appointment"],
    living: ["الحياة مع الذئبة", "Living with lupus"],
    pregnancy: ["الحمل والذئبة", "Pregnancy and lupus"],
    "diagnosis-tests": ["الفحوصات والتشخيص", "Diagnosis and tests"],
    kidneys: ["الكلى والذئبة", "Kidneys and lupus"],
    "skin-sun": ["الشمس والجلد", "Sun and skin"],
    fatigue: ["التعب والإرهاق", "Fatigue"],
    faq: ["الأسئلة الشائعة", "Frequently asked questions"],
    articles: ["اسأل وتعلّم", "Questions and learning"],
    "video-library": ["المكتبة المرئية", "Video library"],
    stories: ["قصص وتجارب المرضى", "Patient stories"],
    community: ["مجتمع نَحْنُ", "NA7N Community"],
    "community-topic": ["النقاش", "Discussion"],
    "community-create": ["ابدأ نقاشًا", "Start a discussion"],
    initiatives: ["مبادراتنا", "Our initiatives"],
    tools: ["أدوات المريض", "Patient tools"],
    assessment: ["متابعة صحتك", "Track your health"],
    governance: ["حوكمة المحتوى", "Governance"],
    about: ["عن نَحْنُ", "About NA7N"],
    today: ["اليوم", "Today"],
    learn: ["تعلّم بالصور", "Learn with pictures"],
    "my-body": ["جسمي", "My body"],
    "my-visit": ["موعدي", "My visit"],
    "uae-life": ["الشمس ورمضان في الإمارات", "Sun and Ramadan in the UAE"],
    family: ["الذئبة والعائلة", "Lupus and family"],
    "weekly-checkin": ["كيف كان أسبوعك؟", "How was your week?"],
    "heritage-nutrition": ["التراث والتغذية", "Heritage and nutrition"]
  };
  const t = (ar, english) => en ? english : ar;
  const page = labels[slug] ? labels[slug][en ? 1 : 0] : document.title.split("|")[0].trim();
  const local = (name) => name + (en ? "-en.html" : ".html");
  const createLink = (label, href, className) => {
    const a = document.createElement("a");
    a.href = href;
    a.textContent = label;
    if (className) a.className = className;
    return a;
  };
  const iconPaths = {
    home: "M4 11l8-7 8 7v9h-5v-6H9v6H4z",
    today: "M12 4v2M5.6 6.6l1.4 1.4M18.4 6.6L17 8M3 14h2M19 14h2M7.5 16a4.5 4.5 0 0 1 9 0M3 19h18",
    learn: "M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14",
    "my-body": "M12 3a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM5 11h14M12 11v5M12 16l-4 5M12 16l4 5M12 8v3",
    "my-visit": "M5 5h14v16H5zM8 3v4M16 3v4M8 12h8M8 16h5",
    menu: "M4 7h16M4 12h16M4 17h16"
  };
  const svgIcon = name => {
    const ns = "http://www.w3.org/2000/svg", svg = document.createElementNS(ns, "svg"), path = document.createElementNS(ns, "path");
    svg.setAttribute("viewBox", "0 0 24 24"); svg.setAttribute("aria-hidden", "true"); svg.classList.add("nx-i");
    path.setAttribute("d", iconPaths[name]); svg.append(path);
    return svg;
  };
  const doctorPortalHref = en ? "doctor-review-en.html" : "doctor-review.html";
  const doctorPortalLabel = t("مراجعة الأطباء", "Doctor review");
  const isDoctorOrAdmin = async (user) => {
    if (!user || !window.na7nSupabase) return false;
    const [staff, reviewer] = await Promise.all([
      window.na7nSupabase.from("na7n_medical_review_staff").select("user_id,is_active").eq("user_id", user.id).maybeSingle(),
      window.na7nSupabase.from("na7n_medical_reviewers").select("user_id,is_active,nomination_approved_at").eq("user_id", user.id).maybeSingle()
    ]);
    return !!staff.data?.is_active || !!(reviewer.data?.is_active && reviewer.data?.nomination_approved_at);
  };
  const syncDoctorPortal = async (user) => {
    const visible = await isDoctorOrAdmin(user);
    document.querySelectorAll(".na7n-doctor-portal").forEach(link => { link.hidden = !visible; });
  };

  // Standard header on every public page. The original HTML is still a no-JS fallback.
  // Account pages previously had no global header, so create one for consistent wayfinding.
  if (slug === "account" && !document.querySelector("header.site-header")) {
    const accountHeader = document.createElement("header");
    accountHeader.className = "site-header";
    document.body.prepend(accountHeader);
  }
  const header = document.querySelector("header.site-header");
  if (header) {
    // Five everyday doors stay visible. Every other page is one tap away under "More".
    const primary = [["today"], ["learn", t("تعلّم", "Learn")], ["my-body"], ["my-visit"], ["stories", t("قصصنا", "Stories")]];
    const more = [
      [t("أدلة الذئبة", "Lupus guides"), ["about-lupus", "newly-diagnosed", "symptoms", "diagnosis-tests", "treatment", "kidneys", "skin-sun", "pregnancy", "faq"]],
      [t("حياتي اليومية", "My daily life"), en ? ["living", "uae-life", "family", "heritage-nutrition"] : ["living", "fatigue", "uae-life", "family", "heritage-nutrition"]],
      [t("المتابعة والأدوات", "Follow-up and tools"), ["assessment", "tools", "appointment"]],
      [t("شاهد وشارك", "Watch and share"), ["video-library", "articles", "community", "initiatives"]],
      [t("عن نَحْنُ", "About NA7N"), ["about", "governance"]]
    ];
    header.classList.add("nx-header");
    const shell = document.createElement("div");
    shell.className = "na7n-header-brand";
    const brand = createLink("", home, "na7n-header-logo");
    brand.setAttribute("aria-label", t("نَحْنُ | الذئبة، الصفحة الرئيسية", "NA7N | Lupus, home page"));
    const image = document.createElement("img");
    image.src = "na7n-logo-mark.svg";
    image.alt = "";
    image.width = 42;
    image.height = 42;
    brand.append(image);
    const name = document.createElement("span");
    name.textContent = t("نَحْنُ | الذئبة", "NA7N | Lupus");
    brand.append(name);
    shell.append(brand);
    const siblingFile = slug + (en ? ".html" : "-en.html");
    // Pages without a one-to-one English translation must never link to a 404.
    // These fallbacks are related pages, not claims of an exact translation.
    const englishFallbacks = {
      fatigue: "living-en.html",
      "q-slaq": "assessment-en.html",

      doctors: "about-en.html",
      "doctor-template": "about-en.html",
      "article-template": "articles-en.html",
      "admin-preview": "index-en.html"
    };
    const usingRelatedEnglish = !en && Object.prototype.hasOwnProperty.call(englishFallbacks, slug);
    const cross = isHome ? (en ? "index.html" : "index-en.html") :
      (usingRelatedEnglish ? englishFallbacks[slug] : siblingFile);
    const switcher = createLink(en ? "العربية" : "English", cross, "na7n-lang-switch");
    switcher.lang = en ? "ar" : "en";
    switcher.dir = en ? "rtl" : "ltr";
    switcher.setAttribute("aria-label", en ? "العربية" : "Switch to English");
    if (usingRelatedEnglish) {
      switcher.setAttribute("aria-label", "English: related information (not an exact translation of this page)");
      switcher.title = "Related English page; this page has no direct English translation.";
    }
    shell.append(switcher);
    const accountShortcut = createLink(t("حسابي", "My Account"), accountPage, "na7n-account-shortcut account-link");
    accountShortcut.setAttribute("aria-label", t("الذهاب إلى حسابي", "Open My Account"));
    if (slug === "account") accountShortcut.setAttribute("aria-current", "page");
    shell.append(accountShortcut);
    const portalShortcut = createLink(doctorPortalLabel, doctorPortalHref, "na7n-doctor-portal");
    portalShortcut.hidden = true;
    portalShortcut.setAttribute("aria-label", t("بوابة مراجعة الأطباء", "Doctor review portal"));
    shell.append(portalShortcut);
    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "nx-menu-toggle";
    toggle.setAttribute("aria-controls", "nx-more");
    toggle.setAttribute("aria-expanded", "false");
    toggle.append(svgIcon("menu"));
    const toggleText = document.createElement("span");
    toggleText.textContent = t("المزيد", "More");
    toggle.append(toggleText);
    const row = document.createElement("div");
    row.className = "nx-nav";
    row.setAttribute("role", "navigation");
    row.setAttribute("aria-label", t("القائمة الرئيسية", "Main navigation"));
    const navLink = (key, text) => {
      const a = createLink(text || labels[key][en ? 1 : 0], local(key));
      if (slug === key) a.setAttribute("aria-current", "page");
      return a;
    };
    primary.forEach(([key, text]) => row.append(navLink(key, text)));
    const panel = document.createElement("div");
    panel.id = "nx-more";
    panel.className = "nx-more";
    panel.hidden = true;
    panel.setAttribute("role", "navigation");
    panel.setAttribute("aria-label", t("جميع الصفحات", "All pages"));
    more.forEach(([title, keys]) => {
      const group = document.createElement("div");
      group.className = "nx-more-group";
      const heading = document.createElement("strong");
      heading.textContent = title;
      group.append(heading);
      keys.forEach(key => group.append(navLink(key)));
      panel.append(group);
    });
    const portalMenuLink = createLink(doctorPortalLabel, doctorPortalHref, "na7n-doctor-portal");
    portalMenuLink.hidden = true;
    panel.lastElementChild.append(portalMenuLink);
    const setMenu = open => {
      panel.hidden = !open;
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? t("إغلاق قائمة جميع الصفحات", "Close all pages menu") : t("المزيد: جميع الصفحات", "More: all pages"));
    };
    setMenu(false);
    toggle.addEventListener("click", () => setMenu(panel.hidden));
    panel.addEventListener("click", event => { if (event.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && !panel.hidden) { setMenu(false); toggle.focus(); }
    });
    document.addEventListener("pointerdown", event => {
      if (!panel.hidden && !header.contains(event.target)) setMenu(false);
    });
    header.replaceChildren(shell, row, toggle, panel);
    const authClient = window.na7nSupabase;
    if (authClient) {
      authClient.auth.getSession().then(({ data }) => syncDoctorPortal(data?.session?.user || null));
      authClient.auth.onAuthStateChange((_event, session) => syncDoctorPortal(session?.user || null));
    }
  }

  // Breadcrumb is a stable location cue even on a page opened from an external link.
  const main = document.querySelector("main");
  const appPage = ["today", "learn", "my-body", "my-visit"].includes(slug);
  if (main && !isHome && !appPage) {
    const crumb = document.createElement("nav");
    crumb.className = "na7n-breadcrumb";
    crumb.setAttribute("aria-label", t("مسار التصفح", "Breadcrumb"));
    crumb.append(createLink(t("الرئيسية", "Home"), home + "#needs"));
    const sep = document.createElement("span");
    sep.textContent = "‹";
    sep.setAttribute("aria-hidden", "true");
    crumb.append(sep);
    const current = document.createElement("span");
    current.textContent = page;
    current.setAttribute("aria-current", "page");
    crumb.append(current);
    main.before(crumb);

    // Suggestions are navigational, not medical recommendations or individualized advice.
    const related = {
      "newly-diagnosed": ["about-lupus", "appointment"],
      "about-lupus": ["treatment", "symptoms"],
      treatment: ["appointment", "tools"],
      symptoms: ["appointment", "tools"],
      appointment: ["tools", "treatment"],
      living: ["fatigue", "tools"],
      fatigue: ["living", "appointment"],
      pregnancy: ["appointment", "treatment"],
      "diagnosis-tests": ["about-lupus", "appointment"],
      kidneys: ["appointment", "treatment"],
      "skin-sun": ["living", "appointment"],
      stories: ["community", "living"],
      community: ["stories", "living"],
      "community-topic": ["community", "living"],
      "community-create": ["community", "stories"],
      initiatives: ["stories", "articles"],
      tools: ["appointment", "assessment"],
      assessment: ["appointment", "tools"],
      articles: ["faq", "about-lupus"],
      "video-library": ["about-lupus", "articles"],
      faq: ["about-lupus", "appointment"],
      about: ["about-lupus", "stories"],
      "uae-life": ["skin-sun", "my-visit"],
      family: ["stories", "about-lupus"]
    };
    const section = document.createElement("section");
    section.className = "na7n-context";
    section.setAttribute("aria-label", t("خيارات المتابعة", "Continue exploring"));
    const heading = document.createElement("h2");
    heading.textContent = t("إلى أين بعد ذلك؟", "Where next?");
    section.append(heading);
    const p = document.createElement("p");
    p.textContent = t("اختر ما يناسبك، أو ارجع إلى جميع الخيارات. لا يوجد ترتيب إلزامي للتصفح.", "Choose what matters to you, or return to all options. There is no required reading order.");
    section.append(p);
    const actions = document.createElement("div");
    actions.className = "na7n-context-actions";
    actions.append(createLink(t("العودة إلى احتياجاتي", "Back to my options"), home + "#needs", "na7n-return-link"));
    (related[slug] || ["about-lupus", "tools"]).filter(k => !en || k !== "fatigue").forEach(k => {
      if (labels[k]) actions.append(createLink(labels[k][en ? 1 : 0], local(k)));
    });
    section.append(actions);

    // Optional four-step route, enabled on the starting page or by an explicit URL parameter.
    const steps = ["newly-diagnosed", "about-lupus", "treatment", "appointment"];
    const stepIndex = steps.indexOf(slug);
    const inPageLearning = ["newly-diagnosed", "symptoms", "treatment", "appointment", "living", "pregnancy"].includes(slug);
    const inJourney = !inPageLearning && (stepIndex === 0 || (stepIndex >= 0 && new URLSearchParams(location.search).get("journey") === "start"));
    if (inJourney) {
      const route = document.createElement("nav");
      route.className = "na7n-guided-path";
      route.id = "na7n-guided-path";
      route.setAttribute("aria-label", t("مسار تعليمي اختياري", "Optional learning path"));
      const pathIntro = document.createElement("aside");
      pathIntro.className = "na7n-journey-intro";
      const pathText = document.createElement("span");
      pathText.textContent = t("مسار تعليمي اختياري", "Optional learning path") + " · " + t("الخطوة ", "Step ") + (stepIndex + 1) + t(" من 4", " of 4");
      pathIntro.append(pathText);
      pathIntro.append(createLink(t("السابق والتالي ↓", "Previous / Next ↓"), "#na7n-guided-path"));
      main.before(pathIntro);
      const label = document.createElement("p");
      label.className = "na7n-guided-label";
      label.textContent = t("مسار تعليمي اختياري", "Optional learning path") + " · " + t("الخطوة ", "Step ") + (stepIndex + 1) + t(" من 4", " of 4");
      route.append(label);
      const meter = document.createElement("div");
      meter.className = "na7n-guided-meter";
      meter.setAttribute("role", "progressbar");
      meter.setAttribute("aria-label", t("تقدم المسار", "Path progress"));
      meter.setAttribute("aria-valuemin", "0");
      meter.setAttribute("aria-valuemax", "4");
      meter.setAttribute("aria-valuenow", String(stepIndex + 1));
      for (let i = 0; i < 4; i++) { const bar = document.createElement("span"); if (i <= stepIndex) bar.className = "complete"; meter.append(bar); }
      route.append(meter);
      const nav = document.createElement("div");
      nav.className = "na7n-path-actions";
      if (stepIndex > 0) nav.append(createLink(t("الخطوة السابقة", "Previous step"), local(steps[stepIndex - 1]) + "?journey=start"));
      if (stepIndex < 3) nav.append(createLink(t("الخطوة التالية", "Next step") + ": " + labels[steps[stepIndex + 1]][en ? 1 : 0], local(steps[stepIndex + 1]) + "?journey=start", "na7n-path-next"));
      else nav.append(createLink(t("استكشف الخيارات الأخرى", "Explore other options"), home + "#needs", "na7n-path-next"));
      route.append(nav);
      section.prepend(route);
    }
    if (!inPageLearning) main.append(section);
  }

  // Always-available mobile hub; no account, tracking or local storage required.
  const bottom = document.createElement("nav");
  bottom.className = "na7n-bottom-nav";
  bottom.setAttribute("aria-label", t("التنقل السريع", "Quick navigation"));
  [["home", t("الرئيسية", "Home"), home], ["today"], ["learn", t("تعلّم", "Learn")], ["my-body"], ["my-visit"]].forEach(([key, text, href]) => {
    const a = createLink("", href || local(key));
    const label = document.createElement("span");
    label.textContent = text || labels[key][en ? 1 : 0];
    a.append(svgIcon(key), label);
    if (key === "home" ? isHome : slug === key) a.setAttribute("aria-current", "page");
    bottom.append(a);
  });
  document.body.append(bottom);
})();
