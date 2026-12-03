// Turn public.agent_briefings rows into a small, safe payload.
// Callers may SELECT. Nothing here inserts, updates, or deletes.
import { Marked } from "marked";
import { briefingId } from "../src/briefing-model.js";

const MAX_BODY = 100_000;
const INTERNAL_HEADING = /^#\s+public-safe market section\s*$/i;

const ALLOWED = new Set(["a", "p", "h2", "h3", "h4", "h5", "h6", "ul", "ol", "li", "strong", "em", "code", "pre", "blockquote", "br", "hr", "table", "thead", "tbody", "tr", "th", "td", "del"]);

const esc = (value) => String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

export function prepareMarkdown(markdown) {
  const lines = String(markdown || "").replace(/^\uFEFF/, "").split("\n");
  while (lines.length && lines[0].trim() === "") lines.shift();
  if (lines.length && INTERNAL_HEADING.test(lines[0].trim())) {
    lines.shift();
    while (lines.length && lines[0].trim() === "") lines.shift();
  }
  return lines.join("\n").slice(0, MAX_BODY);
}

export function excerpt(markdown, max = 180) {
  const text = prepareMarkdown(markdown)
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/!\[[^\]]*]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)]\([^)]*\)/g, "$1")
    .replace(/<[^>\n]+>/g, " ")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/[*_~`>|]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  if (text.length <= max) return text;
  const cut = text.slice(0, max + 1);
  const space = cut.lastIndexOf(" ");
  const base = (space > 80 ? cut.slice(0, space) : text.slice(0, max)).trim();
  return `${base}…`;
}

export function readingMinutes(markdown) {
  const words = prepareMarkdown(markdown).trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200) || 1);
}

export function safeUrl(href) {
  const raw = String(href || "").trim();
  if (/^mailto:/i.test(raw)) {
    const address = raw.slice(7).split("?")[0];
    return /^[^\s<>"]+$/.test(address) ? `mailto:${address}` : "";
  }
  if (!/^https?:\/\//i.test(raw)) return "";
  try {
    const url = new URL(raw);
    if (url.username || url.password) return "";
    if (url.protocol !== "http:" && url.protocol !== "https:") return "";
    return url.href;
  } catch {
    return "";
  }
}

const marked = new Marked({ gfm: true, breaks: false });
marked.use({
  renderer: {
    html() {
      return "";
    },
  },
});

function demoteHeadings(html) {
  return html.replace(/<(\/?)h([1-6])\b[^>]*>/gi, (_, slash, level) => `<${slash}h${Math.min(6, Number(level) + 1)}>`);
}

export function sanitizeHtml(html) {
  let skippedAnchors = 0;
  return String(html).replace(/<!--[\s\S]*?-->/g, "").replace(/<\/?([a-zA-Z][\w:-]*)(\s[^<>]*)?\s*\/?>/g, (full, tag, attrs = "") => {
    const name = tag.toLowerCase();
    const close = full.startsWith("</");
    if (!ALLOWED.has(name)) return "";
    if (name === "a") {
      if (close) {
        if (skippedAnchors) {
          skippedAnchors -= 1;
          return "";
        }
        return "</a>";
      }
      const href = /\bhref\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+))/i.exec(attrs);
      const url = safeUrl(href ? (href[1] ?? href[2] ?? href[3]) : "");
      if (!url) {
        skippedAnchors += 1;
        return "";
      }
      return `<a href="${esc(url)}" rel="noopener noreferrer">`;
    }
    if (name === "br" || name === "hr") return `<${name}>`;
    return close ? `</${name}>` : `<${name}>`;
  });
}

function wrapTables(html) {
  return html.replace(/<table>/g, '<div class="table-wrap"><table>').replace(/<\/table>/g, "</table></div>");
}

export function renderMarkdown(markdown) {
  const source = prepareMarkdown(markdown);
  const parsed = String(marked.parse(source, { async: false }));
  // The page already has one h1. Demote markdown headings only when the note itself has a top-level heading.
  const html = /^#\s+\S/m.test(source) ? demoteHeadings(parsed) : parsed;
  return wrapTables(sanitizeHtml(html));
}

function cleanText(value, max) {
  return String(value ?? "").replace(/\s+/g, " ").trim().slice(0, max);
}

function cleanTag(value) {
  return String(value ?? "").trim().toLowerCase().replace(/[^a-z0-9+-]+/g, "-").replace(/^-|-$/g, "").slice(0, 40);
}

export function publicMeta(row) {
  const id = briefingId(row?.id);
  if (!id) return null;
  const tags = Array.isArray(row.tags) ? row.tags.map(cleanTag).filter(Boolean).slice(0, 12) : [];
  const briefDate = /^\d{4}-\d{2}-\d{2}$/.test(String(row.brief_date || "")) ? String(row.brief_date) : "";
  const agentName = cleanText(row.agent_name, 80);
  return {
    id,
    briefDate,
    agentName,
    category: cleanText(row.category, 40).toLowerCase(),
    period: cleanText(row.period, 20).toLowerCase(),
    title: cleanText(row.title, 200) || agentName || "Briefing",
    tags,
    updatedAt: row.updated_at ? String(row.updated_at) : "",
  };
}

export function publicListItem(row) {
  const meta = publicMeta(row);
  if (!meta) return null;
  const body = row?.markdown_body;
  return { ...meta, excerpt: excerpt(body), minutes: readingMinutes(body) };
}

export function publicDetail(row) {
  const meta = publicMeta(row);
  if (!meta) return null;
  const body = row?.markdown_body;
  return { ...meta, excerpt: excerpt(body), minutes: readingMinutes(body), html: renderMarkdown(body) };
}
