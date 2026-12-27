// Home page.
import { state, t, L, esc, db, $, $$, icon, search, cards, promptLinks, daily } from './ui.mjs';
import { neural } from './neural.mjs';
import { SECTIONS } from './studio.mjs';

export function home(root) {
  const s = db.stats, C = db.config, ba = db.content.beforeAfter[0], d = daily();
  const tries = t(['marge', 'RECHERCHEX', 'trésorerie', 'agent', 'relance'], ['margin', 'XLOOKUP', 'cash', 'agent', 'reminder']);
  root.innerHTML = `<section class="hero"><div class="wrap hero-g"><div class="hero-t"><p class="brand"><b>GOLD REPORT</b><span>AI Prompt Studio</span></p>
<h1>${t('Préparez la question. Vérifiez la réponse.', 'Prepare the question. Verify the answer.')}</h1>
<p class="lead">${t(`${s.prompts} prompts professionnels pour Power BI, Excel, la finance et l'IA. Chacun arrive avec un exemple et un moyen de contrôler le résultat.`, `${s.prompts} professional prompts for Power BI, Excel, finance and AI. Each one comes with an example and a way to check the result.`)}</p>
<form class="search big" role="search" id="hs"><label class="sr" for="hq">${t('Rechercher un prompt', 'Search prompts')}</label>${icon('search')}<input id="hq" type="search" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="sug" aria-autocomplete="list" placeholder="${t('Quel travail avez-vous à faire ?', 'What do you need to get done?')}"><button class="btn gold">${t('Chercher', 'Search')}</button><ul id="sug" role="listbox" hidden></ul></form>
<p class="tries">${t('Essayez', 'Try')} ${tries.map((x) => `<a href="#/library?q=${encodeURIComponent(x)}">${x}</a>`).join('')}</p></div>
<div class="hero-c"><canvas id="net" role="img" aria-label="${t('Animation : rôle, contexte, données, règles et format traversent un réseau et donnent une réponse à vérifier.', 'Animation: role, context, data, rules and format cross a network and give an answer to verify.')}"></canvas></div></div>
<dl class="wrap counters"><div><dd>${s.prompts}</dd><dt>${t('prompts bilingues', 'bilingual prompts')}</dt></div><div><dd>${s.categories}</dd><dt>${t('catégories', 'categories')}</dt></div><div><dd>${s.agents}</dd><dt>${t('agents spécifiés', 'specified agents')}</dt></div><div><dd>${s.datasets}</dd><dt>${t("fichiers d'exercice", 'practice files')}</dt></div></dl></section>
<div class="wrap">
<section class="sec"><div class="sec-h"><h2>${t('Collections', 'Collections')}</h2><a href="#/library">${t('Tout voir', 'See all')}${icon('arrow')}</a></div><div class="cols">${C.collections.map((c, i) => `<a class="col ${i === 0 ? 'wide' : ''}" href="#/library?col=${c.id}"><img src="images/collections/${c.id}.svg" alt="" loading="lazy" width="640" height="360"><span><b>${c[state.lang]}</b><small>${esc(L(c.text))}</small></span></a>`).join('')}</div></section>
<section class="sec jobs"><div class="sec-h"><h2>${t('Parcours par métier', 'Paths by job')}</h2></div><div class="jt" role="tablist" aria-label="${t('Métiers', 'Jobs')}">${db.content.jobs.map((j, i) => { const r = db.role.get(j.role); return `<button role="tab" id="jt-${i}" aria-controls="jp" aria-selected="${!i}" tabindex="${i ? -1 : 0}">${icon(r.icon)}${r[state.lang]}</button>`; }).join('')}</div><div id="jp" class="panel" role="tabpanel"></div></section>
<section class="sec split"><div class="panel dayc"><p class="date">Prompt of the Day</p><h2><a href="#/p/${d.id}">${esc(L(d.title))}</a></h2><p>${esc(L(d.objective))}</p><div class="actions"><button class="btn gold" data-copy="${d.id}">${icon('copy')}${t('Copier', 'Copy')}</button><a class="btn" href="#/playground/${d.id}">${icon('edit')}${t('Adapter', 'Adapt')}</a></div></div>
<div class="panel bax"><div class="b"><h3>${t('Avant', 'Before')}</h3><p>${esc(L(ba.before))}</p></div><div class="a"><h3>${t('Après', 'After')}</h3><p>${esc(L(ba.after))}</p></div><a href="#/studio/before-after">${t('Voir les huit exemples', 'See all eight examples')}${icon('arrow')}</a></div></section>
<section class="sec"><div class="sec-h"><h2>${t('Recommandés', 'Recommended')}</h2></div>${cards(db.content.featured.slice(0, 6))}</section>
<section class="cta panel"><div><h2>Prompt Builder</h2><p>${t('Dix choix, un prompt structuré. Vous voyez chaque règle appliquée.', 'Ten choices, one structured prompt. You can see every rule applied.')}</p></div><a class="btn gold" href="#/builder">${icon('wand')}${t('Construire un prompt', 'Build a prompt')}</a></section>
<section class="sec"><div class="sec-h"><h2>${t('Nouveautés', 'New')}</h2></div>${promptLinks(db.content.new)}</section>
<section class="sec"><div class="sec-h"><h2>Studio</h2><a href="#/studio">${t('Tout voir', 'See all')}${icon('arrow')}</a></div><div class="tiles">${SECTIONS.filter((x) => ['chains', 'before-after', 'path', 'powerbi-doctor', 'excel-rescue', 'security', 'challenges', '30-days'].includes(x[0])).map(([id, ic, n, x]) => `<a class="tile" href="#/studio/${id}"><span class="chip-i">${icon(ic)}</span><h3>${esc(n)}</h3><p>${esc(x())}</p></a>`).join('')}</div></section>
<section class="sec author"><img src="assets/gold-report-logo.png" alt="Logo GOLD REPORT" width="150" height="150" loading="lazy"><div><h2>Khaled Belhaj</h2><p class="role">Microsoft Certified Trainer (MCT)<br>Senior Power BI &amp; Applied AI Consultant<br>Founder, GOLD REPORT Consulting</p><p>${t("Je construis des modèles Power BI que l'on peut contrôler, et je forme les équipes à garder leur jugement face à l'IA. Cette bibliothèque applique la même règle : pas de réponse sans moyen de la vérifier.", 'I build Power BI models that can be checked, and I train teams to keep their own judgement when using AI. This library follows the same rule: no answer without a way to verify it.')}</p><div class="actions"><a class="btn" href="${C.folder}" target="_blank" rel="noopener">${icon('github')}GitHub</a><a class="btn" href="${C.linkedin}" target="_blank" rel="noopener">${icon('linkedin')}LinkedIn</a><a class="btn" href="${C.website}" target="_blank" rel="noopener">goldreport.tn</a></div></div></section></div>`;

  const jobs = db.content.jobs, tabs = $$('.jt [role=tab]');
  const show = (i, focus) => {
    tabs.forEach((b, k) => { b.setAttribute('aria-selected', String(k === i)); b.tabIndex = k === i ? 0 : -1; }); if (focus) tabs[i].focus();
    const j = jobs[i]; $('#jp').setAttribute('aria-labelledby', `jt-${i}`);
    $('#jp').innerHTML = `<p class="lead">${esc(L(j.text))}</p><ol class="steps">${j.prompts.map((id) => `<li><a href="#/p/${id}"><b>${esc(L(db.byId.get(id).title))}</b><span class="pid">${id}</span></a></li>`).join('')}</ol><a class="btn sm" href="#/library?role=${j.role}">${t(`Les ${s.byRole[j.role]} prompts de ce métier`, `All ${s.byRole[j.role]} prompts for this job`)}</a>`;
  };
  tabs.forEach((b, i) => { b.addEventListener('click', () => show(i)); b.addEventListener('keydown', (e) => { const x = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (x) { e.preventDefault(); show((i + x + tabs.length) % tabs.length, true); } }); });
  show(0);

  const inp = $('#hq'), box = $('#sug'); let act = -1, hits = [];
  const close = () => { box.hidden = true; inp.setAttribute('aria-expanded', 'false'); inp.removeAttribute('aria-activedescendant'); act = -1; };
  const mark = () => { [...box.children].forEach((x, i) => x.setAttribute('aria-selected', String(i === act))); if (act >= 0) inp.setAttribute('aria-activedescendant', `s${act}`); };
  inp.addEventListener('input', () => {
    hits = inp.value.trim().length > 1 ? search(inp.value).slice(0, 6) : [];
    if (!hits.length) return close();
    act = -1; box.innerHTML = hits.map((p, i) => `<li role="option" id="s${i}" aria-selected="false" data-i="${i}"><span class="pid">${p.id}</span>${esc(L(p.title))}</li>`).join('');
    box.hidden = false; inp.setAttribute('aria-expanded', 'true');
  });
  inp.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); const x = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (x && !box.hidden) { e.preventDefault(); act = (act + x + hits.length) % hits.length; mark(); } });
  inp.addEventListener('blur', () => setTimeout(close, 150));
  box.addEventListener('pointerdown', (e) => { const x = e.target.closest('[data-i]'); if (x) location.hash = `#/p/${hits[x.dataset.i].id}`; });
  $('#hs').addEventListener('submit', (e) => { e.preventDefault(); location.hash = act >= 0 ? `#/p/${hits[act].id}` : `#/library?q=${encodeURIComponent(inp.value.trim())}`; });
  return neural($('#net'), t(['Rôle', 'Contexte', 'Données', 'Règles', 'Format'], ['Role', 'Context', 'Data', 'Rules', 'Format']), t('Réponse\nà vérifier', 'Answer\nto verify'));
}
