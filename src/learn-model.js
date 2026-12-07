// Daily learning session: pure logic, shared by the browser (learn.js) and the tests.
// State lives in the browser for now (localStorage "tb-learn-v1"); see docs/learning-sessions.md.
//
// Ideas:
// - A card is one question. Its id is "<lesson-slug>#c<n>" (Check yourself) or "<lesson-slug>#m<n>" (quick check).
//   Scenario ids are "s:<scenario-id>". Module checkpoint questions are "q:<module>#<n>".
// - "Try it" tasks are log entries only: [day, "t:<module>", 1 = done | 0 = not now]. Ids with a prefix ("x:") never
//   count toward a lesson. Everything is derived from intro/cards/log, so a merged copy from another device keeps it.
// - Spacing: a right answer moves a card up one box and pushes it further out; a wrong one sends it back to box 0.
// - Mastery comes only from answers: a lesson is mastered after right answers on at least two different days,
//   with the most recent answer right. Opening or ticking a lesson only makes it "in progress".

export const STATE_KEY = "tb-learn-v1";
export const INTERVALS = [1, 2, 4, 8, 16, 32]; // days until a card comes back, by box
export const REVIEWS_PER_SESSION = 4;
export const DEFAULT_GOAL = 4; // sessions a week; soft, the learner can change it
export const LOG_LIMIT = 4000;
export const REFRESH_AFTER = 3; // a mastered lesson whose card is this many days overdue shows "needs a refresh"
export const CHECK_MAX = 10; // questions in one "Check what I know" round
export const TRY_AGAIN_DAYS = 7; // a skipped "Try it" comes back after this many days

export const emptyState = () => ({ v: 1, goal: DEFAULT_GOAL, focus: "", intro: {}, cards: {}, log: [], sessions: {} });

export function cleanState(raw) {
  const s = emptyState();
  if (!raw || typeof raw !== "object") return s;
  const goal = Number(raw.goal);
  if (Number.isInteger(goal) && goal >= 1 && goal <= 7) s.goal = goal;
  if (typeof raw.focus === "string" && /^[a-z0-9-]{1,40}$/.test(raw.focus)) s.focus = raw.focus;
  const isDay = (d) => typeof d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d);
  for (const [k, d] of Object.entries(raw.intro || {})) if (isDay(d)) s.intro[k] = d;
  for (const [k, c] of Object.entries(raw.cards || {})) {
    if (!c || typeof c !== "object" || !isDay(c.due)) continue;
    s.cards[k] = { box: Math.max(0, Math.min(INTERVALS.length - 1, Number(c.box) || 0)), due: c.due };
  }
  if (Array.isArray(raw.log)) s.log = raw.log.filter((e) => Array.isArray(e) && isDay(e[0]) && typeof e[1] === "string" && (e[2] === 0 || e[2] === 1)).slice(-LOG_LIMIT);
  for (const [d, v] of Object.entries(raw.sessions || {})) if (isDay(d) && v) s.sessions[d] = 1;
  return s;
}

// Local calendar days as "YYYY-MM-DD".
export const dayOf = (date = new Date()) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
export const addDays = (day, n) => { const [y, m, d] = day.split("-").map(Number); return dayOf(new Date(y, m - 1, d + n)); };
export const weekDays = (day) => { // Monday to Sunday of the week that holds `day`
  const [y, m, d] = day.split("-").map(Number);
  const back = (new Date(y, m - 1, d).getDay() + 6) % 7;
  return Array.from({ length: 7 }, (_, i) => addDays(day, i - back));
};

export const lessonOfCard = (id) => (/^[a-z]:/.test(id) ? null : id.split("#")[0]);
export const moduleOfCard = (id) => (id.startsWith("q:") ? id.slice(2).split("#")[0] : null);

export function answer(state, id, right, today) {
  const prev = state.cards[id] || { box: 0 };
  const box = right ? Math.min(prev.box + (state.cards[id] ? 1 : 0), INTERVALS.length - 1) : 0;
  state.cards[id] = { box, due: addDays(today, INTERVALS[box]) };
  state.log.push([today, id, right ? 1 : 0]);
  if (state.log.length > LOG_LIMIT) state.log.splice(0, state.log.length - LOG_LIMIT);
  return state;
}

// Per lesson: answers, distinct days with a right answer, last result.
export function lessonStats(state) {
  const by = {};
  for (const [day, id, r] of state.log) {
    const slug = lessonOfCard(id);
    if (!slug) continue;
    const x = (by[slug] ||= { right: 0, wrong: 0, rightDays: new Set(), last: null, lastDay: null, recentWrong: 0 });
    if (r) { x.right++; x.rightDays.add(day); } else x.wrong++;
    x.last = r; x.lastDay = day;
  }
  return by;
}

// "mastered" | "progress" | "new"  (lessons without questions can be "progress" at most)
export function lessonStatus(slug, state, stats, done = new Set()) {
  const x = stats[slug];
  if (x && x.rightDays.size >= 2 && x.last === 1) return "mastered";
  if (x || state.intro[slug] || done.has(slug)) return "progress";
  return "new";
}

// A mastered lesson whose questions are well overdue: shown lighter on the map, never demoted. One right answer
// pushes the card out again and the mark goes away.
export function needsRefresh(lesson, state, stats, today, done = new Set()) {
  if (lessonStatus(lesson.slug, state, stats, done) !== "mastered") return false;
  const limit = addDays(today, -REFRESH_AFTER);
  return lesson.cards.some((c) => state.cards[c.id] && state.cards[c.id].due < limit);
}

// A lesson is "met" once introduced, ticked, or answered.
export const isMet = (slug, state, stats, done = new Set()) => Boolean(state.intro[slug] || done.has(slug) || stats[slug]);

// Module checkpoint: its questions join the review pool once every lesson with questions in the module is met.
// "Checked" = every checkpoint question answered right at least once (no score is kept).
export function checkpointOpen(module, lessons, state, stats, done = new Set()) {
  const ls = lessons.filter((l) => l.module === module.slug && l.cards.length);
  return Boolean(module.quiz?.length) && ls.length > 0 && ls.every((l) => isMet(l.slug, state, stats, done));
}
export function checkpointDone(module, state) {
  if (!module.quiz?.length) return false;
  const right = new Set(state.log.filter((e) => e[2] === 1 && e[1].startsWith("q:" + module.slug + "#")).map((e) => e[1]));
  return module.quiz.every((c) => right.has(c.id));
}

// "Check what I know": one question for each not-yet-met lesson of a module (quick-check first), at most CHECK_MAX.
export function buildCheck(module, lessons, state, done = new Set()) {
  const stats = lessonStats(state);
  return lessons.filter((l) => l.module === module.slug && l.cards.length && !isMet(l.slug, state, stats, done))
    .slice(0, CHECK_MAX)
    .map((l) => ({ ...(l.cards.find((c) => c.type === "mc") || l.cards[0]), lesson: l }));
}
// A right answer in "Check what I know" counts as meeting the lesson: it joins the reviews instead of coming up new.
export function checkAnswer(state, card, right, today) {
  answer(state, card.id, right, today);
  if (right && card.lesson && !state.intro[card.lesson.slug]) state.intro[card.lesson.slug] = today;
  return state;
}

// "Try it": one optional practical task per module, offered once all its lessons are met.
export function tryState(module, state) {
  let last = null;
  for (const e of state.log) if (e[1] === "t:" + module) last = e;
  return last ? { done: last[2] === 1, day: last[0] } : null;
}
export function markTry(state, module, done, today) {
  state.log.push([today, "t:" + module, done ? 1 : 0]);
  if (state.log.length > LOG_LIMIT) state.log.splice(0, state.log.length - LOG_LIMIT);
  return state;
}
export function nextTry(modules, lessons, tryIt, state, stats, today, done = new Set()) {
  for (const m of modules) {
    if (!tryIt[m.slug]) continue;
    const ls = lessons.filter((l) => l.module === m.slug);
    if (!ls.length || !ls.every((l) => isMet(l.slug, state, stats, done))) continue;
    const t = tryState(m.slug, state);
    if (t && (t.done || t.day > addDays(today, -TRY_AGAIN_DAYS))) continue;
    return { module: m, ...tryIt[m.slug] };
  }
  return null;
}

// Lessons whose questions you're getting wrong: last answer wrong, or more wrong than right.
export function weakSpots(state, stats, lessons, limit = 6) {
  const bySlug = Object.fromEntries(lessons.map((l) => [l.slug, l]));
  const out = Object.entries(stats)
    .filter(([slug, x]) => bySlug[slug] && (x.last === 0 || x.wrong > x.right))
    .sort((a, b) => String(b[1].lastDay).localeCompare(String(a[1].lastDay)) || (b[1].wrong - a[1].wrong))
    .map(([slug, x]) => ({ lesson: bySlug[slug], right: x.right, wrong: x.wrong }));
  return out.slice(0, limit);
}

export function weakScenarios(state, scenarios) {
  const last = {};
  for (const [, id, r] of state.log) if (id.startsWith("s:")) last[id.slice(2)] = r;
  return scenarios.filter((s) => last[s.id] === 0);
}

// The next lesson to introduce: first lesson in course order not ticked, not introduced and not mastered.
// With a focus chosen, the focus lessons come first (in the focus's order); the course order is unchanged after that.
export function nextLesson(lessons, state, stats, done = new Set(), focusLessons = []) {
  const open = (l) => l && !done.has(l.slug) && !state.intro[l.slug] && lessonStatus(l.slug, state, stats, done) !== "mastered";
  const bySlug = Object.fromEntries(lessons.map((l) => [l.slug, l]));
  for (const slug of focusLessons) if (open(bySlug[slug])) return bySlug[slug];
  return lessons.find(open) || null;
}

// Build today's session. Returns { idea, reviews, scenario }.
// Never more than REVIEWS_PER_SESSION reviews, however many are due after a break: the rest wait quietly, and the
// page never shows how many are waiting. Last answer wrong comes first, then the longest overdue.
export function buildSession({ lessons, scenarios, state, today, done = new Set(), extra = false, modules = [], focusLessons = [], tryIt = {} }) {
  const stats = lessonStats(state);
  const idea = extra ? null : nextLesson(lessons, state, stats, done, focusLessons);
  const ideaIndex = idea ? lessons.indexOf(idea) : lessons.length;

  // Lessons you have met: introduced before today, ticked as done, or earlier in the course than today's new idea
  // and already started. Their cards are fair game for review.
  const met = lessons.filter((l) => (state.intro[l.slug] && state.intro[l.slug] < today) || done.has(l.slug) || stats[l.slug]);
  const metSet = new Set(met.map((l) => l.slug));
  const order = Object.fromEntries(lessons.map((l, i) => [l.slug, i]));

  // Module checkpoints that are open join the pool as one more "lesson" each, placed after the module's lessons.
  const groups = met.map((l) => ({ l, cards: l.cards }));
  for (const m of modules) {
    if (!checkpointOpen(m, lessons, state, stats, done)) continue;
    const key = "q:" + m.slug;
    const lastIdx = Math.max(...lessons.map((l, i) => (l.module === m.slug ? i : -1)));
    order[key] = lastIdx + 0.5;
    groups.push({ l: { slug: key, title: m.title, url: m.url, module: m.slug, checkpoint: true }, cards: m.quiz });
  }

  const seenDue = [];
  const unseen = [];
  for (const { l, cards } of groups) {
    for (const c of cards) {
      const st = state.cards[c.id];
      if (st) { if (st.due <= today || extra) seenDue.push({ c, l, st }); }
      else unseen.push({ c, l });
    }
  }
  const lastWrong = {};
  for (const [, id, r] of state.log) lastWrong[id] = r === 0;
  // Last answer wrong first, then oldest due, then lower box.
  seenDue.sort((a, b) => (lastWrong[b.c.id] ? 1 : 0) - (lastWrong[a.c.id] ? 1 : 0) || a.st.due.localeCompare(b.st.due) || a.st.box - b.st.box || order[a.l.slug] - order[b.l.slug]);
  // Unseen: spread across lessons (first unseen card of each lesson, in course order), then the rest.
  const firsts = [];
  const rest = [];
  const taken = new Set();
  for (const u of unseen.sort((a, b) => order[a.l.slug] - order[b.l.slug])) (taken.has(u.l.slug) ? rest : (taken.add(u.l.slug), firsts)).push(u);
  const pool = [...seenDue, ...firsts, ...rest];

  const reviews = [];
  const usedLessons = new Set();
  let checkpoints = 0;
  for (const pass of [0, 1]) {
    for (const p of pool) {
      if (reviews.length >= REVIEWS_PER_SESSION) break;
      if (reviews.some((r) => r.c.id === p.c.id)) continue;
      if (pass === 0 && usedLessons.has(p.l.slug)) continue; // one card per lesson on the first pass
      if (p.l.checkpoint && checkpoints >= 1) continue; // at most one checkpoint question a day
      reviews.push(p); usedLessons.add(p.l.slug);
      if (p.l.checkpoint) checkpoints++;
    }
  }

  // Scenario: one that is due and was answered wrong, else an unseen one linked to lessons you've met,
  // else any unseen one, else the one due soonest.
  const sstate = (s) => state.cards["s:" + s.id];
  const linked = (s) => s.lessons.some((x) => metSet.has(x) || (idea && x === idea.slug));
  const dueWrong = scenarios.filter((s) => sstate(s) && sstate(s).box === 0 && sstate(s).due <= today);
  const unseenLinked = scenarios.filter((s) => !sstate(s) && linked(s));
  const unseenAny = scenarios.filter((s) => !sstate(s));
  const soonest = [...scenarios].filter((s) => sstate(s)).sort((a, b) => sstate(a).due.localeCompare(sstate(b).due));
  const pickDaily = (arr) => arr.length ? arr[(Number(today.replace(/-/g, "")) + (extra ? 1 : 0)) % arr.length] : null;
  const scenario = dueWrong[0] || pickDaily(unseenLinked) || pickDaily(unseenAny) || soonest[0] || null;

  const tryTask = extra ? null : nextTry(modules, lessons, tryIt, state, stats, today, done);
  const fromFocus = Boolean(idea && focusLessons.includes(idea.slug));
  return { idea, ideaIndex, fromFocus, reviews: reviews.map(({ c, l }) => ({ ...c, lesson: l })), scenario, tryTask };
}

export function finishSession(state, today) {
  state.sessions[today] = 1;
  return state;
}

export function weekSummary(state, today) {
  const days = weekDays(today);
  return { days: days.map((d) => ({ day: d, done: Boolean(state.sessions[d]), today: d === today, future: d > today })), count: days.filter((d) => state.sessions[d]).length, goal: state.goal };
}

export function topicMastery(modules, lessons, state, stats, done) {
  return modules.map((m) => {
    const ls = lessons.filter((l) => l.module === m.slug && l.cards.length);
    const mastered = ls.filter((l) => lessonStatus(l.slug, state, stats, done) === "mastered").length;
    return { ...m, total: ls.length, mastered, pct: ls.length ? Math.round((mastered / ls.length) * 100) : 0 };
  });
}
