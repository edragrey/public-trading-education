// Public briefings index, filters, and reader. The API is SELECT-only.
import { briefingId, filterBriefings, sortBriefings, todayByScout, globalBrief } from "./briefing-model.js";

const PREFIX = document.documentElement.lang === "es" ? "/es" : "";
const LOCALE = document.documentElement.lang === "es" ? "es-ES" : "en-GB";

function labelsFrom(root) {
  try {
    return JSON.parse(root.querySelector('script[type="application/json"]')?.textContent || "{}");
  } catch {
    return {};
  }
}

function formatDate(iso) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso || "")) return "";
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString(LOCALE, { day: "numeric", month: "long", year: "numeric" });
}

function label(labels, value) {
  if (!value) return "";
  return labels[value] || value;
}

async function fetchJson(url) {
  const response = await fetch(url, { headers: { accept: "application/json" } });
  let body = null;
  try { body = await response.json(); } catch { body = null; }
  if (!response.ok) {
    const error = new Error("load");
    error.status = response.status;
    throw error;
  }
  return body;
}

function fillCard(template, item, labels, root) {
  const node = template.content.firstElementChild.cloneNode(true);
  const link = node.querySelector("a");
  link.href = `${PREFIX}/briefings/${item.id}/${location.search}`;
  const when = node.querySelector("[data-slot=when]");
  const date = formatDate(item.briefDate);
  if (date) when.textContent = date;
  else when.remove();
  node.querySelector("[data-slot=title]").textContent = item.title || "";
  const sum = node.querySelector("[data-slot=sum]");
  if (item.excerpt) sum.textContent = item.excerpt;
  else sum.remove();
  const tags = node.querySelector("[data-slot=tags]");
  for (const tag of (item.tags || []).slice(0, 3)) {
    const chip = document.createElement("span");
    chip.textContent = tag;
    tags.append(chip);
  }
  if (!tags.childElementCount) tags.remove();
  node.querySelector("[data-slot=meta]").textContent = [item.agentName, label(labels, item.period)].filter(Boolean).join(" · ");
  return node;
}

function renderCards(list, items, labels, root) {
  const template = root.querySelector("template[data-card]");
  list.replaceChildren();
  for (const item of items) list.append(fillCard(template, item, labels, root));
  list.hidden = false;
}

function showStatus(status, text, tone) {
  status.hidden = false;
  status.replaceChildren(document.createTextNode(text));
  if (tone) status.dataset.tone = tone;
  else status.removeAttribute("data-tone");
}

function showError(status, root, onRetry) {
  status.hidden = false;
  status.dataset.tone = "bad";
  status.replaceChildren();
  const span = document.createElement("span");
  span.textContent = root.dataset.error || "";
  const button = document.createElement("button");
  button.type = "button";
  button.className = "text-button";
  button.textContent = root.dataset.retry || "";
  button.addEventListener("click", onRetry);
  status.append(span, document.createTextNode(" "), button);
}

function trustedHtml(html) {
  const source = String(html || "");
  if (/<\s*(script|iframe|object|embed|img|svg|math|link|meta|style|form)\b/i.test(source)) return "";
  if (/href\s*=\s*["']?\s*javascript\s*:/i.test(source)) return "";
  return source;
}

function route() {
  const parts = location.pathname.split("/").filter(Boolean);
  const index = parts.indexOf("briefings");
  const next = index >= 0 ? parts[index + 1] || "" : "";
  if (!next) return { id: "" };
  const id = briefingId(next);
  return { id, invalid: !id };
}

function initHome(root) {
  if (root.dataset.ready) return;
  root.dataset.ready = "1";
  const labels = labelsFrom(root);
  const status = root.querySelector("[data-brief-status]");
  const list = root.querySelector("[data-brief-list]");
  const load = async () => {
    root.setAttribute("aria-busy", "true");
    showStatus(status, root.dataset.loading || "");
    list.hidden = true;
    try {
      const data = await fetchJson("/api/briefings");
      const items = sortBriefings(Array.isArray(data?.briefings) ? data.briefings : []).slice(0, 3);
      root.setAttribute("aria-busy", "false");
      if (!items.length) {
        showStatus(status, root.dataset.homeEmpty || "");
        return;
      }
      renderCards(list, items, labels, root);
      status.hidden = true;
    } catch {
      root.setAttribute("aria-busy", "false");
      showStatus(status, root.dataset.homeError || root.dataset.error || "", "bad");
    }
  };
  load();
}

function initPage(root) {
  if (root.dataset.ready) return;
  root.dataset.ready = "1";
  const labels = labelsFrom(root);
  const index = root.querySelector("[data-brief-index]");
  const reader = root.querySelector("[data-brief-reader]");
  const status = root.querySelector("[data-brief-status]");
  const list = root.querySelector("[data-brief-list]");
  const empty = root.querySelector("[data-brief-empty]");
  const none = root.querySelector("[data-brief-none]");
  const cap = root.querySelector("[data-brief-cap]");
  const filters = root.querySelector("[data-brief-filters]");
  const clear = root.querySelector("[data-brief-clear]");
  const periods = root.querySelector("[data-brief-periods]");
  const agentSelect = root.querySelector("[data-agent]");
  const categorySelect = root.querySelector("[data-category]");
  const lang = document.querySelector("[data-lang-switch]");
  const langHref = lang?.getAttribute("href") || "";
  const baseTitle = document.title;
  const params = new URLSearchParams(location.search);
  const state = {
    period: (params.get("period") || "").toLowerCase(),
    agent: params.get("agent") || "",
    category: (params.get("category") || "").toLowerCase(),
  };
  let items = [];

  function setTitle(title) {
    const site = baseTitle.includes(" · ") ? baseTitle.split(" · ").slice(1).join(" · ") : baseTitle;
    document.title = title ? `${title} · ${site}` : baseTitle;
  }

  function setLang(id) {
    if (!lang) return;
    if (!id) {
      lang.setAttribute("href", langHref);
      return;
    }
    const other = langHref.startsWith("/es") ? "/es" : "";
    lang.setAttribute("href", `${other}/briefings/${id}/`);
    document.querySelectorAll('link[rel="alternate"]').forEach((link) => {
      const href = link.getAttribute("href") || "";
      if (!/\/briefings\/?$/.test(href)) return;
      const prefix = href.startsWith("/es") ? "/es" : "";
      link.setAttribute("href", `${prefix}/briefings/${id}/`);
    });
  }

  function fillSelect(select, values, selected) {
    const first = select.querySelector("option");
    const allText = first ? first.textContent : "";
    const options = [...values];
    if (selected && !options.includes(selected)) options.push(selected);
    options.sort((a, b) => label(labels, a).localeCompare(label(labels, b), document.documentElement.lang));
    select.replaceChildren();
    const all = document.createElement("option");
    all.value = "";
    all.textContent = allText;
    select.append(all);
    for (const value of options) {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = label(labels, value);
      select.append(option);
    }
    select.value = selected && [...select.options].some((option) => option.value === selected) ? selected : "";
  }

  function syncPeriods() {
    const seen = new Set([...periods.querySelectorAll("button[data-period]")].map((button) => button.dataset.period));
    for (const item of items) {
      if (!item.period || seen.has(item.period)) continue;
      seen.add(item.period);
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.period = item.period;
      button.textContent = label(labels, item.period);
      periods.append(button);
    }
    let matched = false;
    for (const button of periods.querySelectorAll("button[data-period]")) {
      const on = button.dataset.period === state.period;
      if (on) matched = true;
      button.setAttribute("aria-pressed", on ? "true" : "false");
    }
    if (!matched && !state.period) {
      const all = periods.querySelector('button[data-period=""]');
      if (all) all.setAttribute("aria-pressed", "true");
    }
  }

  function writeFilters() {
    const url = new URL(location.href);
    for (const [key, value] of [["period", state.period], ["agent", state.agent], ["category", state.category]]) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    history.replaceState(null, "", `${url.pathname}${url.search}`);
  }

  function apply() {
    const shown = filterBriefings(sortBriefings(items), state);
    writeFilters();
    clear.hidden = !(state.period || state.agent || state.category);
    if (!shown.length) {
      list.hidden = true;
      none.hidden = false;
      return;
    }
    none.hidden = true;
    renderCards(list, shown, labels, root);
  }

  async function renderGlobal(box) {
    const slot = box.querySelector("[data-today-global]");
    if (!slot) return;
    slot.replaceChildren();
    slot.hidden = true;
    const row = globalBrief(items);
    if (!row) return;
    try {
      const data = await fetchJson(`/api/briefings?id=${encodeURIComponent(row.id)}`);
      const html = data?.briefing?.html;
      if (!html) return;
      const heading = document.createElement("h3");
      heading.textContent = row.title || row.agentName;
      const body = document.createElement("div");
      body.className = "prose brief-body";
      body.innerHTML = html; // sanitised on the server (lib/briefings.js)
      slot.append(heading, body);
      slot.hidden = false;
      box.hidden = false;
    } catch {
      // The per-scout cards still show.
    }
  }

  function renderDigest(box, digest) {
    const slot = box.querySelector("[data-today-digest]");
    if (!slot) return;
    slot.replaceChildren();
    if (!digest) return;
    const add = (tag, text, cls) => {
      const el = document.createElement(tag);
      el.textContent = text;
      if (cls) el.className = cls;
      slot.append(el);
      return el;
    };
    add("h3", `${slot.dataset.title || ""}`).append(Object.assign(document.createElement("span"), { className: "muted", textContent: ` · ${slot.dataset.note || ""}` }));
    for (const text of digest.paragraphs || []) add("p", text);
    const bottom = add("p", "");
    bottom.append(Object.assign(document.createElement("strong"), { textContent: `${slot.dataset.bottom || ""} ` }), document.createTextNode(digest.bottomLine || ""));
    add("p", slot.dataset.footer || "", "muted");
    const links = document.createElement("ul");
    links.className = "brief-digest-links";
    for (const source of digest.sources || []) {
      let href = "";
      try { const u = new URL(source.url); if (u.protocol === "https:") href = u.href; } catch { href = ""; }
      if (!href) continue;
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = href; a.rel = "noopener noreferrer"; a.target = "_blank"; a.textContent = source.label || href;
      li.append(a);
      links.append(li);
    }
    if (links.childElementCount) slot.append(links);
    const c = digest.coverage || {};
    if (c.xPosts || c.videos) add("p", `${c.xPosts || 0} X posts (${c.xAccounts || 0} accounts), ${c.videos || 0} videos (${c.channels || 0} channels), last ${c.hours || 48} h.`, "muted");
    slot.hidden = false;
    box.hidden = false;
  }

  async function loadDigest(box) {
    try {
      const data = await fetchJson("/api/briefings-digest");
      renderDigest(box, data?.digest || null);
    } catch {
      // Not configured or not available: the scout notes still show.
    }
  }

  function renderToday() {
    const box = root.querySelector("[data-brief-today]");
    if (!box) return;
    void renderGlobal(box);
    void loadDigest(box);
    const { day, groups } = todayByScout(items);
    const body = box.querySelector("[data-today-groups]");
    body.replaceChildren();
    if (!groups.length) {
      box.hidden = true;
      return;
    }
    const date = formatDate(day);
    const dateSlot = box.querySelector("[data-today-date]");
    if (dateSlot) dateSlot.textContent = date;
    const template = root.querySelector("template[data-card]");
    for (const { group, items: groupItems } of groups) {
      const section = document.createElement("section");
      section.className = "brief-today-group";
      const heading = document.createElement("h3");
      heading.textContent = box.dataset[`group${group[0].toUpperCase()}${group.slice(1)}`] || group;
      const ul = document.createElement("ul");
      ul.className = "cards";
      for (const item of groupItems) ul.append(fillCard(template, item, labels, root));
      section.append(heading, ul);
      body.append(section);
    }
    box.hidden = false;
  }

  function renderMissing() {
    index.hidden = true;
    reader.hidden = false;
    reader.replaceChildren();
    const box = document.createElement("div");
    box.className = "empty";
    const heading = document.createElement("h1");
    heading.textContent = root.dataset.missingTitle || "";
    const copy = document.createElement("p");
    copy.textContent = root.dataset.missing || "";
    const back = document.createElement("a");
    back.className = "btn";
    back.href = `${PREFIX}/briefings/`;
    back.textContent = root.dataset.back || "";
    box.append(heading, copy, back);
    reader.append(box);
    setTitle(root.dataset.missingTitle || "");
  }

  function renderArticle(item) {
    reader.replaceChildren();
    const article = document.createElement("article");
    article.className = "prose";
    const crumb = document.createElement("p");
    crumb.className = "crumb";
    const back = document.createElement("a");
    const indexHref = `${PREFIX}/briefings/${location.search}`;
    back.href = indexHref;
    back.textContent = root.dataset.back || "";
    crumb.append(back);
    const heading = document.createElement("h1");
    heading.textContent = item.title || "";
    const meta = document.createElement("p");
    meta.className = "meta-row";
    for (const text of [item.agentName, label(labels, item.period), label(labels, item.category)].filter(Boolean)) {
      const chip = document.createElement("span");
      chip.className = "chip";
      chip.textContent = text;
      meta.append(chip);
    }
    const date = formatDate(item.briefDate);
    if (date) {
      const span = document.createElement("span");
      span.textContent = date;
      meta.append(span);
    }
    if (item.minutes) {
      const span = document.createElement("span");
      span.textContent = `${item.minutes} ${root.dataset.minutes || ""}`.trim();
      meta.append(span);
    }
    const note = document.createElement("p");
    note.className = "brief-note";
    note.textContent = root.dataset.note || "";
    if (root.dataset.english) {
      const english = document.createElement("p");
      english.className = "notice";
      english.textContent = root.dataset.english;
      article.append(crumb, heading, meta, english, note);
    } else {
      article.append(crumb, heading, meta, note);
    }
    if (item.tags?.length) {
      const tags = document.createElement("p");
      tags.className = "brief-tags";
      for (const tag of item.tags) {
        const chip = document.createElement("span");
        chip.textContent = tag;
        tags.append(chip);
      }
      article.append(tags);
    }
    const body = document.createElement("div");
    body.className = "brief-body";
    const html = trustedHtml(item.html);
    if (html) body.innerHTML = html;
    else body.textContent = item.excerpt || "";
    article.append(body);
    const pager = root.querySelector("template[data-pager]");
    if (pager) {
      const nav = pager.content.firstElementChild.cloneNode(true);
      const link = nav.querySelector("a");
      link.href = indexHref;
      nav.querySelector("[data-slot=eye]").textContent = root.dataset.section || "";
      nav.querySelector("[data-slot=title]").textContent = root.dataset.back || "";
      article.append(nav);
    }
    reader.append(article);
    reader.hidden = false;
    index.hidden = true;
    setTitle(item.title || "");
    setLang(item.id);
  }

  async function showDetail(id) {
    index.hidden = true;
    reader.hidden = false;
    reader.replaceChildren();
    const waiting = document.createElement("p");
    waiting.className = "brief-status";
    waiting.setAttribute("role", "status");
    waiting.textContent = root.dataset.loading || "";
    reader.append(waiting);
    root.setAttribute("aria-busy", "true");
    setLang(id);
    try {
      const data = await fetchJson(`/api/briefings?id=${encodeURIComponent(id)}`);
      root.setAttribute("aria-busy", "false");
      if (!data?.briefing) {
        renderMissing();
        return;
      }
      renderArticle(data.briefing);
    } catch (error) {
      root.setAttribute("aria-busy", "false");
      if (error.status === 404) {
        renderMissing();
        return;
      }
      waiting.replaceChildren();
      showError(waiting, root, () => showDetail(id));
    }
  }

  async function showIndex() {
    reader.hidden = true;
    index.hidden = false;
    setLang("");
    setTitle("");
    root.setAttribute("aria-busy", "true");
    showStatus(status, root.dataset.loading || "");
    list.hidden = true;
    empty.hidden = true;
    none.hidden = true;
    try {
      const data = await fetchJson("/api/briefings");
      items = Array.isArray(data?.briefings) ? data.briefings : [];
      root.setAttribute("aria-busy", "false");
      status.hidden = true;
      if (!items.length) {
        filters.hidden = true;
        empty.hidden = false;
        return;
      }
      filters.hidden = false;
      if (cap) cap.hidden = !data.truncated;
      syncPeriods();
      fillSelect(agentSelect, [...new Set(items.map((item) => item.agentName).filter(Boolean))], state.agent);
      fillSelect(categorySelect, [...new Set(items.map((item) => item.category).filter(Boolean))], state.category);
      state.agent = agentSelect.value;
      state.category = categorySelect.value;
      renderToday();
      apply();
    } catch {
      root.setAttribute("aria-busy", "false");
      showError(status, root, showIndex);
    }
  }

  periods.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-period]");
    if (!button || !periods.contains(button)) return;
    state.period = button.dataset.period || "";
    syncPeriods();
    apply();
  });
  agentSelect.addEventListener("change", () => {
    state.agent = agentSelect.value;
    apply();
  });
  categorySelect.addEventListener("change", () => {
    state.category = categorySelect.value;
    apply();
  });
  clear.addEventListener("click", () => {
    state.period = "";
    state.agent = "";
    state.category = "";
    agentSelect.value = "";
    categorySelect.value = "";
    syncPeriods();
    apply();
  });

  const current = route();
  if (current.invalid) renderMissing();
  else if (current.id) showDetail(current.id);
  else showIndex();
}

const home = document.querySelector("[data-briefings-home]");
const page = document.querySelector("[data-briefings]");
if (home) initHome(home);
if (page) initPage(page);
