// Studio sections: prompt of the day, chains, before and after, challenges, toolbox, recipes, doctors, job spaces, security, paths, 30 days, tools.
import { state, save, t, L, esc, db, $, $$, icon, card, cards, promptLinks, head, daily, getPrompt, promptText, paint, copy, toast } from './ui.mjs';
import { comparePage } from './prompt.mjs';

const li = (a) => a.map((x) => `<li>${esc(x)}</li>`).join('');
const wrap = (h, b) => `<div class="wrap">${h}${b}</div>`;

export const SECTIONS = [
  ['day', 'star', 'Prompt of the Day', () => t('Un prompt différent chaque jour, le même pour tout le monde.', 'A different prompt every day, the same for everyone.')],
  ['chains', 'route', 'Prompt Chains', () => t('Des prompts qui se passent le relais jusqu\'au livrable.', 'Prompts that hand over to each other up to the deliverable.')],
  ['before-after', 'edit', 'Before & After', () => t('Une demande vague, sa version précise, et la raison.', 'A vague request, its precise version, and the reason.')],
  ['challenges', 'target', 'Prompt Challenges', () => t('Huit exercices avec indice et corrigé.', 'Eight exercises with a hint and answers.')],
  ['toolbox', 'box', 'AI Business Toolbox', () => t('Partez de votre problème, pas de la catégorie.', 'Start from your problem, not from the category.')],
  ['recipes', 'list', 'Prompt Recipes', () => t('Ingrédients, étapes et durée pour un résultat concret.', 'Ingredients, steps and time for a concrete result.')],
  ['powerbi-doctor', 'chart', 'Power BI Doctor', () => t('Un symptôme, ses causes probables, les contrôles à faire.', 'A symptom, its likely causes, the checks to run.')],
  ['excel-rescue', 'grid', 'Excel Rescue', () => t('Les erreurs Excel expliquées, avec le prompt utile.', 'Excel errors explained, with the useful prompt.')],
  ['improve', 'wand', 'Prompts that improve other prompts', () => t('Vingt prompts pour réécrire, tester et protéger les vôtres.', 'Twenty prompts to rewrite, test and protect your own.')],
  ['cfo', 'compass', 'AI for CFO', () => t('Le calendrier financier, avec un prompt à chaque étape.', 'The finance calendar, with a prompt at every step.')],
  ['trainers', 'cap', 'AI for Trainers', () => t('Avant, pendant et après la formation.', 'Before, during and after training.')],
  ['security', 'shield', 'AI Security Check', () => t('Dix questions avant de partager un document avec une IA.', 'Ten questions before sharing a document with AI.')],
  ['compare', 'cards', 'Prompt Comparison', () => t('Deux prompts côte à côte.', 'Two prompts side by side.')],
  ['path', 'flag', 'Learning Path', () => t('Trois parcours, avec une preuve à la fin.', 'Three paths, each ending with proof.')],
  ['30-days', 'check', '30 Days AI Challenge', () => t('Une petite action par jour, suivie dans votre navigateur.', 'One small action a day, tracked in your browser.')],
  ['tools', 'copilot', 'AI Tools', () => t('Huit outils, leurs limites et la source officielle.', 'Eight tools, their limits and the official source.')],
];
const H = (id) => { const s = SECTIONS.find((x) => x[0] === id); return head(s[2], s[3](), `<div class="head-act"><a class="btn sm ghost" href="#/studio">${t('Toutes les sections', 'All sections')}</a></div>`); };

export function hub(root) {
  root.innerHTML = wrap(head('Studio', t('Seize façons d\'entrer dans la bibliothèque : apprendre, dépanner, enchaîner, vérifier.', 'Sixteen ways into the library: learn, fix, chain, verify.')), `<div class="tiles">${SECTIONS.map(([id, ic, n, d]) => `<a class="tile" href="#/studio/${id}"><span class="chip-i">${icon(ic)}</span><h3>${esc(n)}</h3><p>${esc(d())}</p></a>`).join('')}</div>`);
}

const V = {
  async day(root) {
    const m = daily(), p = await getPrompt(m.id), d = new Date().toLocaleDateString(state.lang, { weekday: 'long', day: 'numeric', month: 'long' });
    root.innerHTML = wrap(H('day'), `<div class="day"><div><p class="date">${d}</p><h2><a href="#/p/${p.id}">${esc(L(p.title))}</a></h2><p class="lead">${esc(L(p.objective))}</p><blockquote class="tip"><p>${esc(L(p.tip))}</p><footer>Khaled Belhaj</footer></blockquote><div class="actions"><button class="btn gold" data-copy="${p.id}">${icon('copy')}${t('Copier', 'Copy')}</button><a class="btn" href="#/playground/${p.id}">${icon('edit')}${t('Remplir et adapter', 'Fill in and adapt')}</a></div></div><pre tabindex="0">${paint(promptText(p))}</pre></div>`);
  },
  chains(root) {
    root.innerHTML = wrap(H('chains'), db.content.chains.map((c) => `<section class="chain" id="${c.id}"><div class="ch-h"><h2>${esc(L(c.title))}</h2><p>${esc(L(c.goal))}</p><button class="btn sm" data-chain="${c.id}">${icon('copy')}${t('Copier la chaîne', 'Copy the chain')}</button></div><ol>${c.prompts.map((id, i) => `<li><a href="#/p/${id}"><span class="pid">${id}</span>${esc(L(db.byId.get(id).title))}</a>${i < c.prompts.length - 1 ? `<p class="hand">${icon('arrow')}<span>${t('À transmettre :', 'Hand over:')} ${esc(c.handover[state.lang][i])}</span></p>` : ''}</li>`).join('')}</ol></section>`).join(''));
    $$('[data-chain]', root).forEach((b) => b.addEventListener('click', async () => {
      const c = db.content.chains.find((x) => x.id === b.dataset.chain); const ps = await Promise.all(c.prompts.map(getPrompt));
      copy(ps.map((p, i) => `===== ${i + 1}/${ps.length} · ${p.id} · ${L(p.title)} =====\n${i ? `${t('Reprendre du prompt précédent :', 'Carry over from the previous prompt:')} ${c.handover[state.lang][i - 1]}\n` : ''}\n${promptText(p)}`).join('\n\n'), t('Chaîne copiée', 'Chain copied'));
    }));
  },
  'before-after'(root) {
    root.innerHTML = wrap(H('before-after'), db.content.beforeAfter.map((x) => `<section class="ba"><h2>${esc(L(x.title))}</h2><div class="ba-g"><div class="b"><h3>${t('Avant', 'Before')}</h3><p>${esc(L(x.before))}</p></div><div class="a"><h3>${t('Après', 'After')}</h3><p>${esc(L(x.after))}</p></div></div><div class="ba-w"><ul>${li(x.why[state.lang])}</ul><a class="btn sm" href="#/p/${x.prompt}">${x.prompt}${icon('arrow')}</a></div></section>`).join(''));
  },
  challenges(root) {
    root.innerHTML = wrap(H('challenges'), `<div class="chs">${db.content.challenges.map((c) => `<section class="panel"><span class="tag">${db.config.levels[c.level - 1][state.lang]}</span><h2>${esc(L(c.title))}</h2><p>${esc(L(c.brief))}</p>${c.dataset ? `<p><a class="btn sm" href="datasets/${c.dataset}" download>${icon('download')}${c.dataset}</a></p>` : ''}<details><summary>${t('Voir un indice', 'Show a hint')}</summary><p>${esc(L(c.hint))}</p></details><details><summary>${t('Voir le corrigé', 'Show the answer')}</summary><p>${esc(L(c.solution))}</p><h3>${t('Votre prompt est réussi si', 'Your prompt succeeds if')}</h3><ul>${li(c.criteria[state.lang])}</ul><p><a href="#/p/${c.prompt}">${c.prompt} · ${esc(L(db.byId.get(c.prompt).title))}</a></p></details></section>`).join('')}</div>`);
  },
  toolbox(root) {
    root.innerHTML = wrap(H('toolbox'), `<div class="needs">${db.content.toolbox.map((x) => `<section class="panel"><h2>${esc(L(x.need))}</h2>${promptLinks(x.prompts)}</section>`).join('')}</div>`);
  },
  recipes(root) {
    root.innerHTML = wrap(H('recipes'), `<div class="chs">${db.content.recipes.map((r) => `<section class="panel"><span class="min">${icon('clock')}${r.minutes} min</span><h2>${esc(L(r.title))}</h2><p>${esc(L(r.result))}</p><h3>${t('Ingrédients', 'Ingredients')}</h3><p class="tags">${r.ingredients[state.lang].map((x) => `<span class="tag">${esc(x)}</span>`).join('')}</p><h3>${t('Préparation', 'Steps')}</h3><ol>${li(r.steps[state.lang])}</ol>${promptLinks(r.prompts)}</section>`).join('')}</div>`);
  },
  'powerbi-doctor': (root) => doctor(root, 'powerbi-doctor', db.content.powerbiDoctor),
  'excel-rescue': (root) => doctor(root, 'excel-rescue', db.content.excelRescue),
  improve(root) { root.innerHTML = wrap(H('improve'), cards(db.index.filter((p) => p.cat === '02-Prompt-Engineering'))); },
  cfo: (root) => timeline(root, 'cfo', db.content.cfo),
  trainers: (root) => timeline(root, 'trainers', db.content.trainers),
  security(root) {
    const Q = db.content.security, a = {};
    root.innerHTML = wrap(H('security'), `<div class="secu"><ol class="qs">${Q.map((q) => `<li><fieldset><legend>${esc(L(q.question))}</legend><p>${esc(L(q.why))}</p><div class="yn">${[['yes', t('Oui', 'Yes')], ['no', t('Non', 'No')], ['idk', t('Je ne sais pas', 'I do not know')]].map(([v, l]) => `<label><input type="radio" name="${q.id}" value="${v}"><span>${l}</span></label>`).join('')}</div><p class="fix" id="fix-${q.id}" hidden></p></fieldset></li>`).join('')}</ol><aside class="panel verdict" id="verdict" role="status" aria-live="polite"></aside></div>`);
    const draw = () => {
      const n = Object.keys(a).length, bad = Q.filter((q) => a[q.id] === 'yes' || a[q.id] === 'idk'), has = (r) => bad.some((q) => q.risk === r);
      const [cls, title, txt] = has('stop') ? ['stop', t('Ne partagez pas ce document', 'Do not share this document'), t('Au moins une réponse interdit le partage en l\'état.', 'At least one answer rules out sharing as it stands.')]
        : has('ask') ? ['ask', t('Demandez un accord', 'Ask for approval'), t('Une autre personne doit valider ce partage.', 'Someone else must approve this sharing.')]
        : has('fix') ? ['fix', t('Corrigez puis recommencez', 'Fix, then start again'), t('Le document peut être nettoyé avant le partage.', 'The document can be cleaned before sharing.')]
        : n === Q.length ? ['ok', t('Aucun risque signalé', 'No risk reported'), t('Vos réponses ne montrent pas de blocage. Les règles de votre organisation restent prioritaires.', 'Your answers show no obstacle. Your organisation\'s rules still come first.')]
        : ['', t('Répondez aux dix questions', 'Answer all ten questions'), t('Le résultat se met à jour à chaque réponse.', 'The result updates with each answer.')];
      $('#verdict').className = `panel verdict ${cls}`;
      $('#verdict').innerHTML = `${icon(cls === 'ok' ? 'check' : 'shield')}<h2>${title}</h2><p>${txt}</p><p class="hint">${n}/${Q.length}</p>${bad.length ? `<h3>${t('À faire', 'To do')}</h3><ul>${bad.map((q) => `<li>${esc(L(q.fix))}</li>`).join('')}</ul>` : ''}<p class="hint">${t('Aide pratique, sans valeur juridique. Rien n\'est envoyé.', 'Practical help, not legal advice. Nothing is sent.')}</p><button class="btn sm" id="again">${t('Recommencer', 'Start again')}</button>`;
      $('#again').addEventListener('click', () => { for (const k in a) delete a[k]; $$('input', root).forEach((i) => { i.checked = false; }); $$('.fix', root).forEach((x) => { x.hidden = true; }); draw(); });
    };
    $('.qs').addEventListener('change', (e) => { const q = Q.find((x) => x.id === e.target.name); a[q.id] = e.target.value; const f = $(`#fix-${q.id}`); f.hidden = e.target.value === 'no'; f.textContent = L(q.fix); draw(); });
    draw();
  },
  compare: (root, params) => comparePage(root, params),
  path(root) {
    root.innerHTML = wrap(H('path'), `<div class="paths">${db.content.paths.map((p) => `<section class="panel"><h2>${esc(L(p.title))}</h2><p>${esc(L(p.goal))}</p><ol class="steps">${p.steps.map((s) => `<li><a href="#/p/${s.prompt}"><b>${esc(L(s.text))}</b><span class="pid">${s.prompt}</span></a></li>`).join('')}</ol><p class="proof">${icon('flag')}<span><b>${t('Preuve de réussite', 'Proof of success')}</b> ${esc(L(p.proof))}</span></p></section>`).join('')}</div>`);
  },
  '30-days'(root) {
    const D = db.content.thirty;
    root.innerHTML = wrap(H('30-days'), `<div class="prog" id="prog"></div><ol class="days">${D.map((d) => `<li><label><input type="checkbox" data-d="${d.day}" ${state.days.includes(d.day) ? 'checked' : ''}><b>${d.day}</b><span>${esc(L(d.task))}</span></label><a class="pid" href="#/p/${d.prompt}">${d.prompt}</a></li>`).join('')}</ol>`);
    const draw = () => { const n = state.days.length; $('#prog').innerHTML = `<div role="progressbar" aria-valuemin="0" aria-valuemax="30" aria-valuenow="${n}" aria-label="${t('Progression', 'Progress')}"><i style="width:${n / 30 * 100}%"></i></div><p>${t(`${n} jour(s) sur 30`, `${n} of 30 days`)}</p>`; };
    $('.days').addEventListener('change', (e) => { const n = +e.target.dataset.d; state.days = e.target.checked ? [...state.days, n] : state.days.filter((x) => x !== n); save(); draw(); if (state.days.length === 30) toast(t('Trente jours terminés. Bravo.', 'Thirty days completed. Well done.')); });
    draw();
  },
  tools(root) {
    root.innerHTML = wrap(H('tools'), `<p class="hint">${t('Vérifié sur les pages officielles le', 'Checked on the official pages on')} ${new Date(db.config.toolsChecked).toLocaleDateString(state.lang, { dateStyle: 'long' })}. ${t('Ces limites changent souvent : ouvrez la source avant de décider.', 'These limits change often: open the source before deciding.')}</p><div class="chs">${db.config.tools.map((x) => `<section class="panel"><h2>${x.name}</h2><dl><dt>${t('Point fort', 'Strength')}</dt><dd>${esc(L(x.strength))}</dd><dt>${t('Données acceptées', 'Data accepted')}</dt><dd>${esc(L(x.data))}</dd><dt>${t('Limite à connaître', 'Limit to know')}</dt><dd>${esc(L(x.limit))}</dd></dl><div class="actions"><a class="btn sm" href="#/library?tool=${x.id}">${db.stats.byTool[x.id]} prompts</a><a class="btn sm ghost" href="${x.source}" target="_blank" rel="noopener">${t('Page officielle', 'Official page')}</a></div></section>`).join('')}</div>`);
  },
};
function doctor(root, id, list) {
  root.innerHTML = wrap(H(id), `<div class="doc"><div class="sym" role="tablist" aria-label="${t('Symptômes', 'Symptoms')}" aria-orientation="vertical">${list.map((x, i) => `<button role="tab" id="tab-${x.id}" aria-controls="diag" aria-selected="${!i}" tabindex="${i ? -1 : 0}" data-i="${i}">${esc(L(x.symptom))}</button>`).join('')}</div><section class="panel" id="diag" role="tabpanel" tabindex="0"></section></div>`);
  const tabs = $$('[data-i]', root);
  const show = (i, focus) => {
    const x = list[i]; tabs.forEach((b, j) => { b.setAttribute('aria-selected', String(i === j)); b.tabIndex = i === j ? 0 : -1; }); if (focus) tabs[i].focus();
    $('#diag').setAttribute('aria-labelledby', `tab-${x.id}`);
    $('#diag').innerHTML = `<h2>${esc(L(x.symptom))}</h2><div class="two"><div><h3>${t('Causes probables', 'Likely causes')}</h3><ul>${li(x.causes[state.lang])}</ul></div><div><h3>${t('Contrôles, dans cet ordre', 'Checks, in this order')}</h3><ol>${li(x.checks[state.lang])}</ol></div></div><h3>${t('Prompts à utiliser', 'Prompts to use')}</h3>${promptLinks(x.prompts)}`;
  };
  tabs.forEach((b, i) => { b.addEventListener('click', () => { show(i); if (innerWidth < 860) $('#diag').scrollIntoView({ block: 'start', behavior: 'smooth' }); }); b.addEventListener('keydown', (e) => { const d = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); show((i + d + list.length) % list.length, true); } }); });
  show(0);
}
function timeline(root, id, list) {
  root.innerHTML = wrap(H(id), `<ol class="tl">${list.map((x) => `<li><p class="when">${esc(L(x.when))}</p><div class="panel"><h2>${esc(L(x.title))}</h2><p>${esc(L(x.text))}</p>${promptLinks(x.prompts)}</div></li>`).join('')}</ol>`);
}
export function studio(root, id, params) { if (!id || !V[id]) return hub(root); return V[id](root, params); }
export const sectionName = (id) => SECTIONS.find((s) => s[0] === id)?.[2] ?? 'Studio';

export function favourites(root) {
  const draw = () => {
    const none = (a, b) => `<div class="empty"><p>${t(a, b)}</p><a class="btn" href="#/library">${t('Ouvrir la bibliothèque', 'Open the library')}</a></div>`;
    const hist = state.history.filter((x) => db.byId.has(x)), fav = state.fav.filter((x) => db.byId.has(x));
    root.innerHTML = wrap(head(t('Favoris et historique', 'Favourites and history'), t('Conservés dans ce navigateur seulement. Aucun compte.', 'Kept in this browser only. No account.')),
      `<section class="sec"><div class="sec-h"><h2>${t('Favoris', 'Favourites')} <span class="n">${fav.length}</span></h2>${fav.length ? `<div class="bar-r">${[['md', 'Markdown'], ['txt', 'TXT'], ['pdf', 'PDF']].map(([k, l]) => `<button class="btn sm" data-ex="${k}">${l}</button>`).join('')}</div>` : ''}</div>${fav.length ? cards(fav) : none('Touchez l\'étoile d\'un prompt pour le retrouver ici.', 'Press the star on a prompt to find it here.')}</section>
<section class="sec"><div class="sec-h"><h2>${t('Vus récemment', 'Recently viewed')} <span class="n">${hist.length}</span></h2>${hist.length ? `<button class="btn sm ghost" id="clr">${t("Effacer l'historique", 'Clear history')}</button>` : ''}</div>${hist.length ? promptLinks(hist) : none('Les prompts ouverts apparaîtront ici.', 'Prompts you open will appear here.')}</section>`);
    $('#clr')?.addEventListener('click', () => { state.history = []; save(); draw(); });
  };
  draw();
  document.addEventListener('fav', draw);
  return { off: () => document.removeEventListener('fav', draw), ids: () => state.fav };
}
