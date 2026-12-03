// Public read of public.agent_briefings. SELECT only, with the publishable key.
// Do not point this at a service-role key, and do not add insert, update, delete, or rpc calls.
import { createClient } from "@supabase/supabase-js";
import { json } from "./_lib/http.js";
import { LIST_LIMIT, briefingId, sortBriefings } from "../src/briefing-model.js";
import { publicDetail, publicListItem } from "../lib/briefings.js";

const COLUMNS = "id,brief_date,agent_name,category,period,title,tags,markdown_body,updated_at";

export function readSupabaseConfig(env = process.env) {
  const url = String(env.SUPABASE_URL || "").trim();
  const key = String(env.SUPABASE_PUBLISHABLE_KEY || env.SUPABASE_ANON_KEY || "").trim();
  if (!url || !key) return null;
  let parsed;
  try { parsed = new URL(url); } catch { return null; }
  if (parsed.protocol !== "https:" || !parsed.hostname.endsWith(".supabase.co")) return null;
  return { url: parsed.origin, key };
}

export function supabaseFromEnv(env = process.env) {
  const config = readSupabaseConfig(env);
  if (!config) return null;
  return createClient(config.url, config.key, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
}

async function loadRows(client, id) {
  if (id) {
    const { data, error } = await client.from("agent_briefings").select(COLUMNS).eq("id", id).maybeSingle();
    if (error) throw new Error("query_failed");
    return { row: data };
  }
  const { data, error, count } = await client.from("agent_briefings").select(COLUMNS, { count: "exact" }).order("brief_date", { ascending: false }).order("updated_at", { ascending: false }).limit(LIST_LIMIT);
  if (error) throw new Error("query_failed");
  return { rows: Array.isArray(data) ? data : [], truncated: Number(count) > (data?.length || 0) };
}

export function createBriefingsHandler({ client, env = process.env } = {}) {
  return async function GET(request) {
    if (request.method && request.method !== "GET") return json({ error: "method" }, 405);
    const supabase = client || supabaseFromEnv(env);
    if (!supabase) return json({ error: "unavailable" }, 503);
    const idParam = new URL(request.url).searchParams.get("id");
    const id = idParam ? briefingId(idParam) : "";
    if (idParam && !id) return json({ error: "not_found" }, 404);
    try {
      if (id) {
        const { row } = await loadRows(supabase, id);
        const briefing = row ? publicDetail(row) : null;
        if (!briefing) return json({ error: "not_found" }, 404);
        return json({ briefing }, 200, { "cache-control": "public, max-age=60, stale-while-revalidate=120" });
      }
      const { rows, truncated } = await loadRows(supabase, "");
      const briefings = sortBriefings(rows).map(publicListItem).filter(Boolean);
      return json({ briefings, truncated }, 200, { "cache-control": "public, max-age=60, stale-while-revalidate=120" });
    } catch (error) {
      console.error("briefings", error?.code || "query_failed");
      return json({ error: "unavailable" }, 503);
    }
  };
}

export const GET = createBriefingsHandler();
