// Practice tasks in lessons: a small form per task, saved in this browser under "tb-practice-v1".
// The owner sync (owner-sync.js) carries that key to the private copy on the Desk, so answers follow you to any
// device. An optional "come back" date brings the task back for a review (a question you answer in your head).
import { PRACTICE_KEY, cleanPractice, addDays, compute } from "./practice-model.js";

const COPY = {
  en: {
    saved: (d) => `Saved on ${d}`, savedNow: "Saved. You can change it any time.", notSaved: "Not saved yet.", needOne: "Write or fill in at least one box first.",
    stop: "For a buy, the stop has to be below the price you buy at.",
    sizeOut: (m) => ["If the stop is hit you lose about ", { neg: m.loss }, `. The stop is ${m.dist} away, so the position is ${m.size} (about ${m.units} units).`],
    tooBig: "That is bigger than your whole account. Take a smaller position or skip the trade.",
    riskOut: (m) => ["That is about ", { neg: m.loss }, " of your account: the most you accept to lose."],
    due: (d) => `Come back on ${d}.`, dueNow: (d) => `Time to look back. You saved this on ${d}.`, reviewed: (d) => `Reviewed on ${d}.`, reviewBtn: "I have looked back at it",
  },
  es: {
    saved: (d) => `Guardado el ${d}`, savedNow: "Guardado. Puedes cambiarlo cuando quieras.", notSaved: "Todavía sin guardar.", needOne: "Escribe o rellena al menos un campo primero.",
    stop: "En una compra, el stop tiene que estar por debajo del precio al que compras.",
    sizeOut: (m) => ["Si salta el stop pierdes unos ", { neg: m.loss }, `. El stop está a un ${m.dist}, así que la posición es de ${m.size} (unas ${m.units} unidades).`],
    tooBig: "Eso es más grande que toda tu cuenta. Toma una posición menor o sáltate la operación.",
    riskOut: (m) => ["Eso son unos ", { neg: m.loss }, " de tu cuenta: lo máximo que aceptas perder."],
    due: (d) => `Vuelve a mirarlo el ${d}.`, dueNow: (d) => `Toca mirar atrás. Lo guardaste el ${d}.`, reviewed: (d) => `Revisado el ${d}.`, reviewBtn: "Ya lo he revisado",
  },
};

const read = () => { try { return cleanPractice(JSON.parse(localStorage.getItem(PRACTICE_KEY) || "{}")); } catch (e) { return {}; } };
const write = (all) => { try { localStorage.setItem(PRACTICE_KEY, JSON.stringify(all)); } catch (e) {} };
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };

function setup(form) {
  const id = form.dataset.practice, lang = form.dataset.lang === "es" ? "es" : "en", C = COPY[lang];
  const loc = lang === "es" ? "es-ES" : "en-US";
  const num = (v, max) => new Intl.NumberFormat(loc, { maximumFractionDigits: max, useGrouping: Math.abs(v) >= 10000 || lang === "en" }).format(v);
  const money = (v) => { const n = num(Math.abs(v), Math.abs(v) >= 100 ? 0 : 2); return (v < 0 ? "\u2212" : "") + (lang === "es" ? `${n} $` : `$${n}`); };
  const pct = (v) => `${new Intl.NumberFormat(loc, { maximumFractionDigits: 1 }).format(v)}%`;
  const fmtDate = (d) => new Date(`${d}T12:00:00Z`).toLocaleDateString(loc, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  const inputs = [...form.querySelectorAll("[data-field]")];
  const out = form.querySelector("[data-practice-out]"), status = form.querySelector("[data-practice-status]");
  const review = form.querySelector("[data-practice-review]"), when = form.querySelector("[data-practice-when]");
  const days = Number(form.dataset.revisitDays) || 0;

  const values = () => Object.fromEntries(inputs.map((i) => [i.dataset.field, i.type === "number" ? (i.value === "" ? "" : Number(i.value)) : i.value.trim()]));
  const say = (parts) => { // plain text with loss amounts in red
    out.replaceChildren(...(Array.isArray(parts) ? parts : [parts]).map((p) => {
      if (typeof p === "string") return document.createTextNode(p);
      const el = document.createElement("span"); el.className = "neg"; el.textContent = p.neg; return el;
    }));
  };
  const showOut = () => {
    if (!out) return;
    const r = compute(form.dataset.practiceCalc, values());
    if (!r.ok) { say(r.why === "stop" ? C.stop : out.dataset.idle); out.dataset.tone = r.why === "stop" ? "bad" : ""; return; }
    if (form.dataset.practiceCalc === "position-size") {
      say(r.tooBig ? C.tooBig : C.sizeOut({ loss: money(r.loss), dist: pct(r.dist), size: money(r.size), units: r.units >= 10 ? Math.round(r.units).toLocaleString(loc) : String(Math.round(r.units * 100) / 100) }));
      out.dataset.tone = r.tooBig ? "bad" : "good";
    } else { say(C.riskOut({ loss: money(r.loss) })); out.dataset.tone = "good"; }
  };
  const showReview = (e) => {
    if (!review || !e) return;
    review.hidden = false;
    review.querySelector("button")?.remove();
    if (e.reviewed) { when.textContent = C.reviewed(fmtDate(e.reviewed)); review.dataset.state = "done"; return; }
    const due = e.due && e.due <= today();
    review.dataset.state = due ? "due" : "wait";
    when.textContent = due ? C.dueNow(fmtDate(e.at)) : C.due(fmtDate(e.due));
    if (due) {
      const b = document.createElement("button");
      b.type = "button"; b.className = "btn ghost"; b.textContent = C.reviewBtn;
      b.addEventListener("click", () => { const all = read(); if (all[id]) { all[id].reviewed = today(); write(all); showReview(all[id]); } });
      review.append(b);
    }
  };
  const fill = () => {
    const e = read()[id];
    if (!e) return;
    for (const i of inputs) { const v = e.v[i.dataset.field]; if (v !== undefined && document.activeElement !== i) i.value = String(v); }
    status.textContent = C.saved(fmtDate(e.at));
    showOut(); showReview(e);
  };

  if (out) out.dataset.idle = out.textContent;
  fill();
  inputs.forEach((i) => i.addEventListener("input", () => { showOut(); status.textContent = C.notSaved; }));
  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const v = values();
    if (!Object.values(v).some((x) => x !== "")) { status.textContent = C.needOne; return; }
    const all = read();
    const e = { v, at: today() };
    if (days) e.due = addDays(e.at, days);
    all[id] = e;
    write(all);
    status.textContent = C.savedNow;
    showReview(e);
  });
}

document.querySelectorAll("form[data-practice]").forEach(setup);
