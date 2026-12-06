import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { renderVisuals, renderViz, fmtMoney, fmtPct, fmtNum, inl, loadData, IMG_DIR, DATA_DIR } from "../lib/visuals.js";

const root = path.dirname(path.dirname(new URL(import.meta.url).pathname));
const MINUS = "−";
const block = (o) => "```viz\n" + JSON.stringify(o) + "\n```";
const line = { type: "chart", x: "index", alt: "A line", series: [{ kind: "line", data: [[0, 1], [1, 2]] }] };

test("money and percent formats follow each language", () => {
  assert.equal(fmtMoney(-20, "en"), `${MINUS}$20`);
  assert.equal(fmtMoney(-20, "es"), `${MINUS}20 $`);
  assert.equal(fmtMoney(60200, "en"), "$60,200");
  assert.equal(fmtMoney(60200, "es"), "60.200 $");
  assert.equal(fmtNum(2000, "es"), "2000");
  assert.equal(fmtMoney(47.5, "es", 2), "47,50 $");
  assert.equal(fmtPct(186, "en", 0, true), "+186%");
  assert.equal(fmtPct(-18, "es"), `${MINUS}18 %`);
});

test("negative amounts written with a minus sign are always red", () => {
  assert.match(inl(`Down ${MINUS}$20 on the trade`), /<span class="neg">−\$20<\/span>/);
  assert.match(inl(`pierde ${MINUS}80 $`), /<span class="neg">−80 \$<\/span>/);
  assert.match(inl(`(${MINUS}18%)`), /<span class="neg">−18%<\/span>/);
});

test("every chart states where its numbers come from", () => {
  assert.throws(() => renderViz(line), /provenance/);
  assert.throws(() => renderViz({ ...line, provenance: { sources: [{ name: "One source" }] } }), /two sources/);
  assert.match(renderViz({ ...line, provenance: { constructed: true } }), /Constructed example/);
  assert.match(renderViz({ ...line, provenance: { constructed: true } }, "es"), /Ejemplo construido/);
  assert.throws(() => renderViz({ ...line, alt: "", provenance: { math: true } }), /alt text/);
});

test("images need alt text, size and a credit with licence", () => {
  const img = { type: "image", src: "/visuals/x.webp", width: 10, height: 10, alt: "x" };
  assert.throws(() => renderViz(img), /credit/);
  const ok = renderViz({ ...img, credit: { text: "Someone", licence: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:X.jpg" } });
  assert.match(ok, /loading="lazy"/);
  assert.match(ok, /CC BY 4.0/);
  const logos = renderViz({ type: "logos", items: [{ name: "Acme", src: "/visuals/a.svg", width: 40, height: 40, credit: { text: "Acme", licence: "Public domain" } }] });
  assert.match(logos, /Acme: Acme\. Licence: Public domain\./);
});

test("loss bars are red and gain bars green", () => {
  const html = renderViz({ type: "pairs", alt: "p", leftTitle: "Fall", rightTitle: "Gain", rows: [{ label: "r", a: -50, b: 100 }], provenance: { math: true } });
  assert.match(html, /viz-val t-loss[^>]*>−50%/);
  assert.match(html, /viz-val t-gain[^>]*>\+100%/);
});

test("animated figures carry step notes and a final static state", () => {
  const html = renderViz({ ...line, series: [{ kind: "line", step: 1, breaks: [1], data: [[0, 1], [1, 2], [2, 3]] }], steps: [{ note: "a" }, { note: "b" }], provenance: { constructed: true } });
  assert.match(html, /data-anim/);
  assert.match(html, /<li class="s1">a<\/li><li class="s2">b<\/li>/);
  assert.match(html, /class="viz-line t-ink draw s2"/);
});

test("renderVisuals keeps output on one line so markdown leaves it alone", () => {
  const out = renderVisuals(`Text\n\n${block({ ...line, provenance: { math: true } })}\n\nMore`, { lang: "en", file: "x--010-demo.md" });
  const fig = out.split("\n").find((l) => l.startsWith("<figure"));
  assert.ok(fig && fig.endsWith("</figure>"));
  assert.match(fig, /id="v-demo-1"/);
});

// Content checks over the real lessons
const lessonFiles = (dir) => fs.readdirSync(path.join(root, dir, "course")).filter((f) => f.endsWith(".md")).map((f) => path.join(root, dir, "course", f));
const vizCount = (s) => (s.match(/^```viz/gm) || []).length;

test("every lesson visual renders, in both languages, with the same number of figures", () => {
  for (const f of lessonFiles("content")) {
    const en = fs.readFileSync(f, "utf8");
    const esFile = f.replace(`${path.sep}content${path.sep}`, `${path.sep}content-es${path.sep}`);
    const es = fs.existsSync(esFile) ? fs.readFileSync(esFile, "utf8") : "";
    assert.equal(vizCount(es), vizCount(en), `${path.basename(f)}: English and Spanish should have the same visuals`);
    if (vizCount(en)) {
      assert.doesNotThrow(() => renderVisuals(en, { lang: "en", file: f }));
      assert.doesNotThrow(() => renderVisuals(es, { lang: "es", file: esFile }));
    }
  }
});

test("lesson images exist, are small and are referenced with their real size", () => {
  const used = new Set();
  for (const f of [...lessonFiles("content"), ...lessonFiles("content-es")]) {
    for (const m of fs.readFileSync(f, "utf8").matchAll(/"src": "\/visuals\/([^"]+)"/g)) used.add(m[1]);
  }
  for (const name of used) {
    const file = path.join(IMG_DIR, name);
    assert.ok(fs.existsSync(file), `missing image ${name}`);
    assert.ok(fs.statSync(file).size < 250 * 1024, `${name} is over 250 KB: compress it`);
  }
});

test("market data files name at least two sources and when they were checked", () => {
  for (const f of fs.readdirSync(DATA_DIR).filter((x) => x.endsWith(".json"))) {
    const { meta, rows } = loadData(f.replace(/\.json$/, ""));
    assert.ok(meta.sources?.length >= 2, `${f}: needs two sources`);
    assert.match(meta.checked || "", /^\d{4}-\d{2}-\d{2}$/, `${f}: needs a checked date`);
    assert.ok(rows.length > 0);
  }
});

test("lesson visuals never use the gold accent", () => {
  const css = fs.readFileSync(path.join(root, "src", "visuals.css"), "utf8");
  assert.doesNotMatch(css, /--gold/);
});

test("bars: losses and costs are red, with a minus sign, also when every bar is negative", () => {
  const mixed = renderViz({ type: "bars", alt: "x", unit: "$", provenance: { math: true }, rows: [{ label: "a", value: 20 }, { label: "b", value: -20 }] }, "en");
  assert.match(mixed, /viz-bar t-loss/);
  assert.match(mixed, />−\$20</);
  const costs = renderViz({ type: "bars", alt: "x", unit: "$", provenance: { math: true }, rows: [{ label: "fees", value: -400 }] }, "es");
  assert.match(costs, /viz-bar t-loss grow-r/);
  assert.match(costs, />−400 \$</);
  assert.throws(() => renderViz({ type: "bars", alt: "x", rows: [{ label: "a", value: 1 }] }), /provenance/);
});

test("flow: cards in order, arrows between them, animated one card at a time", () => {
  const html = renderViz({ type: "flow", title: "t", items: [{ title: "One" }, { title: "Two", tone: "loss" }] }, "en");
  assert.match(html, /viz-flow-item t-ink s1/);
  assert.match(html, /viz-flow-arrow s2/);
  assert.match(html, /viz-flow-item t-loss s2/);
  assert.match(html, /data-anim/);
  const cmp = renderViz({ type: "flow", arrows: false, items: [{ title: "A" }, { title: "B" }] }, "en");
  assert.doesNotMatch(cmp, /viz-flow-arrow/);
});
