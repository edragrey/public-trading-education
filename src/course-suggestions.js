import { STATE_KEY, cleanState, dayOf, buildSession } from './learn-model.js';
import { matchRecentBriefing } from './course-suggestion-model.js';

const root = document.querySelector('[data-course-suggestions]');
const spanish = document.documentElement.lang === 'es';
const prefix = spanish ? '/es' : '';
const copy = spanish ? {
  progress: 'La siguiente idea de tu sesión de Hoy, elegida según tu progreso.',
  open: 'Abrir la lección', complete: 'Repasa con la práctica de Hoy',
  loadError: 'No se pudo cargar la sugerencia. Abre Hoy para intentarlo de nuevo.',
  newsError: 'No se pudieron cargar los informes recientes.',
  noNews: 'Todavía no hay un informe reciente que podamos relacionar con una lección.',
  newsReason: 'Esta lección te ayuda a entender un tema mencionado en este informe.',
  readBriefing: 'Leer el informe',
} : {
  progress: 'The next idea in your Today session, chosen from your learning progress.',
  open: 'Open lesson', complete: 'Review with today’s practice',
  loadError: 'The suggestion could not be loaded. Open Today to try again.',
  newsError: 'Recent briefings could not be loaded.',
  noNews: 'There is no recent briefing we can connect to a lesson yet.',
  newsReason: 'This lesson helps explain a topic mentioned in this briefing.',
  readBriefing: 'Read the briefing',
};
const daily = root.querySelector('[data-daily-suggestion]');
const news = root.querySelector('[data-news-suggestion]');
const field = (card, name) => card.querySelector(`[data-suggestion-${name}]`);
const readLocal = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key) || 'null') ?? fallback; }
  catch { return fallback; }
};
const getJson = async (url) => {
  const response = await fetch(url, { credentials: 'same-origin' });
  if (!response.ok) throw new Error('unavailable');
  return response.json();
};
let learningData;

function renderDaily() {
  if (!learningData) return;
  const completed = readLocal('tb-course-completed-v1', []);
  const done = new Set(Array.isArray(completed) ? completed : []);
  const state = cleanState(readLocal(STATE_KEY, null));
  const plan = buildSession({ lessons: learningData.lessons, scenarios: learningData.scenarios, state, today: dayOf(), done });
  const link = field(daily, 'lesson');
  field(daily, 'title').textContent = plan.idea?.title || copy.complete;
  field(daily, 'reason').textContent = copy.progress;
  link.href = plan.idea?.url || `${prefix}/learn/`;
  link.textContent = plan.idea ? copy.open : (spanish ? 'Abrir Hoy' : 'Open Today');
}

document.addEventListener('vendara-progress-updated', renderDaily);
window.addEventListener('storage', renderDaily);

const learning = getJson(`${prefix}/learn-data.json`).then((data) => {
  learningData = data;
  renderDaily();
  return data;
}).catch(() => {
  field(daily, 'title').textContent = copy.loadError;
  field(daily, 'reason').textContent = '';
  return null;
});

Promise.all([learning, getJson('/api/briefings')]).then(([data, result]) => {
  const match = data && matchRecentBriefing(result.briefings, data.lessons);
  if (!match) {
    field(news, 'title').textContent = copy.noNews;
    field(news, 'reason').textContent = '';
    return;
  }
  field(news, 'title').textContent = match.lesson.title;
  field(news, 'reason').textContent = copy.newsReason;
  const lesson = field(news, 'lesson');
  lesson.href = match.lesson.url;
  lesson.textContent = copy.open;
  lesson.hidden = false;
  const source = news.querySelector('[data-suggestion-source]');
  const briefing = news.querySelector('[data-suggestion-briefing]');
  briefing.href = `${prefix}/briefings/${match.briefing.id}/`;
  briefing.textContent = `${copy.readBriefing} · ${match.briefing.title} · ${match.briefing.briefDate}`;
  source.hidden = false;
}).catch(() => {
  field(news, 'title').textContent = copy.newsError;
  field(news, 'reason').textContent = '';
});
