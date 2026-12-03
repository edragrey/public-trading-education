// Shared briefing rules for the public page and the read-only API.
// Rows are public research notes. Keep this file free of secrets and of any write path.

export const LIST_LIMIT = 120;

// UUID text, including the version and variant nibbles, so a path segment cannot smuggle another query.
export const BRIEFING_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function briefingId(value) {
  const id = String(value || "").trim().toLowerCase();
  return BRIEFING_ID.test(id) ? id : "";
}

export function sortBriefings(rows) {
  return [...rows].sort((a, b) => {
    const byDate = String(b.brief_date ?? b.briefDate ?? "").localeCompare(String(a.brief_date ?? a.briefDate ?? ""));
    if (byDate) return byDate;
    return String(b.updated_at ?? b.updatedAt ?? "").localeCompare(String(a.updated_at ?? a.updatedAt ?? ""));
  });
}

// Filters compare the public card shape: period, agentName, category.
export function filterBriefings(items, { period = "", agent = "", category = "" } = {}) {
  const wantedPeriod = String(period || "");
  const wantedAgent = String(agent || "");
  const wantedCategory = String(category || "");
  return items.filter((item) => {
    if (wantedPeriod && item.period !== wantedPeriod) return false;
    if (wantedAgent && item.agentName !== wantedAgent) return false;
    if (wantedCategory && item.category !== wantedCategory) return false;
    return true;
  });
}
