import test from "node:test";
import assert from "node:assert/strict";
import { migrateCompleted, migrateLearn, migrateQuiz, migrateStorage, RENAMES } from "../src/lesson-renames.js";
import { resolveKey } from "../src/progress-merge.js";
import { cleanState } from "../src/learn-model.js";

const OLD = "investing-vs-trading-and-etfs";

test("a ticked old lesson ticks both new halves, once", () => {
  assert.deepEqual(migrateCompleted(["a", OLD, "b"]), ["a", "investing-vs-trading", "what-an-etf-is", "b"]);
  assert.deepEqual(migrateCompleted(migrateCompleted([OLD])), ["investing-vs-trading", "what-an-etf-is"]);
  assert.deepEqual(migrateCompleted(["x"]), ["x"]);
});

test("daily-session state moves to the new lessons and cards", () => {
  const s = {
    v: 1, goal: 4, sessions: {},
    intro: { [OLD]: "2026-12-01", other: "2026-12-02" },
    cards: { [`${OLD}#c0`]: { box: 2, due: "2026-12-09" }, [`${OLD}#c3`]: { box: 1, due: "2026-12-08" }, [`${OLD}#m0`]: { box: 0, due: "2026-12-07" } },
    log: [["2026-12-01", `${OLD}#c0`, 1], ["2026-12-01", `${OLD}#c2`, 0], ["2026-12-01", "s:abc", 1], ["2026-12-01", `${OLD}#m0`, 1]],
  };
  const m = migrateLearn(s);
  assert.equal(m.intro["investing-vs-trading"], "2026-12-01");
  assert.equal(m.intro["what-an-etf-is"], "2026-12-01");
  assert.equal(m.intro[OLD], undefined);
  assert.deepEqual(m.cards["what-an-etf-is#c1"], { box: 2, due: "2026-12-09" });
  assert.deepEqual(m.cards["investing-vs-trading#c2"], { box: 1, due: "2026-12-08" });
  assert.equal(Object.keys(m.cards).length, 2);
  assert.deepEqual(m.log, [["2026-12-01", "what-an-etf-is#c1", 1], ["2026-12-01", "investing-vs-trading#c1", 0], ["2026-12-01", "s:abc", 1]]);
  assert.deepEqual(migrateLearn(m), m); // idempotent
  assert.ok(cleanState(m).cards["what-an-etf-is#c1"]); // still valid for the model
});

test("old quiz answers follow the URL", () => {
  assert.deepEqual(migrateQuiz({ [`/course/start-here/${OLD}/#0`]: 1, [`/es/course/start-here/${OLD}/steps/#1`]: 0 }),
    { "/course/start-here/investing-vs-trading/#0": 1, "/es/course/start-here/investing-vs-trading/steps/#1": 0 });
});

test("a sync merge that brings back the old slug is migrated again", () => {
  const server = [OLD, "x"], local = ["investing-vs-trading", "what-an-etf-is"];
  assert.deepEqual(resolveKey("tb-course-completed-v1", local, server, true, true).sort(), ["investing-vs-trading", "what-an-etf-is", "x"].sort());
  assert.deepEqual(resolveKey("tb-course-completed-v1", local, server, false, true).sort(), ["investing-vs-trading", "what-an-etf-is", "x"].sort());
});

test("migrateStorage rewrites saved progress in place", () => {
  const data = { "tb-course-completed-v1": JSON.stringify([OLD]), "tb-quiz-v1": "{bad" };
  const storage = { getItem: (k) => data[k] ?? null, setItem: (k, v) => { data[k] = v; } };
  migrateStorage(storage);
  assert.deepEqual(JSON.parse(data["tb-course-completed-v1"]), ["investing-vs-trading", "what-an-etf-is"]);
});

test("every renamed card points at a lesson that exists", async () => {
  const fs = await import("node:fs");
  const slugs = new Set(fs.readdirSync(new URL("../content/course/", import.meta.url)).map((f) => f.replace(/\.md$/, "").replace(/^.*--/, "").replace(/^\d+-/, "")));
  for (const r of Object.values(RENAMES)) {
    for (const n of r.to) assert.ok(slugs.has(n), n);
    for (const id of Object.values(r.cards)) assert.ok(slugs.has(id.split("#")[0]), id);
  }
});
