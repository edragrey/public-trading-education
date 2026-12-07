// Owner gate: the whole site (lessons and the Desk under /desk/) is private to one person.
// It switches on only when both AUTH_SECRET and OWNER_PASSWORD are set in Vercel, so a half-configured
// deploy behaves exactly as before. Web Crypto only, so it runs in Routing Middleware and in functions.
import { readCookie, signSession, verifySession } from "./token.js";

export const OWNER_COOKIE = "vendara_owner";
export const OWNER_UID = "owner";
export const OWNER_DAYS = 30;

export const ownerGateOn = (env) => Boolean(env.AUTH_SECRET && env.OWNER_PASSWORD);

// What a signed-out visitor may load: the sign-in page, the sign-in endpoint and the few files that page needs.
const OPEN = new Set([
  "/login/", "/login", "/es/login/", "/es/login",
  "/api/auth/owner", "/api/auth/owner/",
  "/style.css", "/vendara-header.css", "/theme.js", "/vendara-logo.png", "/vendara-logo-dark.png", "/vendara-icon.png", "/favicon.ico", "/robots.txt",
]);
export const isOpenPath = (pathname) => OPEN.has(pathname);

export async function isOwner(request, env) {
  const s = await verifySession(readCookie(request.headers.get("cookie"), OWNER_COOKIE), env.AUTH_SECRET);
  return s?.uid === OWNER_UID;
}

// Only same-site paths, so the sign-in page can never bounce someone to another website.
export function safeNext(value) {
  const v = String(value || "");
  if (!v.startsWith("/") || v.startsWith("//") || v.includes("\\") || /[\r\n]/.test(v)) return "/";
  return v;
}

// The cookie covers vendara.app and its subdomains, so desk.vendara.app accepts the same sign-in.
function cookieDomain(request) {
  const host = new URL(request.url).hostname;
  return host === "vendara.app" || host.endsWith(".vendara.app") ? "; Domain=vendara.app" : "";
}
const secure = (request) => (new URL(request.url).protocol === "https:" ? "; Secure" : "");

export async function ownerCookie(request, env) {
  const token = await signSession(OWNER_UID, env.AUTH_SECRET, OWNER_DAYS);
  return `${OWNER_COOKIE}=${token}; Path=/; Max-Age=${OWNER_DAYS * 86400}; HttpOnly; SameSite=Lax${secure(request)}${cookieDomain(request)}`;
}
export const clearOwnerCookie = (request) => `${OWNER_COOKIE}=; Path=/; Max-Age=0; HttpOnly; SameSite=Lax${secure(request)}${cookieDomain(request)}`;

// Constant-time comparison of the typed password with OWNER_PASSWORD (both hashed first, so length leaks nothing).
export async function passwordMatches(given, expected) {
  if (!expected || typeof given !== "string") return false;
  const enc = new TextEncoder();
  const [a, b] = await Promise.all([given, expected].map((s) => crypto.subtle.digest("SHA-256", enc.encode(s))));
  const x = new Uint8Array(a), y = new Uint8Array(b);
  let diff = 0;
  for (let i = 0; i < x.length; i++) diff |= x[i] ^ y[i];
  return diff === 0;
}
