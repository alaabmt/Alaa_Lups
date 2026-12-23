/* The visit card notes. They stay in this browser tab and disappear when it closes.
   Only if the reader asks for it are they kept on this device. Nothing is ever sent. */
window.na7nNotes = (() => {
  "use strict";
  const KEY = "na7n-visit-card";
  const empty = () => ({ change: { what: "", since: "", effect: "" }, notes: [], medicines: [], questions: [] });
  const read = (store) => { try { return JSON.parse(store.getItem(KEY) || "null"); } catch (_) { return null; } };
  const kept = () => { try { return localStorage.getItem(KEY) !== null; } catch (_) { return false; } };
  const text = (v, most = 400) => typeof v === "string" ? v.slice(0, most) : "";
  // joints chosen on the body picture: known places only, each with p (pain), w (swelling), s (stiffness) and the number of its time
  const JOINT = /^(?:(?:shoulder|elbow|wrist|hip|knee|ankle|foot)|f1-[12]|f[2-5]-[123])-[rl]$/;
  const joints = (v) => v && typeof v === "object" ? Object.fromEntries(Object.entries(v).filter(([k, f]) => JOINT.test(k) && /^p?w?s?[0-3]?$/.test(f))) : {};
  // morning stiffness: the number of a step on the slider, kept only when the reader chose one
  const morning = (v) => Number.isInteger(v) && v >= 0 && v <= 10 ? { morning: v } : {};
  const list = (v, map) => Array.isArray(v) ? v.slice(0, 30).map(map) : [];
  const get = () => {
    const d = read(sessionStorage) || (kept() ? read(localStorage) : null) || {};
    return {
      change: { what: text(d.change?.what), since: text(d.change?.since), effect: text(d.change?.effect, 900) },
      notes: list(d.notes, (n) => ({ id: text(n?.id), place: text(n?.place), seen: text(n?.seen, 2400), since: text(n?.since), marks: joints(n?.marks), ...morning(n?.morning) })),
      medicines: list(d.medicines, (m) => ({ name: text(m?.name), how: text(m?.how) })),
      questions: list(d.questions, (q) => text(q))
    };
  };
  const set = (data) => {
    const value = JSON.stringify(data);
    try { sessionStorage.setItem(KEY, value); } catch (_) { return false; }
    if (kept()) { try { localStorage.setItem(KEY, value); } catch (_) {} }
    return true;
  };
  const keep = (on) => {
    try { if (on) localStorage.setItem(KEY, JSON.stringify(get())); else localStorage.removeItem(KEY); return true; } catch (_) { return false; }
  };
  const clear = () => { try { sessionStorage.removeItem(KEY); } catch (_) {} try { localStorage.removeItem(KEY); } catch (_) {} };
  const filled = (d = get()) => !!(d.change.what || d.change.effect || d.notes.length || d.medicines.length || d.questions.length);
  const addQuestion = (q) => { const d = get(); if (!d.questions.includes(q)) d.questions.push(q); return set(d); };
  return { get, set, keep, kept, clear, filled, empty, addQuestion };
})();
