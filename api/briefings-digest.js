// Owner-only: one global summary of what the tracked X accounts and YouTube channels said in the last 48 hours.
// The private rows are read with the read-only role. Refuses to answer unless the owner gate is on and the
// request carries the owner cookie, even though the middleware already enforces the same.
import { json } from "./_lib/http.js";
import { isOwner, ownerGateOn } from "../lib/owner-gate.js";
import { chatterItemsFromRows, ruleChatterDigest } from "../lib/digest/chatter-digest.js";
import { feedConfigured, loadChatterRows } from "../lib/digest/feed.js";

const PRIVATE = { "cache-control": "private, no-store", "x-robots-tag": "noindex, nofollow, noarchive" };

export function createDigestHandler({ env = process.env, load = loadChatterRows, now = () => new Date() } = {}) {
  return async function GET(request) {
    if (request.method && request.method !== "GET") return json({ error: "method" }, 405, PRIVATE);
    if (!ownerGateOn(env)) return json({ error: "not_found" }, 404, PRIVATE);
    if (!(await isOwner(request, env))) return json({ error: "Sign in required." }, 401, PRIVATE);
    if (!feedConfigured(env)) return json({ error: "unavailable", reason: "feed_not_configured" }, 503, PRIVATE);
    try {
      const asOf = now().toISOString();
      const items = chatterItemsFromRows(await load(asOf, env), asOf);
      return json({ asOf, digest: ruleChatterDigest(items) }, 200, PRIVATE);
    } catch (error) {
      console.error("briefings-digest", error?.code || "read_failed");
      return json({ error: "unavailable" }, 503, PRIVATE);
    }
  };
}

export const GET = createDigestHandler();
