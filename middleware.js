// Vercel Routing Middleware.
// 1. Owner gate (AUTH_SECRET + OWNER_PASSWORD set): every page, file and API needs the owner's sign-in,
//    except the sign-in page itself. This also covers /desk/, which is forwarded to the Desk project.
// 2. Otherwise, the older optional accounts gate for lessons (does nothing until accounts are switched on).
import { next, rewrite } from "@vercel/functions";
import access from "./access.config.js";
import { SESSION_COOKIE, accountsEnabled, isFreePath, readCookie, verifySession } from "./lib/token.js";
import { isOpenPath, isOwner, ownerGateOn } from "./lib/owner-gate.js";

export const config = { matcher: ["/:path*"] };

const PRIVATE_HEADERS = { "cache-control": "private, no-store", "x-robots-tag": "noindex, nofollow, noarchive" };
// The Desk is a separate Vercel project. For the signed-in owner, /desk/* is proxied to it here,
// because a vercel.json rewrite after this middleware was not applied (the lessons 404 page showed instead).
export const DESK_ORIGIN = "https://crypto-command-center-steel.vercel.app";

export function deskTarget(url) {
  if (url.pathname !== "/desk" && !url.pathname.startsWith("/desk/")) return null;
  const path = url.pathname === "/desk" ? "/desk/" : url.pathname;
  return new URL(path + url.search, DESK_ORIGIN);
}

export async function ownerGate(request, env) {
  const url = new URL(request.url);
  if (isOpenPath(url.pathname)) return next({ headers: { "x-robots-tag": "noindex, nofollow, noarchive" } });
  if (await isOwner(request, env)) {
    const desk = deskTarget(url);
    if (desk) return rewrite(desk, { headers: PRIVATE_HEADERS });
    return next({ headers: PRIVATE_HEADERS });
  }
  if (url.pathname.startsWith("/api/") || url.pathname.startsWith("/desk/api/") || request.method !== "GET") {
    return new Response(JSON.stringify({ error: "Sign in required." }), {
      status: 401,
      headers: { "content-type": "application/json; charset=utf-8", ...PRIVATE_HEADERS },
    });
  }
  const to = new URL("/login/", url);
  to.searchParams.set("next", url.pathname + url.search);
  return new Response(null, { status: 302, headers: { location: to.toString(), ...PRIVATE_HEADERS } });
}

export default async function middleware(request) {
  const env = process.env;
  if (ownerGateOn(env)) return ownerGate(request, env);
  const url = new URL(request.url);
  if (!/^\/(es\/)?course\/[^/]+\/.+/.test(url.pathname)) return next();
  if (!accountsEnabled(env) || isFreePath(url.pathname, access)) return next();
  const session = await verifySession(readCookie(request.headers.get("cookie"), SESSION_COOKIE), env.AUTH_SECRET);
  if (session) return next({ headers: { "cache-control": "private, no-store" } });
  const to = new URL(url.pathname.startsWith("/es/") ? "/es/account/" : "/account/", url);
  const topic = url.searchParams.get("topic");
  to.searchParams.set("next", url.pathname + (topic && /^[a-z0-9-]+$/.test(topic) ? `?topic=${topic}` : ""));
  return Response.redirect(to, 302);
}
