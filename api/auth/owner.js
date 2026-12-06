// Owner sign-in. POST (form): password + next -> sets the owner cookie and goes to next.
// POST with logout=1 -> clears it. Does nothing unless the owner gate is switched on.
import { clearOwnerCookie, ownerCookie, ownerGateOn, passwordMatches, safeNext } from "../../lib/owner-gate.js";

const back = (location, cookie) => {
  const headers = { location, "cache-control": "no-store" };
  const res = new Response(null, { status: 303, headers });
  if (cookie) res.headers.append("set-cookie", cookie);
  return res;
};

export function createOwnerHandler({ env = process.env, wait = (ms) => new Promise((r) => setTimeout(r, ms)) } = {}) {
  return async function post(request) {
    if (!ownerGateOn(env)) return new Response("Sign-in is not switched on.", { status: 404 });
    const origin = request.headers.get("origin");
    if (origin && new URL(origin).host !== new URL(request.url).host) return new Response("Bad origin.", { status: 403 });
    let form;
    try { form = await request.formData(); } catch { form = new FormData(); }
    if (form.get("logout")) return back("/login/?out=1", clearOwnerCookie(request));
    const next = safeNext(form.get("next"));
    if (!(await passwordMatches(String(form.get("password") || ""), env.OWNER_PASSWORD))) {
      await wait(800); // slows down guessing
      return back(`/login/?wrong=1&next=${encodeURIComponent(next)}`);
    }
    return back(next, await ownerCookie(request, env));
  };
}

export const POST = createOwnerHandler();
