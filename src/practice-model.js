// Practice tasks: saved answers, merging two copies, and the small sums some tasks show.
// Pure functions, shared by practice.js (browser), progress-merge.js (sync with the private copy) and the tests.
// Saved under the browser key "tb-practice-v1": { [taskId]: { v: { field: value }, at, due?, reviewed? } }
export const PRACTICE_KEY = "tb-practice-v1";
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const ID = /^[a-z0-9][a-z0-9-]{0,63}$/;
const MAX_TEXT = 2000;

export function cleanPractice(raw) {
  const out = {};
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return out;
  for (const [id, e] of Object.entries(raw)) {
    if (!ID.test(id) || !e || typeof e !== "object" || !DATE.test(String(e.at || ""))) continue;
    const v = {};
    for (const [k, val] of Object.entries(e.v && typeof e.v === "object" ? e.v : {})) {
      if (!ID.test(k.replace(/_/g, "-"))) continue;
      if (typeof val === "number" && Number.isFinite(val)) v[k] = val;
      else if (typeof val === "string") v[k] = val.slice(0, MAX_TEXT);
    }
    const entry = { v, at: e.at };
    if (DATE.test(String(e.due || ""))) entry.due = e.due;
    if (DATE.test(String(e.reviewed || ""))) entry.reviewed = e.reviewed;
    out[id] = entry;
  }
  return out;
}

// Two copies of the same answers (this browser and the private copy): for each task the more recently saved one
// wins; a review mark is kept when both copies are the same save. Nothing is ever dropped silently.
export function mergePractice(a, b) {
  const x = cleanPractice(a), y = cleanPractice(b), out = {};
  for (const id of new Set([...Object.keys(x), ...Object.keys(y)])) {
    const p = x[id], q = y[id];
    if (!p || !q) { out[id] = p || q; continue; }
    const win = q.at >= p.at ? q : p, lose = win === q ? p : q;
    out[id] = { ...win };
    if (win.at === lose.at && lose.reviewed && (!win.reviewed || lose.reviewed > win.reviewed)) out[id].reviewed = lose.reviewed;
  }
  return out;
}

export function addDays(date, n) {
  const d = new Date(`${date}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

// The sums some tasks show under the form. Returns { ok:false, why } or { ok:true, ... }.
export function compute(calc, v) {
  const n = (k) => (v[k] === "" || v[k] === undefined || v[k] === null ? NaN : Number(v[k]));
  if (calc === "position-size") {
    const account = n("account"), risk = n("risk"), entry = n("entry"), stop = n("stop");
    if (![account, risk, entry, stop].every(Number.isFinite) || account <= 0 || risk <= 0 || risk > 100 || entry <= 0 || stop <= 0) return { ok: false, why: "fill" };
    if (stop >= entry) return { ok: false, why: "stop" };
    const loss = account * risk / 100, dist = (entry - stop) / entry, size = loss / dist;
    return { ok: true, loss, dist: dist * 100, size, units: size / entry, tooBig: size > account };
  }
  if (calc === "risk-amount") {
    const account = n("account"), pct = n("pct");
    if (![account, pct].every(Number.isFinite) || account <= 0 || pct <= 0 || pct > 100) return { ok: false, why: "fill" };
    return { ok: true, loss: account * pct / 100 };
  }
  return { ok: false, why: "none" };
}
