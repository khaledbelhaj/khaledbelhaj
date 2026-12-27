// Router, header, footer, global events and keyboard shortcuts.
import { state, save, t, L, esc, db, $, $$, icon, loadBase, getPrompt, promptText, copy, toast, toggleFav } from './ui.mjs';
import { home } from './home.mjs';
import { library } from './library.mjs';
import { promptPage, playground } from './prompt.mjs';
import { builder } from './builder.mjs';
import { studio, favourites, sectionName } from './studio.mjs';

const main = $('#main');
let leave = null, copyHere = null, draft = '', turn = 0;

const NAV = [['library', () => t('Bibliothèque', 'Library')], ['builder', () => 'Builder'], ['playground', () => 'Playground'], ['studio', () => 'Studio'], ['favourites', () => t('Favoris', 'Favourites')]];
function chrome(route) {
  document.documentElement.lang = state.lang; document.documentElement.dataset.theme = state.theme;
  $('meta[name=theme-color]').content = state.theme === 'dark' ? '#071426' : '#F7F5EF';
  $('.skip').textContent = t('Aller au contenu', 'Skip to content');
  $('#top').innerHTML = `<div class="wrap top"><a class="logo" href="#/" aria-label="GOLD REPORT AI Prompt Studio, ${t('accueil', 'home')}"><img src="assets/favicon.png" alt="" width="34" height="34"><span><b>GOLD REPORT</b><small>AI Prompt Studio</small></span></a>
<nav id="nav" aria-label="${t('Navigation principale', 'Main navigation')}">${NAV.map(([k, l]) => `<a href="#/${k}" ${route === k ? 'aria-current="page"' : ''}>${l()}</a>`).join('')}</nav>
<div class="top-r"><button class="ib" id="lang" aria-label="${t('Switch to English', 'Passer en français')}"><b>${t('EN', 'FR')}</b></button><button class="ib" id="theme" aria-label="${state.theme === 'dark' ? t('Passer en mode clair', 'Switch to light mode') : t('Passer en mode sombre', 'Switch to dark mode')}">${icon(state.theme === 'dark' ? 'sun' : 'moon')}</button><button class="ib hk" id="hk" aria-label="${t('Raccourcis clavier', 'Keyboard shortcuts')}">${icon('help')}</button><button class="ib burger" id="burger" aria-expanded="false" aria-controls="nav" aria-label="Menu">${icon('menu')}</button></div></div>`;
  $('#lang').addEventListener('click', () => { state.lang = state.lang === 'fr' ? 'en' : 'fr'; save(); if (location.hash.includes('lang=')) history.replaceState(null, '', location.hash.replace(/([?&])lang=\w+/, `$1lang=${state.lang}`)); go(true); $('#lang').focus(); });
  $('#theme').addEventListener('click', () => { state.theme = state.theme === 'dark' ? 'light' : 'dark'; save(); chrome(route); $('#theme').focus(); });
  $('#hk').addEventListener('click', help);
  $('#burger').addEventListener('click', (e) => { const o = $('#nav').classList.toggle('open'); e.currentTarget.setAttribute('aria-expanded', String(o)); });
  const c = db.config;
  $('#foot').innerHTML = `<div class="wrap foot"><div><b>GOLD REPORT · AI Prompt Library</b><p>${t('Aucun compte, aucun traceur, aucune donnée collectée. Vos favoris et versions restent dans ce navigateur.', 'No account, no tracker, no data collected. Your favourites and versions stay in this browser.')}</p><p>${t('Données et exemples fictifs. Vérifiez toujours une réponse d\'IA avant de décider.', 'Fictitious data and examples. Always verify an AI answer before deciding.')}</p></div><ul><li><a href="${c.folder}" target="_blank" rel="noopener">GitHub</a></li><li><a href="${c.linkedin}" target="_blank" rel="noopener">LinkedIn</a></li><li><a href="${c.website}" target="_blank" rel="noopener">goldreport.tn</a></li><li><a href="../">${t('Portfolio', 'Portfolio')}</a></li></ul><p class="v">Version ${c.version} · ${db.stats.prompts} prompts · Khaled Belhaj</p></div>`;
}
function help() {
  const d = $('#help'), K = [['/', t('Rechercher', 'Search')], ['C', t('Copier le prompt affiché', 'Copy the displayed prompt')], ['F', t('Ajouter ou retirer des favoris', 'Add to or remove from favourites')], ['J K', t('Prompt suivant ou précédent dans une liste', 'Next or previous prompt in a list')], ['L', t('Changer de langue', 'Change language')], ['T', t('Changer de thème', 'Change theme')], ['?', t('Afficher cette aide', 'Show this help')]];
  d.innerHTML = `<h2 id="help-title">${t('Raccourcis clavier', 'Keyboard shortcuts')}</h2><dl>${K.map(([k, l]) => `<div><dt>${k.split(' ').map((x) => `<kbd>${x}</kbd>`).join(' ')}</dt><dd>${l}</dd></div>`).join('')}</dl><form method="dialog"><button class="btn gold">${t('Fermer', 'Close')}</button></form>`;
  d.showModal();
}

async function go(same = false) {
  const my = ++turn, [path, qs] = location.hash.replace(/^#/, '').split('?'), [, route = '', id] = path.split('/'), params = new URLSearchParams(qs);
  if (['fr', 'en'].includes(params.get('lang')) && params.get('lang') !== state.lang) { state.lang = params.get('lang'); save(); }
  const y = scrollY;
  leave?.(); leave = null; copyHere = null; chrome(route === 'p' ? 'library' : route);
  const root = document.createElement('div'); main.replaceChildren(root);
  try {
    let title = '';
    if (!route) leave = home(root);
    else if (route === 'library') { title = t('Bibliothèque', 'Library'); library(root, params); }
    else if (route === 'p') { title = id; copyHere = await promptPage(root, id); title = db.byId.has(id) ? `${L(db.byId.get(id).title)} · ${id}` : id; }
    else if (route === 'playground') { title = 'Prompt Playground'; copyHere = await playground(root, id, draft); draft = ''; }
    else if (route === 'builder') { title = 'Prompt Builder'; copyHere = builder(root); }
    else if (route === 'studio') { title = sectionName(id); await studio(root, id, params); }
    else if (route === 'favourites') { title = t('Favoris', 'Favourites'); const f = favourites(root); leave = f.off; }
    else { root.innerHTML = `<div class="wrap empty"><h1>${t('Page introuvable', 'Page not found')}</h1><a class="btn" href="#/">${t("Retour à l'accueil", 'Back to home')}</a></div>`; }
    if (my !== turn) return;
    document.title = `${title ? title + ' · ' : ''}GOLD REPORT AI Prompt Studio`;
  } catch (e) {
    console.error(e);
    if (my === turn) root.innerHTML = `<div class="wrap empty"><h1>${t('Le contenu ne s\'est pas chargé', 'The content did not load')}</h1><p>${t('Vérifiez la connexion, puis réessayez.', 'Check the connection, then try again.')}</p><button class="btn gold" id="retry">${t('Réessayer', 'Try again')}</button></div>`;
    $('#retry')?.addEventListener('click', () => go());
  }
  if (same) scrollTo(0, y); else { scrollTo(0, 0); if (route) main.focus({ preventScroll: true }); }
}

document.addEventListener('click', async (e) => {
  const f = e.target.closest('[data-fav]'), c = e.target.closest('[data-copy]'), x = e.target.closest('[data-ex]');
  if (f) return toggleFav(f.dataset.fav);
  if (c) { try { copy(promptText(await getPrompt(c.dataset.copy))); } catch { toast(t('Le prompt ne s\'est pas chargé', 'The prompt did not load')); } return; }
  if (x) { const { exportMany } = await import('./ui.mjs'); return exportMany(state.fav, x.dataset.ex); }
  $$('details.menu[open]').forEach((d) => { if (!d.contains(e.target)) d.open = false; });
  if (e.target.closest('#nav a')) $('#nav').classList.remove('open');
});
document.addEventListener('draft', (e) => { draft = e.detail; delete state.saved.custom; location.hash = '#/playground/custom'; });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { $$('details.menu[open]').forEach((d) => { d.open = false; $('summary', d).focus(); }); $('#nav').classList.remove('open'); }
  if (e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || $('#help').open) return;
  const k = e.key.toLowerCase(), here = location.hash.match(/#\/p\/([\w-]+)/)?.[1] ?? document.activeElement?.closest?.('[data-id]')?.dataset.id;
  if (k === '/') { e.preventDefault(); const q = $('#q') ?? $('#hq'); if (q) q.focus(); else { location.hash = '#/library'; setTimeout(() => $('#q')?.focus(), 60); } }
  else if (k === '?') help();
  else if (k === 'l') $('#lang').click();
  else if (k === 't') $('#theme').click();
  else if (k === 'f' && here) toggleFav(here);
  else if (k === 'c') { if (copyHere) copyHere(); else if (here) $(`[data-copy="${here}"]`)?.click(); }
  else if (k === 'j' || k === 'k') { const a = $$('[data-id] h3 a'); if (!a.length) return; const i = a.indexOf(document.activeElement); a[Math.max(0, Math.min(a.length - 1, i + (k === 'j' ? 1 : -1)))].focus(); }
});

document.documentElement.dataset.theme = state.theme;
try { await loadBase(); addEventListener('hashchange', () => go()); await go(); } catch (e) {
  console.error(e);
  main.innerHTML = `<div class="wrap empty"><h1>${t('La bibliothèque ne s\'est pas chargée', 'The library did not load')}</h1><p>${location.protocol === 'file:' ? t('Ouvrez le dossier avec un petit serveur local, par exemple : python -m http.server', 'Open the folder with a small local server, for example: python -m http.server') : t('Vérifiez la connexion, puis rechargez la page.', 'Check the connection, then reload the page.')}</p></div>`;
}
