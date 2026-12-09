// Ported from vendara-desk src/lib/text.ts (text helpers). Keep in sync by hand.
/**
 * Text helpers for anything sent to a model as JSON.
 *
 * Posts carry emoji, which JavaScript stores as two UTF-16 halves. Cutting a string at a
 * fixed length can split a pair, and a lone half makes the request body invalid JSON:
 * the API rejects it outright ("no low surrogate in string"). That silently failed the
 * daily ticker extraction every day until 2026-09-29.
 */
const LONE_SURROGATE = /[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/g;
/** Collapse whitespace, drop broken emoji halves, and cut without splitting a pair. */
export function clip(text, max) {
    const clean = text.replace(/\s+/g, " ").replace(LONE_SURROGATE, "");
    if (clean.length <= max)
        return clean;
    const cut = clean.slice(0, max);
    return /[\uD800-\uDBFF]$/.test(cut) ? cut.slice(0, -1) : cut;
}
/** Drop ASCII controls other than tab and newline. Kept as a loop so the
 * source does not contain a control-character class. */
function stripControls(value) {
    let out = "";
    for (const ch of value) {
        const code = ch.codePointAt(0) ?? 0;
        if (code === 9 || code === 10 || code >= 32)
            out += ch;
    }
    return out;
}
export function stripMarkup(value) {
    return stripControls(value.replace(/<\s*(script|style)[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi, "").replace(/<[^>]*>/g, ""));
}
/** http(s) only, no embedded credentials. Anything else is dropped. */
export function safeHttpUrl(value) {
    const raw = String(value ?? "")
        .trim()
        .slice(0, 500);
    if (!raw || /[\s<>]/.test(raw))
        return null;
    let url;
    try {
        url = new URL(raw);
    }
    catch {
        return null;
    }
    if (url.protocol !== "http:" && url.protocol !== "https:")
        return null;
    if (url.username || url.password || !url.hostname)
        return null;
    return url.href;
}
export function sanitizeMarkdown(value, max) {
    const text = stripMarkup(String(value ?? ""))
        .replace(/\r\n/g, "\n")
        .replace(/[ \t]+\n/g, "\n")
        .replace(/\n{3,}/g, "\n\n")
        .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_full, label, href) => {
        const safe = safeHttpUrl(href);
        const name = clip(stripMarkup(label), 120);
        return safe && name ? `[${name}](${safe})` : name;
    })
        .replace(/\b(?:javascript|data|vbscript):[^\s)]+/gi, "")
        .trim();
    return text.length > max ? text.slice(0, max).trimEnd() : text;
}

/** Plain text for a one-line summary: markdown and links removed. */
export function prose(value, length) {
  return sanitizeMarkdown(value, length * 2)
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/https?:\/\/\S+/g, "")
    .replace(/[#`*]/g, "")
    .replace(/\s+/g, " ")
    .trim().slice(0, length);
}
