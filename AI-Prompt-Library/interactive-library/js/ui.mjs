// State, storage, translation, data loading and small shared components.
import { icon } from './icons.mjs';
import { compose, toMarkdown } from './compose.mjs';

const KEY = 'gr-studio';
const DATA = 'interactive-library/data/';
let mem = {};
try { mem = JSON.parse(localStorage.getItem(KEY)) ?? {}; } catch { /* storage blocked: the site still works for this visit */ }

export const state = {
  lang: mem.lang ?? (navigator.language?.toLowerCase().startsWith('fr') ? 'fr' : 'en'),
  theme: mem.theme ?? (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'),
  view: mem.view ?? 'grid',
  fav: mem.fav ?? [], history: mem.history ?? [], saved: mem.saved ?? {}, days: mem.days ?? [], tool: mem.tool ?? '',
};
export function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); return true; } catch { return false; }
}
export const t = (fr, en) => (state.lang === 'fr' ? fr : en);
export const L = (o) => o?.[state.lang] ?? '';
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
export const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, ' ');
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export { icon };

export const db = {};
const getJSON = async (f) => { const r = await fetch(DATA + f); if (!r.ok) throw new Error(`${f}: ${r.status}`); return r.json(); };
export async function loadBase() {
  const [index, categories, config, stats, variables, functions, content] = await Promise.all(['index', 'categories', 'config', 'stats', 'variables', 'excel-functions', 'content'].map((f) => getJSON(f + '.json')));
  Object.assign(db, { index, categories, config, stats, variables, functions, content });
  db.byId = new Map(index.map((p) => [p.id, p]));
  db.cat = new Map(categories.map((c) => [c.id, c]));
  db.tool = new Map(config.tools.map((x) => [x.id, x]));
  db.role = new Map(config.roles.map((x) => [x.id, x]));
  for (const p of index) {
    const c = db.cat.get(p.cat);
    p.hay = [norm(`${p.id} ${p.title.fr} ${p.title.en}`), norm(`${p.topic.fr} ${p.topic.en} ${c.name.fr} ${c.name.en} ${(p.fx ?? []).map((f) => `${f} ${db.functions[f].fr}`).join(' ')} ${p.tools.map((x) => db.tool.get(x).name).join(' ')}`), norm(`${p.objective.fr} ${p.objective.en}`)];
  }
}
const files = new Map();
export async function getPrompt(id) {
  const meta = db.byId.get(id);
  if (!meta) return null;
  if (!files.has(meta.cat)) files.set(meta.cat, getJSON(`prompts/${meta.cat}.json`).catch((e) => { files.delete(meta.cat); throw e; }));
  const p = (await files.get(meta.cat)).find((x) => x.id === id);
  return { ...p, rel: meta.rel };
}
export const ctxOf = (p) => ({ category: db.cat.get(p.category), variables: db.variables, tools: db.config.tools });
export const promptText = (p, lang = state.lang, opts = {}) => compose(p, lang, ctxOf(p), opts);

/** Search: every word must match. Title counts more than topic, topic more than objective. */
export function search(q) {
  const words = norm(q).split(/[^a-z0-9.#-]+/).filter(Boolean);
  if (!words.length) return db.index;
  const hit = [];
  for (const p of db.index) {
    let s = 0, ok = true;
    for (const w of words) {
      const k = p.hay.findIndex((h) => h.includes(w));
      if (k < 0) { ok = false; break; }
      s += [6, 3, 1][k] + (new RegExp(`(^|[^a-z0-9])${w.replace(/[.#-]/g, '\\$&')}`).test(p.hay[k]) ? 2 : 0);
    }
    if (ok) hit.push([s, p]);
  }
  return hit.sort((a, b) => b[0] - a[0]).map((x) => x[1]);
}

let timer;
export function toast(msg) {
  const e = $('#toast'); e.textContent = msg; e.classList.add('on');
  clearTimeout(timer); timer = setTimeout(() => e.classList.remove('on'), 2600);
}
export async function copy(text, msg = t('Prompt copié', 'Prompt copied')) {
  try { await navigator.clipboard.writeText(text); toast(msg); return true; } catch { /* older browsers or blocked permission */ }
  const a = document.createElement('textarea'); a.value = text; a.setAttribute('readonly', ''); a.style.cssText = 'position:fixed;opacity:0';
  document.body.append(a); a.select(); const ok = document.execCommand('copy'); a.remove();
  toast(ok ? msg : t('Copie refusée par le navigateur. Sélectionnez le texte.', 'The browser refused to copy. Select the text instead.'));
  return ok;
}
export function download(name, text, type = 'text/plain') {
  const u = URL.createObjectURL(new Blob([text], { type: `${type};charset=utf-8` }));
  const a = Object.assign(document.createElement('a'), { href: u, download: name });
  document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000);
  toast(t(`${name} téléchargé`, `${name} downloaded`));
}
export function printDocs(docs) {
  $('#print').innerHTML = `<p class="ph">GOLD REPORT · AI Prompt Library · Khaled Belhaj · goldreport.tn</p>` + docs.map((d) => `<article><h1>${esc(d.title)}</h1>${d.meta ? `<p class="pm">${esc(d.meta)}</p>` : ''}<pre>${esc(d.text)}</pre>${d.extra ?? ''}</article>`).join('');
  window.print();
}
export const printable = (p, opts) => ({ title: `${p.id} · ${L(p.title)}`, meta: `${L(db.cat.get(p.category).name)} · ${p.minutes} min`, text: promptText(p, state.lang, opts), extra: `<h2>${t('Validation', 'Validation')}</h2><p>${esc(L(p.validation))}</p><h2>${t('Conseil', 'Tip')}</h2><p>${esc(L(p.tip))}</p>` });

export async function exportMany(ids, kind) {
  const ps = [];
  for (const id of ids) ps.push(await getPrompt(id));
  if (!ps.length) return toast(t('Aucun prompt à exporter', 'No prompt to export'));
  if (kind === 'pdf') return printDocs(ps.map((p) => printable(p)));
  const name = `gold-report-prompts-${ps.length}`;
  if (kind === 'md') return download(`${name}.md`, ps.map((p) => toMarkdown(p, state.lang, ctxOf(p))).join('\n\n'), 'text/markdown');
  if (kind === 'json') return download(`${name}.json`, JSON.stringify(ps.map((p) => ({ id: p.id, title: p.title, level: p.level, tools: p.tools, prompt: { fr: promptText(p, 'fr'), en: promptText(p, 'en') } })), null, 1), 'application/json');
  return download(`${name}.txt`, ps.map((p) => `${p.id} · ${L(p.title)}\n${'='.repeat(60)}\n${promptText(p)}`).join('\n\n\n'));
}
export const linkTo = (id) => `${location.href.split('#')[0]}#/p/${id}?lang=${state.lang}`;
export async function share(id) {
  const url = linkTo(id), title = `${id} · ${L(db.byId.get(id).title)}`;
  if (navigator.share && matchMedia('(pointer: coarse)').matches) { try { await navigator.share({ title, url }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  copy(url, t('Lien copié', 'Link copied'));
}
export function toggleFav(id) {
  const on = !state.fav.includes(id);
  state.fav = on ? [id, ...state.fav] : state.fav.filter((x) => x !== id);
  const ok = save();
  toast(!ok ? t('Stockage local bloqué : favori perdu à la fermeture', 'Local storage is blocked: the favourite will be lost on closing') : on ? t('Ajouté aux favoris', 'Added to favourites') : t('Retiré des favoris', 'Removed from favourites'));
  $$(`[data-fav="${id}"]`).forEach((b) => { b.setAttribute('aria-pressed', String(on)); });
  document.dispatchEvent(new Event('fav'));
}
export function remember(id) { state.history = [id, ...state.history.filter((x) => x !== id)].slice(0, 40); save(); }

export const levelTag = (n) => { const l = db.config.levels[n - 1]; return `<span class="lvl l${n}" title="${esc(l[state.lang])}"><i></i><i></i><i></i><span>${esc(l[state.lang])}</span></span>`; };
export function card(p) {
  const c = db.cat.get(p.cat), on = state.fav.includes(p.id);
  return `<article class="card" data-id="${p.id}"><div class="card-top"><span class="chip-i">${icon(c.icon)}</span><span class="pid">${p.id}</span>${p.agent ? `<span class="tag gold">${t('Agent complet', 'Full agent')}</span>` : ''}<button class="ib fav" data-fav="${p.id}" aria-pressed="${on}" aria-label="${t('Favori', 'Favourite')} : ${esc(L(p.title))}">${icon('star')}</button></div>
<h3><a href="#/p/${p.id}">${esc(L(p.title))}</a></h3><p>${esc(L(p.objective))}</p>
<div class="card-foot">${levelTag(p.level)}<span class="min">${icon('clock')}${p.min} min</span><button class="btn sm ghost" data-copy="${p.id}">${icon('copy')}${t('Copier', 'Copy')}</button></div></article>`;
}
export const cards = (ids) => `<div class="cards">${ids.map((x) => card(typeof x === 'string' ? db.byId.get(x) : x)).join('')}</div>`;
export const promptLinks = (ids) => `<ul class="plinks">${ids.map((id) => { const p = db.byId.get(id); return `<li><a href="#/p/${id}"><span class="pid">${id}</span><span>${esc(L(p.title))}</span>${icon('arrow')}</a></li>`; }).join('')}</ul>`;
/** Prompt text with coloured headings and variables. */
export const paint = (text) => esc(text).replace(/^(#+ .*)$/gm, '<b class="ph1">$1</b>').replace(/\{\{([A-Z0-9_]+)\}\}/g, '<mark>{{$1}}</mark>');
export const head = (title, sub, extra = '') => `<div class="page-head"><h1>${title}</h1>${sub ? `<p>${sub}</p>` : ''}${extra}</div>`;
export const daily = () => { const d = new Date(); const n = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); return db.index[(n * 197) % db.index.length]; };
