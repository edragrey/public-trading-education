import test from "node:test";
import assert from "node:assert/strict";
import { createDigestHandler } from "../api/briefings-digest.js";
import { OWNER_COOKIE, ownerCookie } from "../lib/owner-gate.js";

const env = { AUTH_SECRET: "test-secret-123", OWNER_PASSWORD: "pw", SUPABASE_BRIEFINGS_READ_URL: "postgres://user:SECRETPASS@host/db" };
const now = () => new Date("2026-12-09T10:00:00Z");
const rows = [
  { kind: "x", name: "@a", title: "Quantum risk", thesis: "Quantum computers could break elliptic curve keys eventually.", summary: "", themes: [], assets: ["BTC"], sentiment: "bullish", url: "https://x.com/a/status/1", at: "2026-12-09T08:00:00Z" },
  { kind: "x", name: "@b", title: "Quantum fud", thesis: "Warnings about quantum computing and cryptography fed fear.", summary: "", themes: [], assets: ["BTC"], sentiment: "bearish", url: "https://x.com/b/status/2", at: "2026-12-09T07:00:00Z" },
  { kind: "youtube", name: "@c", title: "Fed decision", thesis: "The Fed rate decision is the key event this week.", summary: "", themes: [], assets: [], sentiment: "neutral", url: "https://www.youtube.com/watch?v=abc", at: "2026-12-09T06:00:00Z" },
];
const ownerReq = async () => {
  const cookie = (await ownerCookie(new Request("https://www.vendara.app/"), env)).split(";")[0];
  return new Request("https://www.vendara.app/api/briefings-digest", { headers: { cookie } });
};
const anon = new Request("https://www.vendara.app/api/briefings-digest");

test("refuses signed-out visitors and an ungated site", async () => {
  const load = async () => { throw new Error("must not read"); };
  assert.equal((await createDigestHandler({ env, load, now })(anon)).status, 401);
  assert.equal((await createDigestHandler({ env: { SUPABASE_BRIEFINGS_READ_URL: env.SUPABASE_BRIEFINGS_READ_URL }, load, now })(anon)).status, 404);
});

test("503 when the read-only connection is not set", async () => {
  const res = await createDigestHandler({ env: { ...env, SUPABASE_BRIEFINGS_READ_URL: "" }, load: async () => rows, now })(await ownerReq());
  assert.equal(res.status, 503);
});

test("owner gets one global digest, private headers, no secrets", async () => {
  const res = await createDigestHandler({ env, load: async () => rows, now })(await ownerReq());
  assert.equal(res.status, 200);
  assert.equal(res.headers.get("cache-control"), "private, no-store");
  const text = await res.text();
  assert.ok(!text.includes("SECRETPASS"));
  const { digest } = JSON.parse(text);
  assert.ok(digest.paragraphs.length > 0 && digest.bottomLine);
  assert.equal(digest.coverage.xPosts, 2);
  assert.equal(digest.coverage.videos, 1);
});

test("a failing read returns 503 without leaking the error", async () => {
  const res = await createDigestHandler({ env, load: async () => { throw new Error("password SECRETPASS rejected"); }, now })(await ownerReq());
  assert.equal(res.status, 503);
  assert.ok(!(await res.text()).includes("SECRETPASS"));
});
