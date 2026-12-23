/* NA7N reading comfort: text size, night light and "listen" on every public page.
   Loaded in <head> so the reader's choice applies before the page is drawn.
   Only the two display choices are kept, on this device. No health data, no network. */
(() => {
  "use strict";
  const root = document.documentElement;
  const en = root.lang === "en";
  const t = (ar, english) => en ? english : ar;
  const KEY = "na7n-comfort";
  const SCALES = [1, 1.15, 1.32];
  const pref = { size: 0, night: false };
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || "{}");
    if (SCALES[saved.size]) pref.size = saved.size;
    pref.night = saved.night === true;
  } catch (_) { /* private mode: the choice lasts for this page only */ }
  const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(pref)); } catch (_) {} };
  root.classList.toggle("nx-night", pref.night);

  const slug = (location.pathname.split("/").pop() || "index.html").toLowerCase().replace(/-en\.html$|\.html$/g, "");
  // Personal, community and form pages are never read aloud automatically.
  const silent = new Set(["index", "", "account", "community", "community-topic", "community-create", "assessment", "q-slaq", "weekly-checkin", "tools", "today", "my-body", "my-visit", "learn", "video-library"]);

  const icons = {
    sound: "M4 9v6h4l5 4V5L8 9zM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11",
    moon: "M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z",
    pause: "M9 5v14M15 5v14", play: "M8 5l11 7-11 7z", stop: "M6 6h12v12H6z", next: en ? "M6 5l8 7-8 7zM18 5v14" : "M18 5l-8 7 8 7zM6 5v14"
  };
  const icon = (name) => {
    const ns = "http://www.w3.org/2000/svg", svg = document.createElementNS(ns, "svg"), path = document.createElementNS(ns, "path");
    svg.setAttribute("viewBox", "0 0 24 24"); svg.setAttribute("aria-hidden", "true"); svg.classList.add("nx-i");
    path.setAttribute("d", icons[name]); svg.append(path);
    return svg;
  };
  const button = (label, content, onClick, className) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = className || ""; b.setAttribute("aria-label", label); b.title = label;
    b.append(...content); b.addEventListener("click", onClick);
    return b;
  };

  /* ---------- text size: every element that holds text is enlarged from its own size ---------- */
  const touched = new Map();
  let observer = null, timer = 0;
  const holdsText = (el) => /^(INPUT|SELECT|TEXTAREA|BUTTON)$/.test(el.tagName) || [...el.childNodes].some((n) => n.nodeType === 3 && n.nodeValue.trim());
  const applySize = () => {
    observer?.disconnect();
    touched.forEach((before, el) => { if (before) el.style.setProperty("font-size", before); else el.style.removeProperty("font-size"); });
    touched.clear();
    const scale = SCALES[pref.size];
    if (scale > 1) {
      const list = [...document.body.querySelectorAll("main *, footer *, .na7n-breadcrumb *, .na7n-medical-status *")]
        .filter((el) => !el.closest("svg,script,style,.nx-bar") && holdsText(el))
        .map((el) => [el, parseFloat(getComputedStyle(el).fontSize), el.style.fontSize]);
      list.forEach(([el, px, before]) => { touched.set(el, before); el.style.setProperty("font-size", (px * scale).toFixed(1) + "px", "important"); });
      observer = observer || new MutationObserver(() => { clearTimeout(timer); timer = setTimeout(applySize, 60); });
      observer.observe(document.body, { childList: true, subtree: true });
    }
    root.dataset.nxSize = String(pref.size);
  };

  /* ---------- listening: reads what is visible, sentence by sentence ---------- */
  const synth = window.speechSynthesis;
  synth?.getVoices(); // iPhone and Chrome load the voices only after the first request
  const voices = () => synth ? synth.getVoices().filter((v) => new RegExp(en ? "^en([-_]|$)" : "^ar([-_]|$)", "i").test(v.lang)) : [];
  const bestVoice = () => {
    const score = (v) => (/natural|neural|premium|enhanced|high quality/i.test(v.name) ? 100 : 0) + (/^ar[-_](AE|SA)$/i.test(v.lang) ? 15 : 0) + (v.default ? 5 : 0) + (v.localService ? 2 : 0);
    return voices().sort((a, b) => score(b) - score(a))[0] || null;
  };
  const noVoice = t("لا يوجد صوت عربي على هذا الجهاز. يمكنك إضافته من إعدادات الجهاز: اللغة ثم تحويل النص إلى كلام.", "This device has no English voice. You can add one in the device settings under text-to-speech.");
  const pieces = (text) => (text.replace(/\s+/g, " ").match(/[^.!?؟؛…]+[.!?؟؛…]*/g) || []).flatMap((s) => {
    const out = []; let line = "";
    s.trim().split(" ").forEach((w) => { if ((line + " " + w).length > 170) { out.push(line); line = w; } else line = line ? line + " " + w : w; });
    if (line) out.push(line);
    return out;
  }).filter((s) => /[\p{L}\p{N}]/u.test(s));

  /* Shared small speaker, also used by the picture lessons. */
  const speaker = (() => {
    let run = 0;
    const stop = () => { run++; synth?.cancel(); };
    const say = (list, { onPiece, onEnd, onFail, from = 0 } = {}) => {
      stop();
      if (!synth) { onFail?.(t("هذا المتصفح لا يدعم القراءة الصوتية.", "This browser cannot read aloud.")); return; }
      const mine = run;
      const begin = () => {
        if (mine !== run) return;
        const voice = bestVoice();
        if (!voice && synth.getVoices().length) { onFail?.(noVoice); return; }
        const step = (i) => {
          if (mine !== run) return;
          if (i >= list.length) { onEnd?.(); return; }
          const u = new SpeechSynthesisUtterance(list[i].replace(/\bANA\b/g, t("إيه إن إيه", "A N A")).replace(/NA7N/g, t("نحن", "Nahnu")));
          u.lang = voice ? voice.lang : (en ? "en-GB" : "ar-SA"); if (voice) u.voice = voice; u.rate = 0.94;
          u.onend = () => step(i + 1);
          u.onerror = (e) => { if (mine === run && e.error !== "canceled" && e.error !== "interrupted") onFail?.(noVoice); };
          onPiece?.(i);
          synth.speak(u);
        };
        step(from);
      };
      if (synth.getVoices().length) begin(); else {
        // iPhone allows speech only when it starts inside the tap, so open it with a silent word and then wait for the voices.
        const open = new SpeechSynthesisUtterance(" "); open.volume = 0; synth.speak(open);
        setTimeout(begin, 450);
      }
    };
    window.addEventListener("pagehide", stop);
    return { say, stop, pieces };
  })();
  window.na7nSpeaker = speaker;

  const reader = () => {
    const main = document.querySelector("main") || document.body;
    const tags = "h1,h2,h3,h4,p,li,summary,dt,dd,figcaption,th,td,blockquote";
    const skip = "nav,form,.nx-bar,.nx-player,.na7n-context,.na7n-breadcrumb,.na7n-medical-status,[aria-hidden=true],[hidden],button,svg";
    let queue = [], at = 0, active = null, playing = false, player = null, status = null, toggle = null;
    const collect = () => {
      queue = [];
      [...main.querySelectorAll(tags)].forEach((el) => {
        if (el.closest(skip) || el.querySelector(tags) || !el.getClientRects().length) return;
        pieces(el.innerText || "").forEach((s) => queue.push([el, s]));
      });
    };
    const mark = (el) => { active?.classList.remove("nx-reading"); active = el; if (el) { el.classList.add("nx-reading"); const r = el.getBoundingClientRect(); if (r.top < 90 || r.bottom > innerHeight - 130) el.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); } };
    const paint = () => { toggle.replaceChildren(icon(playing ? "pause" : "play")); const l = playing ? t("إيقاف مؤقت", "Pause") : t("متابعة الاستماع", "Continue listening"); toggle.setAttribute("aria-label", l); toggle.title = l; };
    const go = () => {
      playing = true; paint(); status.textContent = t("أستمع الآن", "Listening");
      speaker.say(queue.map((q) => q[1]), {
        from: at,
        onPiece: (i) => { at = i; mark(queue[i][0]); },
        onEnd: close,
        onFail: (m) => { playing = false; paint(); mark(null); status.textContent = m; }
      });
    };
    const pause = () => { speaker.stop(); playing = false; paint(); status.textContent = t("متوقف مؤقتًا", "Paused"); };
    const close = () => { speaker.stop(); playing = false; mark(null); at = 0; player?.remove(); player = null; root.classList.remove("nx-listening"); };
    return () => {
      if (player) { close(); return; }
      collect(); if (!queue.length) return;
      const top = queue.findIndex(([el]) => el.getBoundingClientRect().bottom > 80); at = Math.max(0, top);
      player = document.createElement("div"); player.className = "nx-player"; player.setAttribute("role", "region"); player.setAttribute("aria-label", t("الاستماع إلى الصفحة", "Listen to this page"));
      toggle = button("", [], () => playing ? pause() : go(), "nx-player-main");
      const next = button(t("الفقرة التالية", "Next paragraph"), [icon("next")], () => { const el = queue[at]?.[0]; let i = at; while (i < queue.length && queue[i][0] === el) i++; if (i < queue.length) { at = i; go(); } else close(); });
      const end = button(t("إنهاء الاستماع", "Stop listening"), [icon("stop")], close);
      status = document.createElement("span"); status.setAttribute("role", "status");
      player.append(toggle, next, end, status);
      document.body.append(player); root.classList.add("nx-listening");
      go();
    };
  };

  /* ---------- the bar ---------- */
  const build = () => {
    if (document.querySelector(".nx-bar")) return;
    const bar = document.createElement("div");
    bar.className = "nx-bar"; bar.setAttribute("role", "group"); bar.setAttribute("aria-label", t("راحة القراءة", "Reading comfort"));
    if (synth && !silent.has(slug)) {
      const label = document.createElement("span"); label.textContent = t("استمع", "Listen");
      const listen = button(t("استمع إلى هذه الصفحة", "Listen to this page"), [icon("sound"), label], reader(), "nx-bar-listen");
      bar.append(listen);
    }
    const small = document.createElement("span"), large = document.createElement("span");
    small.textContent = t("ع", "A"); small.className = "nx-a-small"; large.textContent = t("ع", "A"); large.className = "nx-a-large";
    const down = button(t("تصغير الخط", "Smaller text"), [small], () => { pref.size = Math.max(0, pref.size - 1); keep(); sync(); applySize(); });
    const up = button(t("تكبير الخط", "Larger text"), [large], () => { pref.size = Math.min(SCALES.length - 1, pref.size + 1); keep(); sync(); applySize(); });
    const nightLabel = document.createElement("span"); nightLabel.textContent = t("إضاءة هادئة", "Night light"); nightLabel.className = "nx-bar-text";
    const night = button(t("إضاءة هادئة للعين", "Night light"), [icon("moon"), nightLabel], () => { pref.night = !pref.night; root.classList.toggle("nx-night", pref.night); keep(); sync(); });
    const sync = () => { down.disabled = pref.size === 0; up.disabled = pref.size === SCALES.length - 1; night.setAttribute("aria-pressed", String(pref.night)); };
    bar.append(down, up, night); sync();
    const header = document.querySelector("header.site-header");
    if (header) header.after(bar); else document.body.prepend(bar);
    if (pref.size) applySize();
    let w = innerWidth;
    addEventListener("resize", () => { if (pref.size && innerWidth !== w) { w = innerWidth; clearTimeout(timer); timer = setTimeout(applySize, 150); } });
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build); else build();
})();
