// Practice tasks: ```practice fenced JSON blocks in lesson markdown become a small saved form at build time.
// The form is filled in by src/practice.js in the browser; answers are kept under "tb-practice-v1" and follow the
// owner to other devices through the progress sync. See docs/practice-tasks.md for the block format and the rules.
const COPY = {
  en: { eyebrow: "Practice task", save: "Save my answer", noscript: "This task needs JavaScript to save your answer.", fill: "Fill every box to see the result." },
  es: { eyebrow: "Tarea de práctica", save: "Guardar mi respuesta", noscript: "Esta tarea necesita JavaScript para guardar tu respuesta.", fill: "Rellena todos los campos para ver el resultado." },
};
const esc = (s = "") => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const inl = (s = "") => esc(s).replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/−\s?\$?\d[\d.,]*(?:\s?(?:\$|%))?/g, (m) => `<span class="neg">${m}</span>`);
const ID = /^[a-z0-9][a-z0-9-]{0,63}$/;
const TYPES = ["number", "text", "long"];
const CALCS = { "position-size": ["account", "risk", "entry", "stop"], "risk-amount": ["account", "pct"] };

export function parsePractice(json, where) {
  let p;
  try { p = JSON.parse(json); } catch (e) { throw new Error(`Bad practice block in ${where}: ${e.message}`); }
  const bad = (m) => { throw new Error(`Practice block "${p.id || "?"}" in ${where}: ${m}`); };
  if (!ID.test(p.id || "")) bad("needs an id like survive-size-from-stop");
  if (!p.title) bad("needs a title");
  if (!Array.isArray(p.fields) || !p.fields.length) bad("needs fields");
  const keys = new Set();
  for (const f of p.fields) {
    if (!/^[a-z][a-z0-9_]*$/.test(f.key || "")) bad(`field key ${f.key}`);
    if (keys.has(f.key)) bad(`duplicate field ${f.key}`);
    keys.add(f.key);
    if (!TYPES.includes(f.type)) bad(`field ${f.key} type must be one of ${TYPES.join(", ")}`);
    if (!f.label) bad(`field ${f.key} needs a label`);
  }
  if (p.calc) {
    if (!CALCS[p.calc]) bad(`unknown calc ${p.calc}`);
    for (const k of CALCS[p.calc]) if (!keys.has(k)) bad(`calc ${p.calc} needs field ${k}`);
  }
  if (p.revisit && !(Number.isInteger(p.revisit.days) && p.revisit.days >= 1 && p.revisit.days <= 90 && p.revisit.prompt)) bad("revisit needs days (1 to 90) and a prompt");
  return p;
}

export function renderPractice(body, { lang = "en", file = "" } = {}) {
  const C = COPY[lang] || COPY.en;
  return body.replace(/```practice\s*\n([\s\S]*?)\n```/g, (_, json) => {
    const p = parsePractice(json, file);
    const field = (f) => {
      const id = `pf-${p.id}-${f.key}`;
      const hint = f.hint ? `<span class="practice-hint">${inl(f.hint)}</span>` : "";
      if (f.type === "number") {
        return `<label class="practice-field" for="${id}"><span class="practice-label">${inl(f.label)}</span>${hint}<span class="practice-num">${f.unit === "$" ? `<span aria-hidden="true">$</span>` : ""}<input id="${id}" data-field="${esc(f.key)}" type="number" inputmode="decimal" min="${f.min ?? 0}"${f.max !== undefined ? ` max="${f.max}"` : ""} step="${f.step ?? "any"}"${f.placeholder ? ` placeholder="${esc(f.placeholder)}"` : ""}>${f.unit === "%" ? `<span aria-hidden="true">%</span>` : ""}</span></label>`;
      }
      const attrs = `id="${id}" data-field="${esc(f.key)}" maxlength="2000"${f.placeholder ? ` placeholder="${esc(f.placeholder)}"` : ""}`;
      return `<label class="practice-field" for="${id}"><span class="practice-label">${inl(f.label)}</span>${hint}${f.type === "long" ? `<textarea ${attrs} rows="3"></textarea>` : `<input ${attrs} type="text">`}</label>`;
    };
    const rev = p.revisit ? ` data-revisit-days="${p.revisit.days}"` : "";
    const parts = [
      `<form class="practice" data-practice="${esc(p.id)}"${p.calc ? ` data-practice-calc="${esc(p.calc)}"` : ""}${rev} data-lang="${lang}" novalidate>`,
      `<p class="practice-eyebrow">${esc(C.eyebrow)}</p>`,
      `<h3 class="practice-title">${inl(p.title)}</h3>`,
      p.intro ? `<p class="practice-intro">${inl(p.intro)}</p>` : "",
      `<div class="practice-fields">${p.fields.map(field).join("")}</div>`,
      p.calc ? `<p class="practice-out" data-practice-out aria-live="polite">${esc(C.fill)}</p>` : "",
      `<div class="practice-actions"><button type="submit" class="btn">${esc(C.save)}</button><span class="practice-status" data-practice-status role="status"></span></div>`,
      p.revisit ? `<div class="practice-review" data-practice-review hidden><p class="practice-review-q">${inl(p.revisit.prompt)}</p><p class="practice-review-when" data-practice-when></p></div>` : "",
      `<noscript><p class="fine">${esc(C.noscript)}</p></noscript>`,
      `</form>`,
    ];
    // No blank lines inside: markdown would end the HTML block there. One blank line around the whole form.
    return "\n" + parts.filter(Boolean).join("\n") + "\n";
  });
}
