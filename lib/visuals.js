// Lesson visuals: ```viz fenced JSON blocks in lesson markdown become figures at build time.
// Everything is static SVG/HTML (no chart library, nothing to download). Animated figures play once
// when scrolled into view (src/visuals.js) and show their final state with no JS or with reduced motion.
// See docs/lesson-visuals.md for the block format and the rules (sources, credits, colours).
import fs from "node:fs";
import path from "node:path";

const root = path.dirname(path.dirname(new URL(import.meta.url).pathname));
export const DATA_DIR = path.join(root, "content", "data");
export const IMG_DIR = path.join(root, "src", "visuals");

const COPY = {
  en: {
    constructed: "Constructed example: the prices are made up.",
    math: "Arithmetic only, no market data.",
    data: "Data",
    checked: "checked",
    replay: "Replay",
    steps: "What happens, step by step",
    sourcePage: "Source page",
    photo: "Photo",
    image: "Image",
    licence: "Licence",
    months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  },
  es: {
    constructed: "Ejemplo construido: los precios son inventados.",
    math: "Solo aritmética, sin datos de mercado.",
    data: "Datos",
    checked: "comprobados el",
    replay: "Repetir",
    steps: "Qué pasa, paso a paso",
    sourcePage: "Página original",
    photo: "Foto",
    image: "Imagen",
    licence: "Licencia",
    months: ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sept", "oct", "nov", "dic"],
  },
};

export const esc = (s = "") => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
// Small inline markdown for captions and notes: **bold** only.
// Negative amounts written with a real minus sign (−$20, −20 $, −18%) are always shown in red.
export const inl = (s = "") => esc(s)
  .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
  .replace(/\u2212\s?\$?\d[\d.,]*(?:\s?(?:\$|%))?/g, (m) => `<span class="neg">${m}</span>`);

// ---------- number and date formats ----------
export function fmtNum(v, lang, dec = 0) {
  const s = Math.abs(v).toFixed(dec);
  let [int, frac] = s.split(".");
  // Spanish style guides skip the thousands point in four-digit numbers (2000, but 10.000)
  const sep = lang === "es" ? "." : ",";
  if (!(lang === "es" && int.length <= 4)) int = int.replace(/\B(?=(\d{3})+(?!\d))/g, sep);
  return int + (frac ? (lang === "es" ? "," : ".") + frac : "");
}
const MINUS = "−";
export function fmtMoney(v, lang, dec = 0) {
  const sign = v < 0 ? MINUS : "";
  return lang === "es" ? `${sign}${fmtNum(v, lang, dec)} $` : `${sign}$${fmtNum(v, lang, dec)}`;
}
export function fmtPct(v, lang, dec = 0, signed = false) {
  const sign = v < 0 ? MINUS : signed && v > 0 ? "+" : "";
  return `${sign}${fmtNum(v, lang, dec)}${lang === "es" ? " %" : "%"}`;
}
export function fmtValue(v, unit, lang, dec = 0, signed = false) {
  if (unit === "$") return (signed && v > 0 ? "+" : "") + fmtMoney(v, lang, dec);
  if (unit === "%") return fmtPct(v, lang, dec, signed);
  return (v < 0 ? MINUS : signed && v > 0 ? "+" : "") + fmtNum(v, lang, dec);
}
const parseDate = (d) => Date.parse(`${d}T00:00:00Z`);
export function fmtDate(iso, lang, { year = false, day = true } = {}) {
  const d = new Date(parseDate(iso));
  const m = COPY[lang].months[d.getUTCMonth()];
  const parts = [day ? d.getUTCDate() : null, m, year ? d.getUTCFullYear() : null].filter((x) => x != null);
  return parts.join(" ");
}

// "Nice" tick values for an axis
export function niceTicks(min, max, count = 5) {
  const span = max - min || 1;
  const raw = span / Math.max(1, count - 1);
  const mag = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => s >= raw) || 10 * mag;
  const lo = Math.floor(min / step) * step;
  const hi = Math.ceil(max / step) * step;
  const out = [];
  for (let v = lo; v <= hi + step / 1e6; v += step) out.push(Math.round(v / step) * step);
  return { ticks: out, lo, hi, step };
}

// ---------- data ----------
export function loadData(name) {
  const file = path.join(DATA_DIR, `${name}.json`);
  return JSON.parse(fs.readFileSync(file, "utf8"));
}
function seriesRows(s) {
  if (typeof s.data === "string" && s.data.startsWith("@")) {
    let rows = loadData(s.data.slice(1)).rows;
    if (s.from) rows = rows.filter((r) => r[0] >= s.from);
    if (s.to) rows = rows.filter((r) => r[0] <= s.to);
    if (s.column != null) rows = rows.map((r) => [r[0], r[s.column]]);
    // rebase: start every line at 100, so assets with very different prices can share one chart
    if (s.rebase) rows = rows.map((r) => [r[0], (r[1] / rows[0][1]) * 100]);
    return rows;
  }
  return s.data;
}

// ---------- provenance line (required on every chart) ----------
function provenance(p, lang) {
  const C = COPY[lang];
  if (!p) throw new Error("viz: every chart needs a provenance (constructed, math or sources)");
  if (p.constructed) return `<p class="viz-prov">${esc(p.text || C.constructed)}${p.note ? ` ${inl(p.note)}` : ""}</p>`;
  if (p.math) return `<p class="viz-prov">${esc(C.math)}${p.note ? ` ${inl(p.note)}` : ""}</p>`;
  let sources = p.sources;
  let checked = p.checked;
  if (typeof sources === "string" && sources.startsWith("@")) {
    const meta = loadData(sources.slice(1)).meta;
    sources = meta.sources;
    checked = checked || meta.checked;
  }
  if (!Array.isArray(sources) || sources.length < 2) throw new Error("viz: market data needs at least two sources, or mark it constructed");
  const list = sources.map((s) => (s.url ? `<a href="${esc(s.url)}" rel="noopener">${esc(s.name)}</a>` : esc(s.name))).join("; ");
  return `<p class="viz-prov">${esc(C.data)}: ${list}${checked ? `, ${esc(C.checked)} ${esc(fmtDate(checked, lang, { year: true }))}` : ""}.${p.note ? ` ${inl(p.note)}` : ""}</p>`;
}

// Step classes: an element tied to animation step n gets "s<n>". Step 0 = always visible.
const sc = (n) => (n ? ` s${n}` : "");
const tone = (t) => ` t-${t || "ink"}`;

// ---------- chart (line / step / candles, levels, marks, steps) ----------
function renderChart(v, lang, id, W = 640) {
  const narrow = W < 500;
  const H = v.height || (narrow ? 300 : 320);
  const pad = { l: v.padLeft || 64, r: v.padRight || 18, t: 22, b: v.xLabel ? 48 : 34 };
  const pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;
  const series = v.series.map((s) => ({ ...s, rows: seriesRows(s) }));
  const timeX = v.x !== "index";
  const xv = (x) => (timeX ? parseDate(x) : Number(x));
  // x domain
  let xs = series.flatMap((s) => s.rows.map((r) => xv(r[0])));
  if (v.until) xs.push(xv(v.until));
  if (v.xFrom) xs.push(xv(v.xFrom));
  let x0 = Math.min(...xs), x1 = Math.max(...xs);
  const hasCandles = series.some((s) => s.kind === "candles" || s.kind === "columns");
  const candleCount = hasCandles ? Math.max(...series.filter((s) => s.kind === "candles" || s.kind === "columns").map((s) => s.rows.length)) : 0;
  const half = hasCandles ? (x1 - x0) / (candleCount - 1) / 2 : 0;
  x0 -= half; x1 += half;
  // y domain
  const ys = series.flatMap((s) => s.rows.flatMap((r) => (s.kind === "candles" ? [r[2], r[3]] : [r[1]])));
  (v.levels || []).forEach((l) => ys.push(l.y));
  const yMin = v.y?.min ?? Math.min(...ys), yMax = v.y?.max ?? Math.max(...ys);
  const nt = niceTicks(yMin, yMax, v.y?.ticks || 5);
  const y0 = v.y?.min ?? nt.lo, y1 = v.y?.max ?? nt.hi;
  const X = (x) => pad.l + ((xv(x) - x0) / (x1 - x0 || 1)) * pw;
  const Y = (y) => pad.t + (1 - (y - y0) / (y1 - y0 || 1)) * ph;
  const unit = v.y?.unit || "";
  const dec = v.y?.decimals ?? 0;
  const parts = [];
  // grid + y labels
  for (const t of nt.ticks.filter((t) => t >= y0 - 1e-9 && t <= y1 + 1e-9)) {
    parts.push(`<line class="viz-grid" x1="${pad.l}" x2="${W - pad.r}" y1="${Y(t).toFixed(1)}" y2="${Y(t).toFixed(1)}"/>`);
    parts.push(`<text class="viz-tick" x="${pad.l - 8}" y="${(Y(t) + 4).toFixed(1)}" text-anchor="end">${esc(fmtValue(t, unit, lang, v.y?.tickDecimals ?? 0))}</text>`);
  }
  parts.push(`<line class="viz-axis" x1="${pad.l}" x2="${W - pad.r}" y1="${pad.t + ph}" y2="${pad.t + ph}"/>`);
  // x labels
  let xTicks = v.xTicks;
  if (!xTicks && timeX) {
    const years = (x1 - x0) / (365.25 * 864e5);
    if (years > 2) {
      xTicks = [];
      const every = narrow && years > 5 ? 2 : 1;
      for (let yr = new Date(x0).getUTCFullYear() + 1; yr <= new Date(x1).getUTCFullYear(); yr += every) xTicks.push({ x: `${yr}-01-01`, label: String(yr) });
    } else {
      const rows = series[0].rows;
      const n = Math.min(narrow ? 3 : 5, rows.length);
      xTicks = Array.from({ length: n }, (_, i) => rows[Math.round((i * (rows.length - 1)) / Math.max(1, n - 1))]).map((r) => ({ x: r[0], label: fmtDate(r[0], lang) }));
    }
  }
  for (const t of xTicks || []) {
    const x = X(t.x);
    parts.push(`<line class="viz-axis" x1="${x.toFixed(1)}" x2="${x.toFixed(1)}" y1="${pad.t + ph}" y2="${pad.t + ph + 4}"/>`);
    parts.push(`<text class="viz-tick" x="${x.toFixed(1)}" y="${pad.t + ph + 18}" text-anchor="middle">${esc(t.label)}</text>`);
  }
  if (v.xLabel) parts.push(`<text class="viz-axis-label" x="${pad.l + pw / 2}" y="${H - 8}" text-anchor="middle">${esc(v.xLabel)}</text>`);
  if (v.yLabel) parts.push(`<text class="viz-axis-label" x="${pad.l}" y="12">${esc(v.yLabel)}</text>`);
  // levels (behind series)
  for (const l of v.levels || []) {
    const y = Y(l.y).toFixed(1);
    parts.push(`<g class="viz-level${tone(l.tone)}${sc(l.step)}"><line x1="${pad.l}" x2="${W - pad.r}" y1="${y}" y2="${y}"${l.dash === false ? "" : ' stroke-dasharray="6 5"'}/>` +
      (l.label ? `<text class="viz-level-label" x="${l.align === "left" ? pad.l + 6 : l.align === "center" ? pad.l + pw / 2 : l.align === "out" ? W - pad.r + 8 : W - pad.r - 6}" y="${(Number(y) + (l.align === "out" ? 4 : l.below ? 16 : -7) + (l.dy || 0)).toFixed(1)}" text-anchor="${l.align === "center" ? "middle" : l.align === "right" || !l.align ? "end" : "start"}">${esc(l.label)}</text>` : "") + "</g>");
  }
  // series
  for (const s of series) {
    const startStep = s.step || 0;
    if (s.kind === "candles") {
      const bw = Math.max(3, (pw / s.rows.length) * 0.58);
      const g = s.rows.map((r) => {
        const [d, o, h, lo, c] = r;
        const up = c >= o;
        const x = X(d);
        const top = Y(Math.max(o, c)), bot = Y(Math.min(o, c));
        return `<g class="viz-candle ${up ? "t-gain" : "t-loss"}"><line x1="${x.toFixed(1)}" x2="${x.toFixed(1)}" y1="${Y(h).toFixed(1)}" y2="${Y(lo).toFixed(1)}"/><rect x="${(x - bw / 2).toFixed(1)}" y="${top.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(1.5, bot - top).toFixed(1)}" rx="1.5"/></g>`;
      }).join("");
      parts.push(`<g class="viz-candles${sc(startStep)}">${g}</g>`);
      continue;
    }
    if (s.kind === "columns") {
      // vertical bars from the bottom of the chart, one per point (volume)
      const bw = Math.max(1.5, (pw / s.rows.length) * 0.7);
      const base = Y(y0);
      const g = s.rows.map((r) => { const y = Y(r[1]); return `<rect x="${(X(r[0]) - bw / 2).toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(0.5, base - y).toFixed(1)}"/>`; }).join("");
      parts.push(`<g class="viz-cols${tone(s.tone)}${sc(startStep)}">${g}</g>`);
      continue;
    }
    let pts = s.rows.map((r) => [X(r[0]), Y(r[1])]);
    if (s.kind === "step") {
      const stepped = [];
      pts.forEach((p, i) => { if (i) stepped.push([p[0], pts[i - 1][1]]); stepped.push(p); });
      if (v.until) stepped.push([X(v.until), pts[pts.length - 1][1]]);
      pts = stepped;
    }
    // split into segments at breaks (indices into rows) so each segment draws on its own step
    const breaks = s.breaks || [];
    const cuts = [0, ...breaks.map((b) => (s.kind === "step" ? b * 2 : b)), pts.length - 1];
    for (let k = 0; k < cuts.length - 1; k++) {
      const seg = pts.slice(cuts[k], cuts[k + 1] + 1);
      const d = seg.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join("");
      const n = startStep ? startStep + k : 0;
      parts.push(`<path class="viz-line${tone(s.tone)}${s.dash ? " dashed" : ""}${n ? " draw" : ""}${sc(n)}" d="${d}" pathLength="1"/>`);
    }
    const endText = narrow && s.endShort ? s.endShort : s.end;
    if (endText) {
      const p = pts[pts.length - 1];
      parts.push(`<text class="viz-end${tone(s.endTone || s.tone)}${sc(startStep + breaks.length)}" x="${(p[0] + 6).toFixed(1)}" y="${(p[1] + 4 + (s.endDy || 0)).toFixed(1)}">${esc(endText)}</text>`);
    }
  }
  // marks: label + thin arrow pointing at a point
  for (const m of v.marks || []) {
    const x = X(m.x), y = Y(m.y);
    const dir = m.dir || "down"; // down = label above, arrow points down to the point
    const len = m.len || 30;
    const gap = 4;
    const y2 = dir === "down" ? y - gap : y + gap;
    const ya = dir === "down" ? y - gap - len : y + gap + len;
    const ty = dir === "down" ? ya - 6 : ya + 14;
    const anchor = m.anchor || (x > pad.l + pw * 0.75 ? "end" : x < pad.l + pw * 0.25 ? "start" : "middle");
    const tx = x + (m.dx || 0);
    const head = dir === "down" ? `M${(x - 4).toFixed(1)} ${(y2 - 6).toFixed(1)}L${x.toFixed(1)} ${y2.toFixed(1)}L${(x + 4).toFixed(1)} ${(y2 - 6).toFixed(1)}` : `M${(x - 4).toFixed(1)} ${(y2 + 6).toFixed(1)}L${x.toFixed(1)} ${y2.toFixed(1)}L${(x + 4).toFixed(1)} ${(y2 + 6).toFixed(1)}`;
    const lines = String(m.label).split("\n");
    const text = lines.map((ln, i) => `<tspan x="${tx.toFixed(1)}" dy="${i ? 15 : 0}">${esc(ln)}</tspan>`).join("");
    const tyFirst = dir === "down" ? ty - (lines.length - 1) * 15 : ty;
    parts.push(`<g class="viz-mark${tone(m.tone)}${sc(m.step)}"><line x1="${x.toFixed(1)}" x2="${x.toFixed(1)}" y1="${ya.toFixed(1)}" y2="${y2.toFixed(1)}"/><path d="${head}"/><text x="${tx.toFixed(1)}" y="${tyFirst.toFixed(1)}" text-anchor="${anchor}">${text}</text></g>`);
  }
  return { svg: svgWrap(W, H, v.alt, id, parts.join("")), animated: hasSteps(v) };
}

const hasSteps = (v) => Array.isArray(v.steps) && v.steps.length > 0;
const svgWrap = (W, H, alt, id, inner) => {
  if (!alt) throw new Error("viz: every figure needs alt text");
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="${id}-t"><title id="${id}-t">${esc(alt)}</title>${inner}</svg>`;
};

// ---------- candle-build: price ticks on the left, the candle forming on the right ----------
function renderCandleBuild(v, lang, id, W = 640) {
  const narrow = W < 500;
  const H = 300, top = 24, bot = 270;
  const path = v.path; // prices in order; path[0] = open, last = close
  const hi = Math.max(...path), lo = Math.min(...path);
  const pad = (hi - lo) * 0.08;
  const Y = (p) => top + (1 - (p - (lo - pad)) / (hi + pad - (lo - pad))) * (bot - top);
  const x0 = narrow ? 8 : 70, x1 = narrow ? 190 : 380;
  const X = (i) => x0 + (i / (path.length - 1)) * (x1 - x0);
  const unit = v.unit || "$";
  const f = (p) => fmtValue(p, unit, lang, v.decimals || 0);
  const L = v.labels;
  const parts = [];
  parts.push(`<text class="viz-axis-label" x="${x0}" y="14">${esc(v.leftTitle || "")}</text><text class="viz-axis-label" x="${narrow ? 262 : 520}" y="14" text-anchor="middle">${esc(v.rightTitle || "")}</text>`);
  parts.push(`<line class="viz-axis" x1="${x0}" x2="${x1}" y1="${bot}" y2="${bot}"/>`);
  // open guide (always visible)
  parts.push(`<line class="viz-guide" x1="${x0}" x2="${narrow ? 330 : 600}" y1="${Y(path[0]).toFixed(1)}" y2="${Y(path[0]).toFixed(1)}"/>`);
  const cx = narrow ? 262 : 520, bw = narrow ? 34 : 46;
  const steps = v.steps;
  let prev = 0;
  steps.forEach((st, k) => {
    const n = k + 1;
    const seg = path.slice(prev, st.at + 1).map((p, i) => [X(prev + i), Y(p)]);
    if (seg.length > 1) parts.push(`<path class="viz-line t-ink draw s${n}" d="${seg.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join("")}" pathLength="1"/>`);
    // candle state after this step
    const sofar = path.slice(0, st.at + 1);
    const o = path[0], c = sofar[sofar.length - 1], h = Math.max(...sofar), l = Math.min(...sofar);
    const up = c >= o;
    const last = k === steps.length - 1;
    const tt = Y(Math.max(o, c)), bb = Y(Math.min(o, c));
    parts.push(`<g class="viz-candle ${up ? "t-gain" : "t-loss"} s${n}${last ? "" : " only"}"><line x1="${cx}" x2="${cx}" y1="${Y(h).toFixed(1)}" y2="${Y(l).toFixed(1)}"/><rect x="${cx - bw / 2}" y="${tt.toFixed(1)}" width="${bw}" height="${Math.max(2, bb - tt).toFixed(1)}" rx="3"/></g>`);
    // the label introduced at this step (stays)
    if (st.label) {
      const val = path[st.at];
      const y = Y(val);
      parts.push(`<g class="viz-mark t-ink s${n}"><line class="viz-guide" x1="${X(st.at).toFixed(1)}" x2="${cx - bw / 2 - 6}" y1="${y.toFixed(1)}" y2="${y.toFixed(1)}"/><text x="${cx + bw / 2 + 10}" y="${(y + 4 + (st.dy || 0)).toFixed(1)}">${esc(L[st.label])} ${esc(f(val))}</text></g>`);
    }
    prev = st.at;
  });
  // open label (step 1)
  parts.push(`<g class="viz-mark t-ink"><text x="${cx + bw / 2 + 10}" y="${(Y(path[0]) + 4 + (v.openDy || 0)).toFixed(1)}">${esc(L.open)} ${esc(f(path[0]))}</text></g>`);
  return { svg: svgWrap(W, H, v.alt, id, parts.join("")), animated: true };
}

// ---------- pairs: a loss bar (red, left) and the gain needed to get back (green, right) ----------
function renderPairs(v, lang, id, W = 640) {
  const rowH = 54, top = 34;
  const H = top + v.rows.length * rowH + 6;
  const maxA = Math.max(...v.rows.map((r) => Math.abs(r.a))), maxB = Math.max(...v.rows.map((r) => Math.abs(r.b)));
  const left = W < 500 ? 50 : 70, right = W - (W < 500 ? 56 : 70);
  const s = (right - left) / (maxA + maxB);
  const cx = left + maxA * s;
  const unit = v.unit || "%";
  const parts = [];
  parts.push(`<text class="viz-axis-label t-loss" x="${cx - 8}" y="16" text-anchor="end">${esc(v.leftTitle)}</text><text class="viz-axis-label t-gain" x="${cx + 8}" y="16">${esc(v.rightTitle)}</text>`);
  v.rows.forEach((r, i) => {
    const n = v.animate === false ? 0 : i + 1;
    const y = top + i * rowH;
    const wa = Math.abs(r.a) * s, wb = Math.abs(r.b) * s;
    parts.push(`<g class="viz-row${sc(n)}"><text class="viz-row-label" x="${cx}" y="${y + 12}" text-anchor="middle">${esc(r.label)}</text>` +
      `<line class="viz-axis" x1="${cx}" x2="${cx}" y1="${y + 16}" y2="${y + 42}"/>` +
      `<rect class="viz-bar t-loss grow-l" x="${(cx - wa).toFixed(1)}" y="${y + 20}" width="${wa.toFixed(1)}" height="18" rx="3"/>` +
      `<rect class="viz-bar t-gain grow-r" x="${cx}" y="${y + 20}" width="${wb.toFixed(1)}" height="18" rx="3"/>` +
      `<text class="viz-val t-loss" x="${(cx - wa - 6).toFixed(1)}" y="${y + 34}" text-anchor="end">${esc(fmtValue(-Math.abs(r.a), unit, lang, r.decA || 0))}</text>` +
      `<text class="viz-val t-gain" x="${(cx + wb + 6).toFixed(1)}" y="${y + 34}">${esc(fmtValue(Math.abs(r.b), unit, lang, r.decB || 0, true))}</text></g>`);
  });
  return { svg: svgWrap(W, H, v.alt, id, parts.join("")), animated: v.animate !== false };
}

// ---------- bars: one labelled bar per row, from zero; negative values go left and are red ----------
function renderBars(v, lang, id, W = 640) {
  if (!v.rows?.length) throw new Error("viz: bars need rows");
  const unit = v.unit || "", dec = v.dec || 0;
  const rowH = 46, top = 6;
  const H = top + v.rows.length * rowH;
  // all values negative (costs, losses): draw them rightwards from zero, still red, still with a minus sign
  const mirror = v.rows.every((r) => r.value <= 0);
  const vals = v.rows.map((r) => (mirror ? -r.value : r.value));
  const maxP = Math.max(0, ...vals), maxN = Math.max(0, ...vals.map((x) => -x));
  const pad = W < 500 ? 88 : 110;
  const left = maxN ? pad : 4, right = W - (maxP ? pad : 4);
  const s = (right - left) / ((maxP + maxN) || 1);
  const zero = left + maxN * s;
  const parts = [];
  v.rows.forEach((r, i) => {
    const n = v.animate === false ? 0 : i + 1;
    const y = top + i * rowH;
    const t = r.tone || (r.value < 0 ? "loss" : "blue");
    const w = Math.max(Math.abs(r.value) * s, r.value ? 2 : 0);
    const neg = r.value < 0 && !mirror;
    const x = neg ? zero - w : zero;
    const txt = r.text != null ? r.text : fmtValue(r.value, unit, lang, r.dec ?? dec, v.signed);
    // labels sit above their bar, from the left edge, so long labels never run off a narrow drawing
    parts.push(`<g class="viz-row${sc(n)}"><text class="viz-row-label" x="4" y="${y + 13}">${esc(r.label)}</text>` +
      `<rect class="viz-bar t-${t} ${neg ? "grow-l" : "grow-r"}" x="${x.toFixed(1)}" y="${y + 20}" width="${w.toFixed(1)}" height="16" rx="3"/>` +
      `<text class="viz-val t-${t}" x="${(neg ? x - 6 : x + w + 6).toFixed(1)}" y="${y + 33}"${neg ? ' text-anchor="end"' : ""}>${esc(txt)}</text></g>`);
  });
  if (maxN && maxP) parts.unshift(`<line class="viz-axis" x1="${zero}" x2="${zero}" y1="${top + 16}" y2="${H}"/>`);
  return { svg: svgWrap(W, H, v.alt, id, parts.join("")), animated: v.animate !== false };
}

// ---------- flow: cards joined by arrows (a sequence), or side by side without arrows (a comparison). HTML, so text wraps. ----------
function renderFlow(v, lang, id) {
  if (!v.items?.length) throw new Error("viz: flow needs items");
  const arrows = v.arrows !== false;
  const anim = v.animate !== false && v.items.length > 1;
  const html = v.items.map((it, i) => {
    const n = anim ? i + 1 : 0;
    const card = `<div class="viz-flow-item t-${it.tone || "ink"}${sc(n)}">${it.label ? `<span class="viz-flow-label">${inl(it.label)}</span>` : ""}<p class="viz-flow-title">${inl(it.title)}</p>${it.text ? `<p class="viz-flow-text">${inl(it.text)}</p>` : ""}</div>`;
    return (i && arrows ? `<div class="viz-flow-arrow${sc(n)}" aria-hidden="true"></div>` : "") + card;
  }).join("");
  const cls = `viz-flowrow${arrows ? " has-arrows" : " is-compare"}${v.items.length > 4 && arrows ? " is-long" : ""}`;
  return { svg: `<div class="${cls}">${html}</div>`, animated: anim };
}

// ---------- image / source page / logos ----------
function imgTag(it, { cls = "", eager = false } = {}) {
  if (!it.src || !it.width || !it.height) throw new Error("viz: images need src, width and height");
  return `<img${cls ? ` class="${cls}"` : ""} src="${esc(it.src)}" width="${it.width}" height="${it.height}" alt="${esc(it.alt || "")}" ${eager ? "" : 'loading="lazy" '}decoding="async">`;
}
export function creditLine(c, lang, kindWord) {
  if (!c || !c.text || !c.licence) throw new Error("viz: every image needs credit.text and credit.licence");
  const C = COPY[lang];
  const src = c.url ? ` <a href="${esc(c.url)}" rel="noopener">${esc(c.urlLabel || new URL(c.url).hostname.replace(/^www\./, ""))}</a>.` : "";
  const dot = /[.!?)]$/.test(c.text.trim()) ? "" : ".";
  return `${kindWord ? `${esc(kindWord)}: ` : ""}${inl(c.text)}${dot} ${esc(C.licence)}: ${c.licenceUrl ? `<a href="${esc(c.licenceUrl)}" rel="noopener">${esc(c.licence)}</a>` : esc(c.licence)}.${src}`;
}
function renderImage(v, lang) {
  const C = COPY[lang];
  if (!v.alt) throw new Error("viz: every image needs alt text");
  const kind = v.kind || "photo";
  const chip = kind === "source" ? `<span class="viz-chip">${esc(C.sourcePage)}</span>` : "";
  const word = kind === "photo" ? C.photo : kind === "source" ? "" : C.image;
  const frame = kind === "source" ? " viz-browser" : "";
  return `<figure class="viz viz-image viz-${kind}">${chip}<div class="viz-media${frame}">${imgTag(v)}</div><figcaption>${v.caption ? `<p class="viz-cap">${inl(v.caption)}</p>` : ""}<p class="viz-prov">${creditLine(v.credit, lang, word)}</p></figcaption></figure>`;
}
function renderLogos(v, lang) {
  if (!v.items?.length) throw new Error("viz: logos need items");
  // An item without src is a neutral name chip: used when no logo with a clear licence could be found.
  const items = v.items.map((it) => it.src
    ? `<li>${imgTag({ ...it, alt: it.name })}<span>${esc(it.name)}</span></li>`
    : `<li><span class="viz-logo-chip" aria-hidden="true">${esc(it.name)}</span><span>${esc(it.role || it.name)}</span></li>`).join("");
  const credits = v.items.filter((it) => it.src).map((it) => `<li>${esc(it.name)}: ${creditLine(it.credit, lang)}</li>`).join("");
  return `<figure class="viz viz-logos"><ul class="viz-logo-row">${items}</ul><figcaption>${v.caption ? `<p class="viz-cap">${inl(v.caption)}</p>` : ""}${credits ? `<ul class="viz-credits">${credits}</ul>` : ""}</figcaption></figure>`;
}

// ---------- figure wrapper ----------
function figure(v, lang, id, { svg, animated }) {
  const C = COPY[lang];
  const steps = hasSteps(v) ? `<ol class="viz-steps">${v.steps.map((s, i) => `<li class="s${i + 1}">${inl(s.note)}</li>`).join("")}</ol>` : "";
  const nSteps = hasSteps(v) ? v.steps.length : v.rows?.length || v.items?.length || 0;
  const title = v.title ? `<p class="viz-title">${inl(v.title)}</p>` : "";
  return `<figure class="viz viz-${v.type}" id="${id}"${animated ? ` data-anim data-steps="${nSteps}" data-replay="${esc(C.replay)}"` : ""}${v.stepSeconds ? ` style="--viz-step:${Number(v.stepSeconds)}s"` : ""}>${title}<div class="viz-media">${svg}</div>${steps ? `<div class="viz-steps-wrap" aria-label="${esc(C.steps)}">${steps}</div>` : ""}<figcaption>${v.caption ? `<p class="viz-cap">${inl(v.caption)}</p>` : ""}${v.type === "flow" && !v.provenance ? "" : provenance(v.provenance, lang)}</figcaption></figure>`;
}

// Each SVG figure is drawn twice: 640 wide for tablets and desktops, and about 360 wide for phones, so text
// stays readable instead of shrinking. "compact" in a block overrides fields for the phone version only
// (for example fewer marks); "compact": false keeps one drawing.
function both(fn, v, lang, id, narrowW = 360) {
  const wide = fn(v, lang, id, 640);
  if (v.compact === false) return wide;
  const c = v.compact || {};
  const narrow = fn({ ...v, ...c }, lang, `${id}-n`, c.width || narrowW);
  return { svg: `<div class="viz-wide">${wide.svg}</div><div class="viz-narrow">${narrow.svg}</div>`, animated: wide.animated };
}

export function renderViz(v, lang = "en", id = "viz") {
  switch (v.type) {
    case "chart": return figure(v, lang, id, both(renderChart, v, lang, id));
    case "candle-build": return figure(v, lang, id, both(renderCandleBuild, v, lang, id, 390));
    case "pairs": return figure(v, lang, id, both(renderPairs, v, lang, id));
    case "bars": return figure(v, lang, id, both(renderBars, v, lang, id));
    case "flow": return figure(v, lang, id, renderFlow(v, lang, id));
    case "image": return renderImage(v, lang);
    case "logos": return renderLogos(v, lang);
    default: throw new Error(`viz: unknown type "${v.type}"`);
  }
}

// Replace every ```viz block in a markdown body. Output is one line so markdown keeps it as raw HTML.
export function renderVisuals(md, { lang = "en", file = "" } = {}) {
  let n = 0;
  const base = path.basename(file, ".md").replace(/^.*--/, "").replace(/^\d+-/, "") || "viz";
  return md.replace(/^```viz[ \t]*\n([\s\S]*?)\n```[ \t]*$/gm, (_, json) => {
    let v;
    try { v = JSON.parse(json); } catch (e) { throw new Error(`viz: bad JSON in ${file}: ${e.message}`); }
    try {
      return "\n" + renderViz(v, lang, `v-${base}-${++n}`).replace(/\n+/g, " ") + "\n";
    } catch (e) { throw new Error(`${e.message} (in ${file})`); }
  });
}
