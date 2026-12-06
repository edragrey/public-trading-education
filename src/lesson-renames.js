// When a lesson is split or renamed, progress saved under the old lesson slug must keep working.
// RENAMES maps an old slug to: where its lesson ticks / first-meeting dates go ("to"), and where each old card
// (question) goes ("cards": old suffix -> new "<slug>#<suffix>"). Cards not listed are dropped.
// Everything here is idempotent, so it is safe to run on every page load and after every sync merge.
export const RENAMES = {
  "investing-vs-trading-and-etfs": {
    to: ["investing-vs-trading", "what-an-etf-is"], // finished the old lesson = finished both halves
    path: "investing-vs-trading", // lesson page quiz answers keyed by URL move here
    cards: {
      c0: "what-an-etf-is#c1",
      c1: "what-an-etf-is#c2",
      c2: "investing-vs-trading#c1",
      c3: "investing-vs-trading#c2",
      c4: "investing-vs-trading#c3",
    },
  },
};

const isObj = (v) => v && typeof v === "object" && !Array.isArray(v);
const mapCard = (id) => {
  if (typeof id !== "string") return id;
  const [slug, suffix] = id.split("#");
  const r = RENAMES[slug];
  return r ? r.cards[suffix] || null : id;
};

// "tb-course-completed-v1": array of finished lesson slugs.
export function migrateCompleted(list) {
  if (!Array.isArray(list)) return list;
  const out = [];
  for (const s of list) for (const n of RENAMES[s] ? RENAMES[s].to : [s]) if (!out.includes(n)) out.push(n);
  return out;
}

// "tb-learn-v1": intro dates, scheduled cards and the answer log.
export function migrateLearn(state) {
  if (!isObj(state)) return state;
  const out = { ...state };
  if (isObj(state.intro)) {
    out.intro = {};
    for (const [k, d] of Object.entries(state.intro)) for (const n of RENAMES[k] ? RENAMES[k].to : [k]) if (!out.intro[n] || d < out.intro[n]) out.intro[n] = d;
  }
  if (isObj(state.cards)) {
    out.cards = {};
    for (const [k, c] of Object.entries(state.cards)) {
      const n = mapCard(k);
      if (!n) continue;
      const o = out.cards[n];
      if (!o || (c && c.due > o.due) || (c && c.due === o.due && c.box > o.box)) out.cards[n] = c;
    }
  }
  if (Array.isArray(state.log)) {
    const seen = new Set();
    out.log = [];
    for (const e of state.log) {
      if (!Array.isArray(e)) { out.log.push(e); continue; }
      const id = mapCard(e[1]);
      if (!id) continue;
      const m = [e[0], id, ...e.slice(2)];
      const s = JSON.stringify(m);
      if (!seen.has(s)) { seen.add(s); out.log.push(m); }
    }
  }
  return out;
}

// "tb-quiz-v1": answers keyed by "<page path>#<n>".
export function migrateQuiz(answers) {
  if (!isObj(answers)) return answers;
  const out = {};
  for (const [k, v] of Object.entries(answers)) {
    let key = k;
    for (const [old, r] of Object.entries(RENAMES)) if (r.path) key = key.replace(`/start-here/${old}/`, `/start-here/${r.path}/`);
    if (!(key in out)) out[key] = v;
  }
  return out;
}

export function migrateKey(key, value) {
  if (value === undefined || value === null) return value;
  if (key === "tb-learn-v1") return migrateLearn(value);
  if (key === "tb-course-completed-v1") return migrateCompleted(value);
  if (key === "tb-quiz-v1") return migrateQuiz(value);
  return value;
}

// Rewrite this browser's saved progress in place (called once when a page loads).
export function migrateStorage(storage = globalThis.localStorage) {
  try {
    for (const key of ["tb-learn-v1", "tb-course-completed-v1", "tb-quiz-v1"]) {
      const raw = storage.getItem(key);
      if (raw === null) continue;
      const next = JSON.stringify(migrateKey(key, JSON.parse(raw)));
      if (next !== raw) storage.setItem(key, next);
    }
  } catch (e) {}
}
