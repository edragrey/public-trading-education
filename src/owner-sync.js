// Owner mode (whole site private): keeps this browser's progress in step with the owner's private copy on the
// Desk (/desk/api/vendara-progress), so Today, ticked lessons, quiz answers and glossary marks follow you to any
// device. Pulls on every page load, pushes a few seconds after anything changes and when the page is closed.
import { SYNC_KEYS, resolveKey } from "./progress-merge.js";

const URL_ = "/desk/api/vendara-progress";
const SNAP = "tb-sync-snap-v1"; // { rev, values: { key: raw string } } as of the last sync
const raw = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
const parse = (s) => { if (s === null || s === undefined) return undefined; try { return JSON.parse(s); } catch (e) { return undefined; } };
const put = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
const snapshot = () => { const s = parse(raw(SNAP)); return s && typeof s === "object" ? { rev: Number(s.rev) || 0, values: s.values || {} } : { rev: -1, values: {} }; };
const dirty = () => { const s = snapshot(); return SYNC_KEYS.some((k) => (raw(k) ?? null) !== (s.values[k] ?? null)); };

let busy = false;
async function sync({ reload = false, keepalive = false } = {}) {
  if (busy) return;
  busy = true;
  try {
    const got = await fetch(URL_, { credentials: "same-origin", cache: "no-store" });
    if (!got.ok) return;
    let server = await got.json();
    for (let attempt = 0; attempt < 2; attempt++) {
      const snap = snapshot();
      const serverChanged = server.rev !== snap.rev;
      const keys = {};
      let changedHere = false;
      for (const k of SYNC_KEYS) {
        const localRaw = raw(k);
        const value = resolveKey(k, parse(localRaw), server.keys?.[k], (localRaw ?? null) !== (snap.values[k] ?? null), serverChanged);
        if (value === undefined) continue;
        keys[k] = value;
        const s = JSON.stringify(value);
        if (s !== localRaw) { put(k, s); changedHere = true; }
      }
      let rev = server.rev;
      if (JSON.stringify(keys) !== JSON.stringify(server.keys || {})) {
        const res = await fetch(URL_, { method: "PUT", credentials: "same-origin", keepalive, headers: { "content-type": "application/json" }, body: JSON.stringify({ baseRev: server.rev, keys }) });
        if (res.status === 409) { const body = await res.json().catch(() => ({})); if (body.doc) { server = body.doc; continue; } return; }
        if (!res.ok) return;
        rev = (await res.json()).rev;
      }
      put(SNAP, JSON.stringify({ rev, values: Object.fromEntries(SYNC_KEYS.map((k) => [k, raw(k)])) }));
      // Pages read their progress once when they open; show the merged copy if it changed here.
      if (changedHere && reload) {
        const last = Number(sessionStorage.getItem("tb-sync-reload") || 0);
        if (Date.now() - last > 15000) { sessionStorage.setItem("tb-sync-reload", String(Date.now())); location.reload(); }
      }
      return;
    }
  } catch (e) {
    // Offline or signed out: progress stays in this browser and syncs next time.
  } finally {
    busy = false;
  }
}

sync({ reload: true });
setInterval(() => { if (dirty()) sync(); }, 4000);
addEventListener("pagehide", () => { if (dirty()) sync({ keepalive: true }); });
