// Ported from vendara-desk src/lib/markets/chatter-digest.ts (rules digest only). Keep in sync by hand.
import { safeHttpUrl, prose } from "./text.js";
const WINDOW_MS = 48 * 3_600_000;
export const CHATTER_FOOTER = "Summary of the creators' posts and videos, not financial advice.";
const SENTIMENTS = new Set(["bullish", "bearish", "mixed", "neutral"]);
const words = (value, limit) => Array.isArray(value) ? value.map((v) => prose(String(v), 60)).filter(Boolean).slice(0, limit) : [];
/** The header line the summariser writes ("### [Name](url) — date") is dropped; the rest is kept short. */
function cleanSummary(markdown) {
    return prose(markdown.replace(/^#{1,6} .*$/gm, " ").replace(/\*\*(?:Summary|Thesis|Main calls\/points):\*\*/gi, " "), 700);
}
export function chatterItemsFromRows(rows, asOf) {
    const cutoff = Date.parse(asOf);
    const seen = new Set();
    const items = [];
    const sorted = [...rows].sort((a, b) => b.at.localeCompare(a.at));
    for (const row of sorted) {
        const age = cutoff - Date.parse(row.at);
        if (!(age >= 0 && age <= WINDOW_MS))
            continue;
        const url = row.url ? safeHttpUrl(row.url) : null;
        const account = prose(row.name, 60);
        const thesis = prose(row.thesis, 300);
        const title = prose(row.title, 160);
        if (!url || !account || seen.has(url) || (!thesis && !title))
            continue;
        seen.add(url);
        const sentiment = String(row.sentiment ?? "").toLowerCase();
        items.push({
            key: `c${items.length + 1}`, kind: row.kind, account, title, thesis,
            summary: cleanSummary(row.summary ?? ""),
            themes: words(row.themes, 8), assets: words(row.assets, 10).map((a) => a.toUpperCase()),
            sentiment: (SENTIMENTS.has(sentiment) ? sentiment : "neutral"),
            url, at: row.at,
        });
    }
    return items;
}
/** Ordered: when two topics tie on accounts, the earlier one leads. */
export const TOPICS = [
    { id: "quantum", label: "the quantum-computing and AI threat to crypto's security", match: /quantum|p ?= ?bqp|cryptograph|cryptanaly|\becc\b|elliptic|satoshi coins/ },
    { id: "fed", label: "the Fed's rate decision", match: /\bfomc\b|\bfed\b|rate hike|rate cut|interest rates?|dot plot|warsh|powell|reserve management|\brmp\b/ },
    { id: "treasuries", label: "companies that hold Bitcoin as a reserve", match: /treasury compan|corporate treasur|\bmstr\b|\bstrategy\b(?!.*trading)|saylor|gamestop|metaplanet|\bgme\b|sells? (?:all|its|last) (?:of its )?(?:btc|bitcoin)/ },
    { id: "etf", label: "Bitcoin ETF flows", match: /\betfs?\b|\bibit\b|etf flows?/ },
    { id: "bottom", label: "whether Bitcoin has found a bottom", match: /bottom|capitulat|bear market|four-year cycle|4-year cycle|relief rally|accumulation|\bdca\b/ },
    { id: "ai", label: "AI stocks and AI spending", match: /\bai (?:bubble|capex|stocks?)\b|openai|nvidia|\bnvda\b|ai capex/ },
    { id: "memecoins", label: "memecoins", match: /memecoin|meme coin|pump\.?fun|trenches/ },
    { id: "cloudflare", label: "the Cloudflare rumours", match: /cloudflare/ },
    { id: "stablecoins", label: "stablecoins and tokenisation", match: /stablecoin|tokeni[sz]|\brwa\b|\busdc\b/ },
    { id: "hyperliquid", label: "Hyperliquid", match: /hyperliquid|hip-3/ },
    { id: "bonds", label: "bonds, yields and the dollar", match: /\bbonds?\b|yields?\b|\bdxy\b|dollar/ },
    { id: "hacks", label: "hacks and breaches", match: /\bhack|exploit|breach|drained|compromis/ },
    { id: "regulation", label: "regulation", match: /regulat|\bsec\b|cftc|401\(k\)|onshoring/ },
    { id: "geopolitics", label: "geopolitics and oil", match: /geopolit|\biran\b|ukraine|sanction|tariff|\boil\b|shutdown/ },
];
const EVENTS = [
    { id: "fed", label: "the Fed's rate decision", match: /\bfomc\b|fed (?:decision|meeting|hike|hikes)|rate decision|dot plot|hikes? (?:tomorrow|today)/ },
    { id: "cpi", label: "US inflation (CPI) data", match: /\bcpi\b/ },
    { id: "nvda", label: "Nvidia's quarterly filing", match: /10-?q\b/ },
    { id: "shutdown", label: "the US government shutdown deadline", match: /shutdown/ },
    { id: "jobs", label: "US jobs data", match: /payrolls|jobs report|\bnfp\b/ },
];
const haystack = (item) => `${item.themes.join(" ")} ${item.title} ${item.thesis}`.toLowerCase();
const FIGURE = /[\d$%€£]/;
const capital = (text) => text.charAt(0).toUpperCase() + text.slice(1);
const plural = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
const list = (parts) => parts.length < 2 ? parts.join("")
    : `${parts.slice(0, -1).join(", ")} and ${parts.at(-1)}`;
function topicStats(items, topics) {
    return topics.map((topic) => {
        const matched = items.filter((item) => topic.match.test(haystack(item)));
        return { topic, items: matched, accounts: new Set(matched.map((i) => i.account.toLowerCase())) };
    }).filter((s) => s.accounts.size > 0)
        .sort((a, b) => b.accounts.size - a.accounts.size || b.items.length - a.items.length);
}
/** Each account's lean on a set of items: its most common non-neutral sentiment, or "mixed". */
function accountLeans(items) {
    const byAccount = new Map();
    for (const item of items) {
        const key = item.account.toLowerCase();
        byAccount.set(key, [...(byAccount.get(key) ?? []), item.sentiment]);
    }
    const leans = { bullish: [], bearish: [], other: [] };
    for (const [account, sentiments] of byAccount) {
        const up = sentiments.filter((s) => s === "bullish").length;
        const down = sentiments.filter((s) => s === "bearish").length;
        (up > down ? leans.bullish : down > up ? leans.bearish : leans.other).push(account);
    }
    return leans;
}
/** A take worth quoting: no figures, a plain length, not a "stream promotion" note. */
function goodThesis(item) {
    const text = item.thesis;
    return text.length >= 25 && text.length <= 200 && !FIGURE.test(text)
        && !/promotion|states no positions|views in the video/i.test(text)
        // "He says..." reads badly after the account's name.
        && !/^(?:he|she|they|his|her|their|it)\b/i.test(text);
}
/** A representative item: its own themes name the topic, an account not quoted yet, a full but short take. */
function pick(items, used, sentiment, topic) {
    const onTopic = (i) => Number(Boolean(topic?.match.test(i.themes.join(" ").toLowerCase())));
    return items.filter((i) => (!sentiment || i.sentiment === sentiment) && goodThesis(i) && !used.has(i.account.toLowerCase()))
        .sort((a, b) => onTopic(b) - onTopic(a) || Math.abs(a.thesis.length - 110) - Math.abs(b.thesis.length - 110))[0];
}
/** "2 sounded hopeful and 1 worried; the rest were mixed or neutral", leaving out zero counts. */
function toneLine(leans, total) {
    const parts = [leans.bullish.length && `${leans.bullish.length} sounded hopeful`,
        leans.bearish.length && `${leans.bearish.length} sounded worried`].filter(Boolean);
    const rest = total - leans.bullish.length - leans.bearish.length;
    if (!parts.length)
        return "Their tone was mostly mixed or neutral.";
    return `Of those, ${list(parts)}${rest ? `; the rest were mixed or neutral` : ""}.`;
}
const view = (item) => `${item.account}: ${item.thesis.replace(/[.!?]?$/, ".")}`;
const sourceFor = (item) => ({ label: `${item.account} on ${item.kind === "x" ? "X" : "YouTube"}`, url: item.url });
export function chatterCoverage(items) {
    const x = items.filter((i) => i.kind === "x");
    const yt = items.filter((i) => i.kind === "youtube");
    return {
        xPosts: x.length, xAccounts: new Set(x.map((i) => i.account.toLowerCase())).size,
        videos: yt.length, channels: new Set(yt.map((i) => i.account.toLowerCase())).size, hours: 48,
    };
}
export function chatterAccounts(items) {
    const seen = new Map();
    for (const item of items) {
        const key = `${item.kind}:${item.account.toLowerCase()}`;
        if (!seen.has(key))
            seen.set(key, { name: item.account, kind: item.kind });
    }
    return [...seen.values()].sort((a, b) => a.kind.localeCompare(b.kind) || a.name.localeCompare(b.name));
}
/** Counts the writer and the rules both use, so every number in the summary has a source. */
export function chatterStats(items) {
    const topics = topicStats(items, TOPICS);
    const events = topicStats(items, EVENTS);
    const btc = accountLeans(items.filter((i) => i.assets.includes("BTC")));
    return {
        coverage: chatterCoverage(items),
        topics: topics.slice(0, 6).map((s) => ({ topic: s.topic.label, accounts: s.accounts.size, items: s.items.length })),
        events: events.slice(0, 3).map((s) => ({ event: s.topic.label, accounts: s.accounts.size })),
        bitcoin: { bullish: btc.bullish.length, bearish: btc.bearish.length, mixedOrNeutral: btc.other.length },
    };
}
/** The no-key version: topic clustering with counts, two sample views, and the events they flag. */
export function ruleChatterDigest(items) {
    if (!items.length)
        return null;
    const coverage = chatterCoverage(items);
    const totalAccounts = coverage.xAccounts + coverage.channels;
    const topics = topicStats(items, TOPICS);
    const used = new Set();
    const sources = [];
    const cite = (item, lead) => {
        if (!item)
            return "";
        used.add(item.account.toLowerCase());
        if (sources.length < 4 && !sources.some((s) => s.url === item.url))
            sources.push(sourceFor(item));
        return lead ? `${lead} ${view(item)}` : view(item);
    };
    const paragraphs = [];
    const [main] = topics;
    if (main) {
        const posts = main.items.filter((i) => i.kind === "x").length;
        const videos = main.items.length - posts;
        const leans = accountLeans(main.items);
        const examples = [cite(pick(main.items, used, "bullish", main.topic) ?? pick(main.items, used, undefined, main.topic)),
            cite(pick(main.items, used, "bearish", main.topic) ?? pick(main.items, used, "mixed", main.topic))].filter(Boolean);
        paragraphs.push([
            `The main story was ${main.topic.label}: ${main.accounts.size} of ${totalAccounts} accounts raised it`
                + ` (${[posts && plural(posts, "post"), videos && plural(videos, "video")].filter(Boolean).join(", ")}).`,
            toneLine(leans, main.accounts.size),
            ...examples,
        ].join(" "));
    }
    else {
        paragraphs.push(`No single topic stood out across the ${plural(totalAccounts, "account")}.`);
    }
    const btcItems = items.filter((i) => i.assets.includes("BTC"));
    const btc = accountLeans(btcItems);
    const lean = btc.other.length > btc.bullish.length + btc.bearish.length ? "are mostly mixed or neutral"
        : btc.bullish.length >= 1.5 * Math.max(btc.bearish.length, 1) ? "lean bullish"
            : btc.bearish.length >= 1.5 * Math.max(btc.bullish.length, 1) ? "lean bearish" : "are split";
    const bottom = topics.find((t) => t.topic.id === "bottom");
    if (btcItems.length) {
        // The camps are quoted from the bottom debate when there is one: that is where the price views are.
        const priceItems = bottom ? bottom.items.filter((i) => i.assets.includes("BTC")) : btcItems;
        const camp = (sentiment) => pick(priceItems, used, sentiment) ?? pick(btcItems, used, sentiment);
        const hopeful = cite(camp("bullish"), "A hopeful view, from");
        const examples = [hopeful, cite(camp("bearish"), "A more cautious view, from")];
        paragraphs.push([
            bottom && bottom !== main ? `${capital(plural(bottom.accounts.size, "account"))} debated whether Bitcoin has found a bottom.` : "",
            `On Bitcoin's price the accounts ${lean}: ${btc.bullish.length} leaned bullish, ${btc.bearish.length} bearish`
                + ` and ${btc.other.length} were mixed or neutral.`,
            ...examples,
        ].filter(Boolean).join(" "));
    }
    const events = topicStats(items, EVENTS).slice(0, 3);
    if (events.length) {
        paragraphs.push(`Events they flagged: ${list(events.map((e) => `${e.topic.label} (${plural(e.accounts.size, "account")})`))}.`);
    }
    // The bottom debate is in the price paragraph and the Fed in the events line: neither is repeated.
    const covered = (stat) => stat === main || stat.topic.id === "bottom"
        || events.some((e) => e.topic.id === stat.topic.id);
    const [second, ...rest] = topics.filter((t) => !covered(t));
    if (second) {
        // Topics already named as events (the Fed) are not repeated.
        const others = rest.filter((s) => s.accounts.size >= 2 && !covered(s)).slice(0, 3);
        paragraphs.push([
            `Next most discussed was ${second.topic.label} (${plural(second.accounts.size, "account")}).`,
            cite(pick(second.items, used)),
            others.length ? `Also discussed: ${list(others.map((s) => `${s.topic.label} (${s.accounts.size})`))}.` : "",
        ].filter(Boolean).join(" "));
    }
    const event = events[0]?.topic.label;
    const bottomLine = [
        main ? `${capital(main.topic.label)} dominated the chatter` : "The chatter had no dominant topic",
        `on Bitcoin the accounts ${lean}`,
        event ? `and ${event} is the event most of them are watching` : "",
    ].filter(Boolean).join("; ").replace(/; and /, ", and ") + ".";
    return { paragraphs, bottomLine, sources, coverage, accounts: chatterAccounts(items), method: "rules" };
}
const numbers = (text) => (text.match(/\d[\d,.]*/g) ?? []).map((n) => n.replace(/[,.]+$/, "").replace(/,/g, ""));
const FIELDS = ["mainStory", "split", "keyEvent", "otherRisk"];
/**
 * Accepts the writer's digest only if every part passes: plain sentences of a sane length, no links,
 * every number found in the items or the counts, and 2 to 4 real source ids. Otherwise null (rules are used).
 */
export function readWrittenChatter(value, items) {
    if (!value || typeof value !== "object")
        return null;
    const written = value;
    const source = [JSON.stringify(chatterStats(items)),
        ...items.map((i) => `${i.title} ${i.thesis} ${i.summary}`)].join(" ").replace(/,/g, "");
    const check = (text, min, max) => {
        if (typeof text !== "string")
            return null;
        const clean = text.trim();
        const count = clean.split(/\s+/).length;
        if (count < min || count > max || /[\r\n<>]|https?:\/\/|www\./i.test(clean))
            return null;
        if (numbers(clean).some((n) => !source.includes(n)))
            return null;
        return clean;
    };
    const paragraphs = FIELDS.map((field) => check(written[field], 8, 80));
    const bottomLine = check(written.bottomLine, 6, 40);
    if (paragraphs.some((p) => p === null) || !bottomLine)
        return null;
    const ids = Array.isArray(written.sourceIds) ? written.sourceIds : [];
    const picked = [...new Set(ids)].map((id) => items.find((i) => i.key === id));
    if (picked.length < 2 || picked.length > 4 || picked.some((i) => !i))
        return null;
    return {
        paragraphs: paragraphs, bottomLine: bottomLine.replace(/^bottom line:\s*/i, ""),
        sources: picked.map(sourceFor),
        coverage: chatterCoverage(items), accounts: chatterAccounts(items), method: "writer",
    };
}
