// Merges two copies of the same progress (this browser and the private copy saved for the owner),
// so practice done on two devices is never lost. Pure functions, shared by owner-sync.js and the tests.
import { cleanState, LOG_LIMIT } from "./learn-model.js";
import { migrateKey } from "./lesson-renames.js";
import { mergePractice } from "./practice-model.js";

export const SYNC_KEYS = ["tb-learn-v1", "tb-course-completed-v1", "tb-quiz-v1", "tb-concept-progress-v1", "tb-practice-v1"];

const isObj = (v) => v && typeof v === "object" && !Array.isArray(v);

// Daily-session state: keep every answer (log), the earliest first meeting of each lesson, and for each card
// the copy that was reviewed most recently (later due date, then higher box). `b` is this browser: its goal wins.
export function mergeLearn(a, b) {
  const x = cleanState(a), y = cleanState(b), out = cleanState(null);
  out.goal = y.goal;
  if (y.focus || x.focus) out.focus = y.focus || x.focus; // learning-path focus (kept by cleanState once PR 40 lands)
  for (const s of [x, y]) {
    for (const [k, d] of Object.entries(s.intro)) if (!out.intro[k] || d < out.intro[k]) out.intro[k] = d;
    for (const [k, c] of Object.entries(s.cards)) {
      const o = out.cards[k];
      if (!o || c.due > o.due || (c.due === o.due && c.box > o.box)) out.cards[k] = c;
    }
    for (const d of Object.keys(s.sessions)) out.sessions[d] = 1;
  }
  const seen = new Set();
  const log = [];
  for (const e of [...x.log, ...y.log]) {
    const id = JSON.stringify(e);
    if (!seen.has(id)) { seen.add(id); log.push(e); }
  }
  out.log = log.map((e, i) => [e, i]).sort((p, q) => (p[0][0] < q[0][0] ? -1 : p[0][0] > q[0][0] ? 1 : p[1] - q[1])).map((p) => p[0]).slice(-LOG_LIMIT);
  return out;
}

export function mergeKey(key, a, b) {
  if (a === undefined || a === null) return b;
  if (b === undefined || b === null) return a;
  if (key === "tb-learn-v1") return mergeLearn(a, b);
  if (key === "tb-course-completed-v1") return [...new Set([...(Array.isArray(a) ? a : []), ...(Array.isArray(b) ? b : [])].filter((s) => typeof s === "string"))];
  if (key === "tb-practice-v1") return mergePractice(a, b); // practice answers: the later save of each task wins
  return { ...(isObj(a) ? a : {}), ...(isObj(b) ? b : {}) }; // quiz answers, glossary marks: this browser wins per item
}

// Decide one key. `local`/`server` are parsed values (undefined = missing); `localChanged` = edited here since the
// last sync; `serverChanged` = another device saved since then.
export function resolveKey(key, local, server, localChanged, serverChanged) {
  // Progress saved under a lesson's old slug (before a split or rename) is moved to the new ones.
  const pick = () => {
    if (!localChanged) return server === undefined ? local : server;
    if (!serverChanged || server === undefined) return local;
    return mergeKey(key, server, local);
  };
  return migrateKey(key, pick());
}
