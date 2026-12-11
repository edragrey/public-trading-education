// Link a recent briefing to a lesson only when the briefing names a recognisable topic.
import { briefingId, sortBriefings } from './briefing-model.js';

const TOPICS = [
  { pattern: /\b(vix|volatility index)\b/i, slug: 'the-vix' },
  { pattern: /\b(federal reserve|fomc|interest rates?|rate (?:cut|hike)|fed (?:chair|meeting|decision|rate))\b/i, slug: 'macro-central-banks-rates-and-money' },
  { pattern: /\b(inflation|cpi|consumer price index)\b/i, slug: 'shock-hotter-inflation' },
  { pattern: /\b(oil|brent|crude)\b/i, slug: 'shock-oil-supply-disruption' },
  { pattern: /\b(gold|real yields?)\b/i, slug: 'gold-and-real-rates' },
  { pattern: /\b(memecoins?|meme coins?|narratives?)\b/i, slug: 'narratives-and-hype-cycles' },
  { pattern: /\b(bitcoin|btc)\b.*\b(bear market|cycle|drawdown|halving)\b|\b(bear market|cycle|drawdown|halving)\b.*\b(bitcoin|btc)\b/i, slug: 'bitcoin-bear-markets-in-numbers' },
  { pattern: /\b(liquidity|market depth|order book)\b/i, slug: 'liquidity-why-a-price-really-moves' },
];

export function matchRecentBriefing(items, lessons, now = new Date()) {
  const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  for (const item of sortBriefings(Array.isArray(items) ? items : [])) {
    if (!briefingId(item.id) || !/^\d{4}-\d{2}-\d{2}$/.test(item.briefDate || '')) continue;
    const date = Date.parse(`${item.briefDate}T00:00:00Z`);
    if (!Number.isFinite(date) || new Date(date).toISOString().slice(0, 10) !== item.briefDate || date > today || today - date > 7 * 86_400_000) continue;
    const text = [item.title, item.excerpt, ...(Array.isArray(item.tags) ? item.tags : [])].join(' ');
    for (const topic of TOPICS) {
      const lesson = lessons.find((entry) => entry.slug === topic.slug);
      if (lesson && topic.pattern.test(text)) return { briefing: item, lesson };
    }
  }
  return null;
}
