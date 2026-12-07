// Daily session + progress map on /learn/. Logic lives in learn-model.js; text in learn-copy.js.
// Progress is saved in this browser (localStorage) until accounts are switched on.
import { LEARN } from "./learn-copy.js";
import { STATE_KEY, cleanState, dayOf, buildSession, answer, finishSession, lessonStats, lessonStatus, weakSpots, weakScenarios, weekSummary, topicMastery, needsRefresh, isMet, checkpointOpen, checkpointDone, buildCheck, checkAnswer, markTry, tryState } from "./learn-model.js";

const root = document.querySelector("[data-learn]");
const band = document.querySelector("[data-learn-band]");
const lang = document.documentElement.lang === "es" ? "es" : "en";
const T = LEARN[lang];
const COMPLETED_KEY = "tb-course-completed-v1"; // lesson ticks from the Course page (site.js)

const esc = (s = "") => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const load = () => { try { return cleanState(JSON.parse(localStorage.getItem(STATE_KEY) || "null")); } catch (e) { return cleanState(null); } };
const save = (s) => { try { localStorage.setItem(STATE_KEY, JSON.stringify(s)); } catch (e) {} };
const doneSet = () => { try { const v = JSON.parse(localStorage.getItem(COMPLETED_KEY) || "[]"); return new Set(Array.isArray(v) ? v : []); } catch (e) { return new Set(); } };
const ICON = {
  arrow: '<svg class="icon xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  check: '<svg class="icon xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
};

let data = null;
const focusLessons = () => (data?.focus || []).find((f) => f.id === state.focus)?.lessons || [];
const planFor = (extra) => buildSession({ lessons: data.lessons, scenarios: data.scenarios, state, today: today(), done: doneSet(), extra, modules: data.modules, focusLessons: focusLessons(), tryIt: data.tryIt || {} });
let state = load();
const today = () => dayOf();

async function getData(src) {
  const r = await fetch(src, { credentials: "same-origin" });
  if (!r.ok) throw new Error(String(r.status));
  return r.json();
}

// ---------- Home and Course: small band that links to the session ----------
if (band && !root) {
  const s = state.sessions[today()];
  const label = band.querySelector("[data-learn-band-state]");
  if (label && s) label.textContent = T.doneToday;
}

if (root) init();

async function init() {
  const status = root.querySelector("[data-learn-status]");
  try { data = await getData(root.dataset.src); }
  catch (e) { status.textContent = T.loadError; return; }
  renderHub();
  root.querySelector("[data-learn-start]").addEventListener("click", () => runSession(false));
  root.querySelector("[data-learn-again]").addEventListener("click", () => runSession(true));
  root.querySelector("[data-learn-map]").addEventListener("click", (e) => {
    const b = e.target.closest("[data-learn-check], [data-learn-checkpoint]");
    if (!b) return;
    const m = data.modules.find((x) => x.slug === b.dataset.module);
    if (m) runModule(m, b.hasAttribute("data-learn-checkpoint") ? "checkpoint" : "check");
  });
  wireSaveTools();
}

// ---------- Hub ----------
function renderHub() {
  const done = doneSet();
  const stats = lessonStats(state);
  const day = today();
  const plan = planFor(false);
  const finished = Boolean(state.sessions[day]);

  const status = root.querySelector("[data-learn-status]");
  const list = root.querySelector("[data-learn-plan]");
  status.textContent = finished ? T.doneToday : T.plan;
  status.classList.toggle("is-done", finished);
  list.innerHTML = finished ? "" : [
    plan.idea ? `<li>${esc(T.planIdea(plan.idea.title))}${plan.fromFocus ? ` <span class="pill neutral">${esc(T.focusTag)}</span>` : ""}</li>` : `<li>${esc(T.allMet)}</li>`,
    `<li>${esc(T.planReviews(plan.reviews.length))}${plan.reviews.some((c) => c.lesson.checkpoint) ? `<br><span class="fine">${esc(T.planCheckpoint)}</span>` : ""}</li>`,
    plan.scenario ? `<li>${esc(T.planCase(plan.scenario.title))}</li>` : "",
    plan.tryTask ? `<li>${esc(T.planTry(plan.tryTask.title))}</li>` : "",
  ].join("");
  list.hidden = finished;
  root.querySelector("[data-learn-start]").hidden = finished;
  root.querySelector("[data-learn-again]").hidden = !finished;

  // Week
  const wk = weekSummary(state, day);
  root.querySelector("[data-learn-week]").innerHTML = `<p class="learn-week-count"><strong>${esc(T.weekCount(wk.count, wk.goal))}</strong></p>
<ol class="week-dots">${wk.days.map((d, i) => `<li class="${d.done ? "is-done" : ""}${d.today ? " is-today" : ""}${d.future ? " is-future" : ""}"><span class="dot" aria-hidden="true">${d.done ? ICON.check : ""}</span><span class="wd">${T.days[i]}</span><span class="sr">${d.done ? "✓" : ""}</span></li>`).join("")}</ol>`;
  const goalSel = root.querySelector("[data-learn-goal]");
  goalSel.value = String(state.goal);
  goalSel.onchange = () => { state.goal = Number(goalSel.value); save(state); renderHub(); };

  // Focus
  const focusSel = root.querySelector("[data-learn-focus]");
  if (focusSel) {
    focusSel.value = state.focus || "";
    const fl = focusLessons();
    const left = fl.filter((slug) => !isMet(slug, state, stats, done)).length;
    const f = (data.focus || []).find((x) => x.id === state.focus);
    root.querySelector("[data-learn-focus-note]").textContent = f ? `${f.note} ${T.focusLeft(left)}` : "";
    focusSel.onchange = () => { state.focus = focusSel.value; save(state); renderHub(); };
  }

  // Topics
  const topics = topicMastery(data.modules, data.lessons, state, stats, done);
  root.querySelector("[data-learn-topics]").innerHTML = topics.map((m) => `<li><div class="topic-top"><a href="${esc(m.url)}">${esc(m.title)}</a><span class="topic-pct">${m.total ? `${m.pct}%` : ""}</span></div>
<span class="progress-track" aria-hidden="true"><span style="width:${m.pct}%"></span></span><span class="topic-line">${esc(m.total ? T.topicLine(m.mastered, m.total) : T.noQuestions)}</span></li>`).join("");

  // Weak spots
  const weak = weakSpots(state, stats, data.lessons);
  const weakCases = weakScenarios(state, data.scenarios);
  root.querySelector("[data-learn-weak]").innerHTML = weak.length || weakCases.length
    ? [...weak.map((w) => `<li><a href="${esc(w.lesson.url)}">${esc(w.lesson.title)}</a><span>${esc(T.weakLine(w.right, w.wrong))}</span></li>`),
      ...weakCases.map((s) => `<li><span class="weak-case">${esc(s.title)}</span><span>${esc(T.weakCase)}</span></li>`)].join("")
    : `<li class="muted">${esc(T.weakNone)}</li>`;

  // Map
  const counts = { new: 0, progress: 0, mastered: 0, refresh: 0 };
  root.querySelector("[data-learn-map]").innerHTML = data.stages.map((st) => `<div class="map-stage"><h3>${esc(st.title)}</h3>${st.modules.map((slug) => {
    const m = data.modules.find((x) => x.slug === slug);
    if (!m) return "";
    const ls = data.lessons.filter((l) => l.module === slug);
    const unmet = ls.filter((l) => l.cards.length && !isMet(l.slug, state, stats, done)).length;
    const open = checkpointOpen(m, data.lessons, state, stats, done);
    const passed = checkpointDone(m, state);
    const tried = data.tryIt?.[slug] && tryState(slug, state)?.done;
    const marks = [passed ? `<span class="map-mark">${ICON.check} ${esc(T.checked)}</span>` : "", tried ? `<span class="map-mark">${ICON.check} ${esc(T.tried)}</span>` : ""].join("");
    const action = unmet ? `<button type="button" class="text-button" data-learn-check data-module="${esc(slug)}" title="${esc(T.checkBtnNote)}">${esc(T.checkBtn)}</button>`
      : open && !passed ? `<button type="button" class="text-button" data-learn-checkpoint data-module="${esc(slug)}">${esc(T.checkpointBtn)}</button>` : "";
    return `<div class="map-module"><div class="map-mod-info"><p class="map-mod-title">${esc(m.title)}</p>
${m.canDo ? `<p class="map-cando"><span>${esc(T.canDoLead)}</span> ${esc(m.canDo)}</p>` : ""}${marks ? `<p class="map-marks">${marks}</p>` : ""}</div><div class="map-mod-body"><ol class="map-tiles">${ls.map((l, i) => {
      let s = lessonStatus(l.slug, state, stats, done);
      if (s === "mastered" && needsRefresh(l, state, stats, day, done)) s = "refresh";
      counts[s]++;
      return `<li><a class="tile is-${s}" href="${esc(l.url)}" title="${esc(`${i + 1}. ${l.title} · ${s === "refresh" ? T.statusRefresh : T.status[s]}`)}" aria-label="${esc(`${l.title}: ${s === "refresh" ? T.statusRefresh : T.status[s]}`)}">${s === "mastered" || s === "refresh" ? ICON.check : `<span>${i + 1}</span>`}</a></li>`;
    }).join("")}</ol>${action ? `<p class="map-action">${action}</p>` : ""}</div></div>`;
  }).join("")}</div>`).join("");
  root.querySelector("[data-learn-legend]").innerHTML = `<li><span class="tile is-new" aria-hidden="true"></span>${esc(T.legendNew)} · ${counts.new}</li><li><span class="tile is-progress" aria-hidden="true"></span>${esc(T.legendProgress)} · ${counts.progress}</li><li><span class="tile is-mastered" aria-hidden="true">${ICON.check}</span>${esc(T.legendMastered)} · ${counts.mastered}</li>${counts.refresh ? `<li><span class="tile is-refresh" aria-hidden="true">${ICON.check}</span>${esc(T.legendRefresh)} · ${counts.refresh}</li><li class="legend-note fine">${esc(T.refreshNote)}</li>` : ""}`;
}

// ---------- Session ----------
function runSession(extra) {
  const plan = planFor(extra);
  const steps = [];
  if (plan.idea) steps.push({ kind: "idea", lesson: plan.idea, focus: plan.fromFocus });
  for (const c of plan.reviews) steps.push({ kind: c.type, card: c });
  if (plan.scenario) steps.push({ kind: "scenario", s: plan.scenario });
  if (plan.tryTask) steps.push({ kind: "try", t: plan.tryTask });
  runSteps(steps, extra ? "extra" : "daily");
}

// "Check what I know" (questions from lessons you haven't met) or a module checkpoint (its quiz questions).
function runModule(m, mode) {
  const cards = mode === "check" ? buildCheck(m, data.lessons, state, doneSet())
    : (m.quiz || []).map((c) => ({ ...c, lesson: { slug: "q:" + m.slug, title: m.title, url: m.url, checkpoint: true } }));
  if (!cards.length) return;
  runSteps(cards.map((c) => ({ kind: c.type, card: c })), mode, m);
}

function runSteps(steps, mode, mod = null) {
  const day = today();
  const extra = mode !== "daily";
  let i = 0, right = 0, asked = 0;

  const box = root.querySelector("[data-learn-session]");
  const hub = root.querySelector("[data-learn-hub]");
  const todayBox = root.querySelector("[data-learn-today]");
  const head = document.querySelector(".page-head");
  hub.hidden = true; todayBox.hidden = true; box.hidden = false; if (head) head.hidden = true;

  const record = (id, ok) => {
    const st = steps[i];
    if (mode === "check" && st.card) checkAnswer(state, st.card, ok, day); else answer(state, id, ok, day);
    asked++; if (ok) right++; save(state);
  };
  const eyebrowFor = (c) => (mode === "check" ? `${esc(T.checkEyebrow)} · ${esc(T.fromLesson)} <a href="${esc(c.lesson.url)}">${esc(c.lesson.title)}</a>`
    : c.lesson.checkpoint ? `${esc(T.checkpointEyebrow)} · <a href="${esc(c.lesson.url)}">${esc(c.lesson.title)}</a>`
    : `${esc(T.review)} · ${esc(T.fromLesson)} <a href="${esc(c.lesson.url)}">${esc(c.lesson.title)}</a>`);
  const frame = (inner) => {
    box.innerHTML = `<div class="sess-top"><span class="sess-count" aria-live="polite">${esc(T.stepOf(Math.min(i + 1, steps.length), steps.length))}</span><button type="button" class="text-button" data-sess-close>${esc(T.close)}</button></div>
<div class="walk-bar" aria-hidden="true"><span style="width:${(Math.min(i + 1, steps.length) / Math.max(steps.length, 1)) * 100}%"></span></div>
<div class="sess-card">${inner}</div>`;
    box.querySelector("[data-sess-close]").onclick = close;
    box.scrollIntoView({ block: "start", behavior: "smooth" });
    const h = box.querySelector("h2"); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
  };
  const nextBtn = () => `<p class="sess-actions"><button type="button" class="btn" data-sess-next>${esc(T.next)} ${ICON.arrow}</button></p>`;
  const onNext = () => { const b = box.querySelector("[data-sess-next]"); if (b) b.onclick = () => { i++; show(); }; };
  const close = () => { box.hidden = true; box.innerHTML = ""; hub.hidden = false; todayBox.hidden = false; if (head) head.hidden = false; renderHub(); window.scrollTo({ top: 0 }); };

  const mcBlock = (opts, ans, why, id) => {
    const html = `<div class="sess-opts">${opts.map((o, k) => `<button type="button" class="opt" data-k="${k}">${o}</button>`).join("")}</div><div class="sess-why" hidden></div>`;
    return { html, wire: () => {
      const btns = [...box.querySelectorAll(".opt")];
      btns.forEach((b) => b.addEventListener("click", () => {
        const k = Number(b.dataset.k);
        const ok = k === ans;
        btns.forEach((x, n) => { x.disabled = true; if (n === ans) x.classList.add("is-right"); });
        if (!ok) b.classList.add("is-wrong");
        record(id, ok);
        const w = box.querySelector(".sess-why");
        w.hidden = false;
        w.innerHTML = `<p class="${ok ? "ok" : "no"}"><strong>${esc(ok ? T.right : T.wrong)}</strong> ${why || ""}</p>`;
        w.insertAdjacentHTML("afterend", nextBtn()); onNext();
      }));
    } };
  };

  function show() {
    if (i >= steps.length) return finish();
    const st = steps[i];
    if (st.kind === "idea") {
      const l = st.lesson;
      frame(`<p class="eyebrow">${esc(T.newIdea)} · ${esc(l.moduleTitle)}${st.focus ? ` · ${esc(T.focusTag)}` : ""}</p><h2>${esc(l.title)}</h2>
${l.summary ? `<p class="lead">${esc(l.summary)}</p>` : ""}
${l.key ? `<div class="key-idea">${ICON.check}<p><strong>${esc(T.keyIdea)}:</strong> ${l.key}</p></div>` : ""}
<ul class="sess-links"><li><a href="${esc(l.url)}">${esc(T.readFull(l.mins))} ${ICON.arrow}</a></li>${l.guided ? `<li><a href="${esc(l.guided)}">${esc(T.guided)} ${ICON.arrow}</a></li>` : ""}</ul>
<p class="fine">${esc(T.ideaNote)}</p>
<p class="sess-actions"><button type="button" class="btn" data-sess-got>${esc(T.gotIt)} ${ICON.arrow}</button></p>`);
      box.querySelector("[data-sess-got]").onclick = () => { state.intro[l.slug] = day; save(state); i++; show(); };
      return;
    }
    if (st.kind === "recall") {
      const c = st.card;
      frame(`<p class="eyebrow">${eyebrowFor(c)}</p>
${c.constructed ? `<p class="pill-row"><span class="pill neutral" title="${esc(T.constructedTip)}">${esc(T.constructed)}</span></p>` : ""}
<h2 class="sess-q">${c.q}</h2><p class="fine">${esc(T.think)}</p>
<p class="sess-actions"><button type="button" class="btn ghost" data-sess-show>${esc(T.show)}</button></p>
<div class="sess-answer" hidden>${c.a}<p class="sess-actions two"><button type="button" class="btn" data-sess-yes>${ICON.check} ${esc(T.knewIt)}</button><button type="button" class="btn ghost" data-sess-no>${esc(T.notYet)}</button></p><p class="fine">${esc(T.selfNote)}</p></div>`);
      box.querySelector("[data-sess-show]").onclick = (e) => { e.currentTarget.parentElement.hidden = true; box.querySelector(".sess-answer").hidden = false; };
      box.querySelector("[data-sess-yes]").onclick = () => { record(c.id, true); i++; show(); };
      box.querySelector("[data-sess-no]").onclick = () => { record(c.id, false); i++; show(); };
      return;
    }
    if (st.kind === "mc") {
      const c = st.card;
      const mc = mcBlock(c.opts, c.ans, c.why, c.id);
      frame(`<p class="eyebrow">${eyebrowFor(c)}</p>
${c.constructed ? `<p class="pill-row"><span class="pill neutral" title="${esc(T.constructedTip)}">${esc(T.constructed)}</span></p>` : ""}
<h2 class="sess-q">${c.q}</h2>${mc.html}`);
      mc.wire();
      return;
    }
    if (st.kind === "try") {
      const t = st.t;
      frame(`<p class="eyebrow">${esc(T.tryEyebrow)} · ${esc(t.module.title)}</p><h2>${esc(t.title)}</h2>
<p class="lead">${esc(t.task)}</p><p class="fine">${esc(T.tryNote)}</p>
<p class="sess-actions two"><button type="button" class="btn" data-try-done>${ICON.check} ${esc(T.tryDone)}</button><button type="button" class="btn ghost" data-try-later>${esc(T.tryLater)}</button></p><p class="fine">${esc(T.tryLaterNote)}</p>`);
      box.querySelector("[data-try-done]").onclick = () => { markTry(state, t.module.slug, true, day); save(state); i++; show(); };
      box.querySelector("[data-try-later]").onclick = () => { markTry(state, t.module.slug, false, day); save(state); i++; show(); };
      return;
    }
    if (st.kind === "scenario") {
      const s = st.s;
      const mc = mcBlock(s.options.map(esc), s.answer, esc(s.why), "s:" + s.id);
      frame(`<p class="eyebrow">${esc(T.realCase)} · ${esc(s.dateLabel)}</p><h2>${esc(s.title)}</h2>
<p>${esc(s.situation)}</p>
${s.constructedNote ? `<p class="pill-row"><span class="pill neutral">${esc(T.constructed)}</span> <span class="fine">${esc(s.constructedNote)}</span></p>` : ""}
<p class="sess-q-small"><strong>${esc(s.question)}</strong></p>${mc.html}
<details class="sess-sources"><summary>${esc(T.sources)}</summary><ul>${s.sources.map((x) => `<li><a href="${esc(x.url)}" rel="noopener" target="_blank">${esc(x.name)}</a></li>`).join("")}</ul></details>
<p class="fine">${esc(T.relatedLessons)}: ${s.lessons.map((l) => `<a href="${esc(l.url)}">${esc(l.title)}</a>`).join(" · ")}</p>`);
      mc.wire();
      return;
    }
  }

  function finish() {
    if (!extra || !state.sessions[day]) finishSession(state, day);
    save(state);
    const title = mode === "check" ? T.checkFinished : mode === "checkpoint" ? (mod?.checkTitle || T.checkpointEyebrow) : T.finished;
    const lead = mode === "check" ? T.checkScore(right, asked) : T.score(right, asked);
    const note = mode === "check" ? T.checkNote : mode === "checkpoint" ? T.checkpointNote : T.finishedNote;
    frame(`<p class="eyebrow">${esc(T.eyebrow)}</p><h2>${esc(title)}</h2><p class="lead">${esc(lead)}</p><p>${esc(note)}</p>
<p class="sess-actions"><button type="button" class="btn" data-sess-map>${esc(T.seeMap)} ${ICON.arrow}</button></p>`);
    box.querySelector(".sess-count").textContent = ""; box.querySelector("[data-sess-close]").hidden = true;
    box.querySelector("[data-sess-map]").onclick = close;
  }

  show();
}

// ---------- Save tools ----------
function wireSaveTools() {
  const msg = root.querySelector("[data-learn-save-msg]");
  root.querySelector("[data-learn-export]").onclick = () => {
    const blob = new Blob([JSON.stringify({ learn: state, completed: [...doneSet()], exported: new Date().toISOString() }, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `vendara-progress-${today()}.json`;
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  const file = root.querySelector("[data-learn-import-file]");
  root.querySelector("[data-learn-import]").onclick = () => file.click();
  file.onchange = async () => {
    try {
      const raw = JSON.parse(await file.files[0].text());
      state = cleanState(raw.learn || raw);
      save(state);
      if (Array.isArray(raw.completed)) { try { localStorage.setItem(COMPLETED_KEY, JSON.stringify(raw.completed.filter((x) => typeof x === "string"))); } catch (e) {} }
      msg.textContent = T.imported;
      renderHub();
    } catch (e) { msg.textContent = T.importFail; }
    file.value = "";
  };
  root.querySelector("[data-learn-reset]").onclick = () => {
    if (!window.confirm(T.resetAsk)) return;
    try { localStorage.removeItem(STATE_KEY); } catch (e) {}
    state = load();
    renderHub();
  };
}
