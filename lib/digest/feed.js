// Read-only feed of X and YouTube summaries from the Vendara Supabase project.
// Uses the briefings_reader role (SELECT only) through SUPABASE_BRIEFINGS_READ_URL, and every query runs
// inside a READ ONLY transaction. Never log or return the connection string.
import pg from "pg";

export const feedConfigured = (env = process.env) => Boolean(String(env.SUPABASE_BRIEFINGS_READ_URL || "").trim());

export async function loadChatterRows(asOf, env = process.env) {
  const connectionString = String(env.SUPABASE_BRIEFINGS_READ_URL || "").trim();
  if (!connectionString) return [];
  const until = new Date(asOf);
  const since = new Date(until.getTime() - 48 * 3_600_000);
  const client = new pg.Client({ connectionString, connectionTimeoutMillis: 5_000, ssl: { rejectUnauthorized: false } });
  await client.connect();
  try {
    await client.query("BEGIN READ ONLY");
    await client.query("SET LOCAL statement_timeout = 8000");
    const { rows } = await client.query(
      `SELECT source_type, channel_handle, channel_name, title, thesis, url, themes, assets, sentiment,
              left(summary_markdown, 1500) AS summary_markdown,
              COALESCE(published_at, created_at) AS at
         FROM public.video_summaries
        WHERE COALESCE(published_at, created_at) > $1 AND COALESCE(published_at, created_at) <= $2
          AND source_type IN ('x', 'youtube')
        ORDER BY COALESCE(published_at, created_at) DESC LIMIT 500`, [since, until]);
    return rows.map((r) => ({
      kind: r.source_type === "youtube" ? "youtube" : "x",
      name: String(r.channel_handle || r.channel_name || ""),
      title: String(r.title ?? ""), thesis: String(r.thesis ?? ""),
      summary: r.summary_markdown ? String(r.summary_markdown) : null,
      themes: Array.isArray(r.themes) ? r.themes.map(String) : [],
      assets: Array.isArray(r.assets) ? r.assets.map(String) : [],
      sentiment: r.sentiment ? String(r.sentiment) : null,
      url: r.url ? String(r.url) : null, at: new Date(r.at).toISOString(),
    }));
  } finally {
    await client.query("ROLLBACK").catch(() => undefined);
    await client.end().catch(() => undefined);
  }
}
