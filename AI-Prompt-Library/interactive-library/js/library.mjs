// Library page: search, facets, grid or list, exports of the current selection.
import { state, save, t, L, esc, db, $, icon, search, card, head, exportMany, levelTag } from './ui.mjs';

const TIME = [[5, '≤ 5 min'], [8, '≤ 8 min'], [10, '≤ 10 min'], [99, '> 10 min']];
const FACETS = [
  ['cat', () => t('Catégorie', 'Category'), () => db.categories.map((c) => [c.id, L(c.name)]), (p) => [p.cat]],
  ['role', () => t('Métier', 'Job'), () => db.config.roles.map((r) => [r.id, r[state.lang]]), (p) => p.roles],
  ['level', () => t('Niveau', 'Level'), () => db.config.levels.map((l) => [String(l.id), l[state.lang]]), (p) => [String(p.level)]],
  ['tool', () => t('Outil IA', 'AI tool'), () => db.config.tools.map((x) => [x.id, x.name]), (p) => p.tools],
  ['col', () => 'Collection', () => db.config.collections.map((c) => [c.id, c[state.lang]]), (p) => [p.col]],
  ['time', () => t('Durée', 'Time'), () => TIME.map(([n, l]) => [String(n), l]), (p) => TIME.filter(([n]) => (n === 99 ? p.min > 10 : p.min <= n)).map(([n]) => String(n))],
];
const PAGE = 36;

export function library(root, params) {
  const q = Object.fromEntries(params);
  let shown = PAGE, list = [];
  root.innerHTML = `<div class="wrap"><div id="lib-head"></div>
<div class="filters" role="search"><label class="search">${icon('search')}<input id="q" type="search" autocomplete="off" value="${esc(q.q ?? '')}" placeholder="${t('Chercher : marge, RECHERCHEX, relance…', 'Search: margin, XLOOKUP, reminder…')}" aria-label="${t('Rechercher un prompt', 'Search prompts')}"><kbd>/</kbd></label>
<div class="facets" id="facets"></div></div>
<div class="bar"><p id="count" role="status" aria-live="polite"></p><div class="bar-r"><button class="btn sm ghost" id="reset">${icon('close')}${t('Réinitialiser', 'Reset')}</button>
<details class="menu"><summary class="btn sm">${icon('download')}${t('Télécharger la sélection', 'Download selection')}</summary><div>${[['md', 'Markdown'], ['txt', 'TXT'], ['pdf', t('PDF imprimable', 'Printable PDF')], ['json', 'JSON FR + EN']].map(([k, l]) => `<button data-x="${k}">${l}</button>`).join('')}</div></details>
<div class="seg" role="group" aria-label="${t('Affichage', 'View')}"><button data-v="grid" aria-label="${t('Grille', 'Grid')}">${icon('cards')}</button><button data-v="list" aria-label="${t('Liste', 'List')}">${icon('list')}</button></div></div></div>
<div id="results"></div><div class="more"><button class="btn" id="more">${t('Afficher la suite', 'Show more')}</button></div></div>`;

  const match = (p, skip) => FACETS.every(([k, , , get]) => k === skip || !q[k] || get(p).includes(q[k]));
  function apply(push = true) {
    const base = search(q.q ?? '');
    list = base.filter((p) => match(p));
    $('#facets').innerHTML = FACETS.map(([k, label, opts, get]) => {
      const n = {}; for (const p of base) if (match(p, k)) for (const v of get(p)) n[v] = (n[v] ?? 0) + 1;
      return `<label class="${q[k] ? 'on' : ''}"><span>${label()}</span><select data-k="${k}"><option value="">${t('Tous', 'All')}</option>${opts().map(([v, l]) => `<option value="${v}" ${q[k] === v ? 'selected' : ''} ${n[v] || q[k] === v ? '' : 'disabled'}>${esc(l)} (${n[v] ?? 0})</option>`).join('')}</select></label>`;
    }).join('');
    const c = q.cat && db.cat.get(q.cat);
    $('#lib-head').innerHTML = c
      ? `<div class="cat-hero"><img src="images/covers/${c.id}.svg" alt="" width="1200" height="420"><div><h1>${esc(L(c.name))}</h1><p>${esc(L(c.intro))}</p>${c.sensitive ? `<p class="warn">${icon('shield')}${t('Domaine sensible : données fictives ou anonymisées, décision humaine.', 'Sensitive domain: fictitious or anonymised data, human decision.')}</p>` : ''}<p class="advice"><b>${t('Conseil de Khaled Belhaj', "Khaled Belhaj's advice")}</b> ${esc(L(c.advice))}</p><p class="rel">${t('À compléter avec', 'Goes well with')} ${c.related.map((r) => `<a href="#/library?cat=${r}">${esc(L(db.cat.get(r).name))}</a>`).join(' ')}</p></div></div>`
      : head(t('Bibliothèque', 'Library'), t('Cherchez dans les deux langues. Les filtres se combinent.', 'Search in both languages. Filters combine.'));
    const n = list.length;
    $('#count').textContent = n === 0 ? t('Aucun prompt', 'No prompt') : `${n} prompt${n > 1 ? 's' : ''}`;
    render();
    if (push) { const s = new URLSearchParams(Object.entries(q).filter(([, v]) => v)).toString(); history.replaceState(null, '', `#/library${s ? '?' + s : ''}`); }
  }
  function render() {
    const part = list.slice(0, shown);
    $('#results').innerHTML = !list.length
      ? `<div class="empty"><h2>${t('Rien ne correspond', 'Nothing matches')}</h2><p>${t('Essayez un seul mot, ou retirez un filtre.', 'Try a single word, or remove a filter.')}</p><button class="btn" id="reset2">${t('Tout afficher', 'Show all')}</button></div>`
      : state.view === 'grid' ? `<div class="cards">${part.map(card).join('')}</div>`
      : `<div class="rows">${part.map((p) => `<article class="row" data-id="${p.id}"><span class="pid">${p.id}</span><div><h3><a href="#/p/${p.id}">${esc(L(p.title))}</a></h3><p>${esc(L(p.objective))}</p></div>${levelTag(p.level)}<span class="min">${p.min} min</span><button class="ib" data-copy="${p.id}" aria-label="${t('Copier', 'Copy')} ${p.id}">${icon('copy')}</button><button class="ib fav" data-fav="${p.id}" aria-pressed="${state.fav.includes(p.id)}" aria-label="${t('Favori', 'Favourite')} ${p.id}">${icon('star')}</button></article>`).join('')}</div>`;
    $('.more').hidden = list.length <= shown;
    root.querySelectorAll('[data-v]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.v === state.view)));
    $('#reset2')?.addEventListener('click', reset);
  }
  function reset() { for (const k in q) delete q[k]; $('#q').value = ''; shown = PAGE; apply(); $('#q').focus(); }
  let wait;
  $('#q').addEventListener('input', (e) => { clearTimeout(wait); wait = setTimeout(() => { q.q = e.target.value.trim(); shown = PAGE; apply(); }, 90); });
  $('#facets').addEventListener('change', (e) => { const k = e.target.dataset.k; q[k] = e.target.value; shown = PAGE; apply(); $(`[data-k="${k}"]`).focus(); });
  $('#reset').addEventListener('click', reset);
  $('#more').addEventListener('click', () => { const from = shown; shown += PAGE; render(); root.querySelectorAll('#results h3 a')[from]?.focus({ preventScroll: true }); });
  root.querySelectorAll('[data-v]').forEach((b) => b.addEventListener('click', () => { state.view = b.dataset.v; save(); render(); }));
  root.querySelectorAll('[data-x]').forEach((b) => b.addEventListener('click', () => { b.closest('details').open = false; exportMany(list.map((p) => p.id), b.dataset.x); }));
  apply(false);
}
