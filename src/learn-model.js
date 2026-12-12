// Daily learning session: pure logic, shared by the browser (learn.js) and the tests.
// State lives in the browser for now (localStorage "tb-learn-v1"); see docs/learning-sessions.md.
//
// Ideas:
// - A card is one question. Its id is "<lesson-slug>#c<n>" (Check yourself) or "<lesson-slug>#m<n>" (quick check).
//   Scenario ids are "s:<scenario-id>".
// - Spacing: a right answer moves a card up one box and pushes it further out; a wrong one sends it back to box 0.
// - Mastery comes only from answers: a lesson is mastered after right answers on at least two different days,
//   with the most recent answer right. Opening or ticking a lesson only makes it "in progress".

export const STATE_KEY = "tb-learn-v1";
export const COURSE_KEY = "tb-learn-course-v1";
export const INTERVALS = [1, 2, 4, 8, 16, 32]; // days until a card comes back, by box
export const REVIEWS_PER_SESSION = 4;
export const DEFAULT_GOAL = 4; // sessions a week; soft, the learner can change it
export const LOG_LIMIT = 4000;

export const emptyState = () => ({ v: 1, goal: DEFAULT_GOAL, intro: {}, cards: {}, log: [], sessions: {} });

export function cleanState(raw) {
  const s = emptyState();
  if (!raw || typeof raw !== "object") return s;
  const goal = Number(raw.goal);
  if (Number.isInteger(goal) && goal >= 1 && goal <= 7) s.goal = goal;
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

export const lessonOfCard = (id) => (id.startsWith("s:") ? null : id.split("#")[0]);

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
export function nextLesson(lessons, state, stats, done = new Set()) {
  return lessons.find((l) => !done.has(l.slug) && !state.intro[l.slug] && lessonStatus(l.slug, state, stats, done) !== "mastered") || null;
}

// Preserve the original beginner sequence as the default; courses can opt into their own order.
export function lessonsForCourse(data, courseSlug = "") {
  const slugs = data.courses?.find((course) => course.slug === courseSlug)?.lessonSlugs || data.beginnerPath;
  if (!slugs) return data.lessons;
  const bySlug = new Map(data.lessons.map((lesson) => [lesson.slug, lesson]));
  return slugs.map((slug) => bySlug.get(slug)).filter(Boolean);
}

export function lessonUrlForCourse(url, course) {
  return course?.context ? `${url}?topic=${encodeURIComponent(course.slug)}` : url;
}

// Build today's session. Returns { idea, reviews, scenario }.
export function buildSession({ lessons, ideaLessons = lessons, scenarios, state, today, done = new Set(), extra = false }) {
  const stats = lessonStats(state);
  const idea = extra ? null : nextLesson(ideaLessons, state, stats, done);
  const ideaIndex = idea ? lessons.indexOf(idea) : lessons.length;

  // Lessons you have met: introduced before today, ticked as done, or earlier in the course than today's new idea
  // and already started. Their cards are fair game for review.
  const met = lessons.filter((l) => (state.intro[l.slug] && state.intro[l.slug] < today) || done.has(l.slug) || stats[l.slug]);
  const metSet = new Set(met.map((l) => l.slug));
  const order = Object.fromEntries(lessons.map((l, i) => [l.slug, i]));

  const seenDue = [];
  const unseen = [];
  for (const l of met) {
    for (const c of l.cards) {
      const st = state.cards[c.id];
      if (st) { if (st.due <= today || extra) seenDue.push({ c, l, st }); }
      else unseen.push({ c, l });
    }
  }
  // Overdue and weak first, then oldest due.
  seenDue.sort((a, b) => a.st.due.localeCompare(b.st.due) || a.st.box - b.st.box || order[a.l.slug] - order[b.l.slug]);
  // Unseen: spread across lessons (first unseen card of each lesson, in course order), then the rest.
  const firsts = [];
  const rest = [];
  const taken = new Set();
  for (const u of unseen.sort((a, b) => order[a.l.slug] - order[b.l.slug])) (taken.has(u.l.slug) ? rest : (taken.add(u.l.slug), firsts)).push(u);
  const pool = [...seenDue, ...firsts, ...rest];

  const reviews = [];
  const usedLessons = new Set();
  for (const pass of [0, 1]) {
    for (const p of pool) {
      if (reviews.length >= REVIEWS_PER_SESSION) break;
      if (reviews.some((r) => r.c.id === p.c.id)) continue;
      if (pass === 0 && usedLessons.has(p.l.slug)) continue; // one card per lesson on the first pass
      reviews.push(p); usedLessons.add(p.l.slug);
    }
  }

  // Scenario: one that is due and was answered wrong, else an unseen one linked to lessons you've met,
  // else any unseen one, else the one due soonest.
  const sstate = (s) => state.cards["s:" + s.id];
  const linked = (s) => s.lessons.some((x) => { const slug = typeof x === "string" ? x : x.slug; return metSet.has(slug) || (idea && slug === idea.slug); });
  const dueWrong = scenarios.filter((s) => sstate(s) && sstate(s).box === 0 && sstate(s).due <= today);
  const unseenLinked = scenarios.filter((s) => !sstate(s) && linked(s));
  const unseenAny = scenarios.filter((s) => !sstate(s));
  const soonest = [...scenarios].filter((s) => sstate(s)).sort((a, b) => sstate(a).due.localeCompare(sstate(b).due));
  const pickDaily = (arr) => arr.length ? arr[(Number(today.replace(/-/g, "")) + (extra ? 1 : 0)) % arr.length] : null;
  const scenario = dueWrong[0] || pickDaily(unseenLinked) || pickDaily(unseenAny) || soonest[0] || null;

  return { idea, ideaIndex, reviews: reviews.map(({ c, l }) => ({ ...c, lesson: l })), scenario };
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
    const ls = lessons.filter((l) => (m.lessonSlugs ? m.lessonSlugs.includes(l.slug) : l.module === m.slug) && l.cards.length);
    const mastered = ls.filter((l) => lessonStatus(l.slug, state, stats, done) === "mastered").length;
    return { ...m, total: ls.length, mastered, pct: ls.length ? Math.round((mastered / ls.length) * 100) : 0 };
  });
}
