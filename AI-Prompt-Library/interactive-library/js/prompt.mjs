// Prompt page and Prompt Playground.
import { state, save, t, L, esc, db, $, $$, icon, getPrompt, promptText, ctxOf, paint, copy, download, share, remember, levelTag, promptLinks, cards, head, printDocs, printable, toast, norm } from './ui.mjs';
import { variablesOf, completeness, missingVariables, fill, toMarkdown, excelRows, compose } from './compose.mjs';

const li = (a) => `<ul>${a.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
const code = (s) => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>');
const other = () => (state.lang === 'fr' ? 'en' : 'fr');

export async function promptPage(root, id) {
  const p = await getPrompt(id);
  if (!p) { root.innerHTML = `<div class="wrap empty"><h1>${t('Prompt introuvable', 'Prompt not found')}</h1><p><a class="btn" href="#/library">${t('Ouvrir la bibliothèque', 'Open the library')}</a></p></div>`; return; }
  remember(id);
  const c = db.cat.get(p.category), fav = state.fav.includes(id);
  let lang = state.lang, tool = p.tools.includes(state.tool) ? state.tool : '';
  const saved = state.saved[id];
  const box = (title, body, ic) => `<section class="box"><h2>${ic ? icon(ic) : ''}${title}</h2>${body}</section>`;
  root.innerHTML = `<div class="wrap detail"><nav class="crumb" aria-label="${t("Fil d'Ariane", 'Breadcrumb')}"><a href="#/library">${t('Bibliothèque', 'Library')}</a><span>/</span><a href="#/library?cat=${c.id}">${esc(L(c.name))}</a><span>/</span><span>${esc(L(p.topic))}</span></nav>
<header class="d-head"><div><p class="pid">${p.id}</p><h1>${esc(L(p.title))}</h1><p class="lead">${esc(L(p.objective))}</p><div class="meta">${levelTag(p.level)}<span class="min">${icon('clock')}${p.minutes} min</span>${p.roles.map((r) => `<a class="tag" href="#/library?role=${r}">${esc(db.role.get(r)[state.lang])}</a>`).join('')}</div></div>
<div class="d-act"><button class="ib big fav" data-fav="${id}" aria-pressed="${fav}" aria-label="${t('Favori', 'Favourite')}">${icon('star')}</button><button class="ib big" id="share" aria-label="${t('Partager le lien', 'Share link')}">${icon('share')}</button></div></header>
<div class="d-grid"><div class="d-main"><section class="editor"><div class="ed-bar"><div class="seg" role="group" aria-label="${t('Langue du prompt', 'Prompt language')}"><button data-l="fr">Français</button><button data-l="en">English</button></div>
<label class="tool"><span>${t('Adapter à', 'Adapt to')}</span><select id="tool"><option value="">${t('Tout outil', 'Any tool')}</option>${p.tools.map((x) => `<option value="${x}">${db.tool.get(x).name}</option>`).join('')}</select></label></div>
<p class="note" id="tnote" hidden></p><pre id="ptext" tabindex="0" aria-label="${t('Texte du prompt', 'Prompt text')}"></pre>
<div class="ed-foot"><button class="btn gold" id="cp">${icon('copy')}<span></span></button><button class="btn" id="cp2"></button><a class="btn" href="#/playground/${id}">${icon('edit')}${t('Remplir et adapter', 'Fill in and adapt')}</a>
<details class="menu up"><summary class="btn ghost">${icon('download')}${t('Exporter', 'Export')}</summary><div><button data-x="md">Markdown</button><button data-x="txt">TXT</button><button data-x="pdf">${t('PDF imprimable', 'Printable PDF')}</button></div></details></div></section>
${saved ? `<p class="note on">${icon('check')}${t('Vous avez une version personnelle de ce prompt.', 'You have a personal version of this prompt.')} <a href="#/playground/${id}">${t("L'ouvrir", 'Open it')}</a></p>` : ''}
${p.agent ? box(t('Conversation type', 'Sample conversation'), `<div class="talk">${p.agent.dialogue[state.lang].map((x) => { const [who, ...r] = x.split(':'); return `<p class="${/^agent/i.test(who) ? 'a' : 'u'}"><b>${esc(who.trim())}</b>${esc(r.join(':').trim())}</p>`; }).join('')}</div>`, 'robot') + `<div class="two">${box(t('Scénarios de test', 'Test scenarios'), li(p.agent.tests[state.lang]), 'check')}${box(t("Critères d'évaluation", 'Evaluation criteria'), li(p.agent.criteria[state.lang]), 'gauge')}</div>` : ''}
${p.functions?.length ? box(t('Compatibilité Excel', 'Excel compatibility'), `<div class="scroll"><table><thead><tr><th>Français</th><th>English</th><th>${t('Depuis', 'Since')}</th><th>${t('Avec Excel 2016', 'With Excel 2016')}</th></tr></thead><tbody>${excelRows(p, db.functions, state.lang).map((f) => `<tr><td><code>${f.fr}</code></td><td><code>${f.en}</code></td><td>${f.since === '2016' ? t('2016 ou avant', '2016 or earlier') : `${f.since}, Microsoft 365`}</td><td>${f.alt ? code(f.alt) : t('Disponible', 'Available')}</td></tr>`).join('')}</tbody></table></div>`, 'grid') : ''}
</div><aside class="d-side">
${box(t('Résultat attendu', 'Expected output'), `<p>${code(L(p.output))}</p>`, 'target')}
${box(t('Exemple, données fictives', 'Example, fictitious data'), `<p>${code(L(p.example))}</p>`, 'eye')}
${box(t('Comment vérifier', 'How to verify'), `<p>${code(L(p.validation))}</p>`, 'shield')}
${box(t('Erreurs fréquentes', 'Common mistakes'), li(p.mistakes[state.lang]), 'close')}
<blockquote class="tip"><p>${code(L(p.tip))}</p><footer>${t('Conseil de Khaled Belhaj', "Khaled Belhaj's tip")}</footer></blockquote>
${p.datasets?.length ? box(t("Données d'exercice", 'Practice data'), `<ul>${p.datasets.map((d) => `<li><a href="datasets/${d}" download>${d}</a></li>`).join('')}</ul>`, 'database') : ''}
</aside></div>
<section class="sec"><h2>${t('Prompts liés', 'Related prompts')}</h2>${cards(p.rel)}</section></div>`;
  const text = (l = lang) => promptText(p, l, { tool });
  function paintAll() {
    $('#ptext').innerHTML = paint(text());
    $$('[data-l]', root).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.l === lang)));
    const l2 = lang === 'fr' ? 'en' : 'fr', lab = { fr: t('Copier le prompt', 'Copy in French'), en: t('Copier en anglais', 'Copy in English') };
    $('#cp span').textContent = lang === state.lang ? t('Copier le prompt', 'Copy prompt') : lab[lang]; $('#cp2').textContent = lab[l2] === lab.fr ? t('Copier en français', 'Copy in French') : lab.en; $('#cp2').dataset.to = l2;
    const x = db.tool.get(tool), n = $('#tnote'); n.hidden = !x;
    if (x) n.innerHTML = `<b>${x.name}.</b> ${esc(L(x.data))} ${esc(L(x.limit))} <a href="${x.source}" target="_blank" rel="noopener">${t('Page officielle', 'Official page')}</a>, ${t('vérifiée le', 'checked on')} ${new Date(db.config.toolsChecked).toLocaleDateString(state.lang)}.`;
  }
  $('#tool').value = tool;
  $$('[data-l]', root).forEach((b) => b.addEventListener('click', () => { lang = b.dataset.l; paintAll(); }));
  $('#tool').addEventListener('change', (e) => { tool = e.target.value; state.tool = tool; save(); paintAll(); });
  $('#cp').addEventListener('click', () => copy(text()));
  $('#cp2').addEventListener('click', (e) => copy(text(e.currentTarget.dataset.to)));
  $('#share').addEventListener('click', () => share(id));
  $$('[data-x]', root).forEach((b) => b.addEventListener('click', () => {
    b.closest('details').open = false; const k = b.dataset.x;
    if (k === 'pdf') return printDocs([{ ...printable(p), text: text() }]);
    if (k === 'md') return download(`${id}-${lang}.md`, toMarkdown(p, lang, ctxOf(p), { tool }), 'text/markdown');
    download(`${id}-${lang}.txt`, text());
  }));
  paintAll();
  return () => copy(text());
}

export async function playground(root, id, draft) {
  const custom = id === 'custom', p = !custom && id ? await getPrompt(id) : null;
  if (!custom && !p) return chooser(root);
  const names = p ? variablesOf(p, db.cat.get(p.category)) : [];
  const old = state.saved[id] ?? {};
  let lang = old.lang ?? state.lang, values = { ...old.values }, edited = { ...old.edited }, both = false, tool = p?.tools.includes(state.tool) ? state.tool : '';
  if (custom && draft) edited = { [state.lang]: draft }, lang = state.lang;
  const base = (l) => (p ? promptText(p, l, { tool }) : '');
  const raw = (l) => edited[l] ?? base(l);
  root.innerHTML = `<div class="wrap">${head('Prompt Playground', p ? `<a href="#/p/${id}">${p.id} · ${esc(L(p.title))}</a>` : t('Collez ou écrivez votre propre prompt.', 'Paste or write your own prompt.'), `<div class="head-act"><a class="btn sm ghost" href="#/playground">${t('Choisir un autre prompt', 'Choose another prompt')}</a></div>`)}
<div class="play"><section class="panel vars"><h2>${t('Variables', 'Variables')}</h2><p class="hint">${t('Tout reste dans votre navigateur. Évitez quand même les noms réels.', 'Everything stays in your browser. Still, avoid real names.')}</p><div id="vars"></div><div class="v-act"><button class="btn sm" id="demo">${t("Remplir avec l'exemple", 'Fill with the example')}</button><button class="btn sm ghost" id="clear">${t('Vider', 'Clear')}</button></div></section>
<section class="panel ed"><div class="ed-bar"><div class="seg" role="group" aria-label="${t('Langue du prompt', 'Prompt language')}"><button data-l="fr">Français</button><button data-l="en">English</button></div><div class="seg" role="group" aria-label="${t('Mode', 'Mode')}"><button data-m="view">${t('Aperçu', 'Preview')}</button><button data-m="edit">${t('Modifier', 'Edit')}</button><button data-m="both">${t('Comparer FR et EN', 'Compare FR and EN')}</button></div></div>
<div id="stage"></div><div class="ed-foot"><button class="btn gold" id="cp">${icon('copy')}${t('Copier le résultat', 'Copy the result')}</button><button class="btn" id="sv">${icon('check')}${t('Enregistrer ma version', 'Save my version')}</button><button class="btn ghost" id="dl">${icon('download')}TXT</button><button class="btn ghost" id="undo">${t("Revenir à l'original", 'Back to the original')}</button></div></section>
<section class="panel meter"><h2>${t('Structure du prompt', 'Prompt structure')}</h2><div class="ring" id="ring"></div><ul id="checks"></ul><p class="hint">${t("Cet indicateur vérifie la présence des rubriques. Il ne juge pas la qualité de la réponse de l'IA.", 'This indicator checks that sections are present. It does not judge the quality of the AI answer.')}</p><p id="miss" class="hint" role="status"></p></section></div></div>`;
  let mode = custom ? 'edit' : 'view';
  const final = (l) => fill(raw(l), values);
  function meter() {
    const f = final(lang), c = completeness(f), ok = c.filter((x) => x.ok).length, m = missingVariables(f);
    $('#ring').innerHTML = `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="42"/><circle cx="50" cy="50" r="42" pathLength="100" stroke-dasharray="${ok / c.length * 100} 100"/></svg><b>${ok}/${c.length}</b>`;
    $('#checks').innerHTML = c.map((x) => `<li class="${x.ok ? 'ok' : ''}">${icon(x.ok ? 'check' : 'close')}${x[state.lang]}<span class="sr">${x.ok ? t('présent', 'present') : t('absent', 'missing')}</span></li>`).join('');
    $('#miss').textContent = m.length ? t(`${m.length} variable(s) à remplir`, `${m.length} variable(s) to fill in`) : t('Toutes les variables sont remplies.', 'All variables are filled in.');
  }
  function stage() {
    $('#stage').innerHTML = mode === 'both' ? `<div class="cmp">${['fr', 'en'].map((l) => `<div><h3>${l === 'fr' ? 'Français' : 'English'}</h3><pre tabindex="0">${paint(final(l))}</pre></div>`).join('')}</div>`
      : mode === 'edit' ? `<textarea id="edit" spellcheck="false" aria-label="${t('Modifier les instructions', 'Edit the instructions')}">${esc(raw(lang))}</textarea>` : `<pre id="ptext" tabindex="0">${paint(final(lang))}</pre>`;
    $('#edit')?.addEventListener('input', (e) => { edited[lang] = e.target.value; meter(); if (custom) vars(); });
    $$('[data-l]', root).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.l === lang)));
    $$('[data-m]', root).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.m === mode)));
    meter();
  }
  function vars() {
    const list = [...new Set([...names, ...missingVariables(raw(lang))])];
    $('#vars').innerHTML = list.map((v) => { const d = db.variables[v]; return `<label class="field"><span>${esc(d ? L(d) : v)}</span><textarea rows="2" data-var="${v}" placeholder="${esc(d ? L(d.example) : '')}">${esc(values[v] ?? '')}</textarea></label>`; }).join('') || `<p class="hint">${t('Écrivez {{MA_VARIABLE}} dans le texte pour créer un champ.', 'Write {{MY_VARIABLE}} in the text to create a field.')}</p>`;
  }
  $('#vars').addEventListener('input', (e) => { values[e.target.dataset.var] = e.target.value; if (mode === 'edit') meter(); else stage(); });
  $$('[data-l]', root).forEach((b) => b.addEventListener('click', () => { lang = b.dataset.l; stage(); }));
  $$('[data-m]', root).forEach((b) => b.addEventListener('click', () => { mode = b.dataset.m; stage(); }));
  $('#demo').addEventListener('click', () => { $$('[data-var]').forEach((x) => { const d = db.variables[x.dataset.var]; if (d) values[x.dataset.var] = L(d.example); }); vars(); stage(); });
  $('#clear').addEventListener('click', () => { values = {}; vars(); stage(); });
  $('#undo').addEventListener('click', () => { edited = {}; delete state.saved[id]; save(); stage(); vars(); toast(t('Texte original rétabli', 'Original text restored')); });
  $('#sv').addEventListener('click', () => { state.saved[id] = { values, edited, lang, at: new Date().toISOString() }; toast(save() ? t('Version enregistrée dans ce navigateur', 'Version saved in this browser') : t('Stockage local bloqué : version non enregistrée', 'Local storage is blocked: version not saved')); });
  $('#cp').addEventListener('click', () => copy(final(lang)));
  $('#dl').addEventListener('click', () => download(`${p ? p.id : 'prompt'}-${lang}.txt`, final(lang)));
  vars(); stage();
  return () => copy(final(lang));
}
function chooser(root) {
  const mine = Object.entries(state.saved);
  root.innerHTML = `<div class="wrap">${head('Prompt Playground', t('Ouvrez un prompt, remplissez ses variables, comparez les deux langues et gardez votre version.', 'Open a prompt, fill in its variables, compare both languages and keep your version.'))}
<div class="actions"><a class="btn gold" href="#/library">${t('Choisir dans la bibliothèque', 'Choose from the library')}</a><a class="btn" href="#/playground/custom">${t('Partir de mon propre texte', 'Start from my own text')}</a></div>
${mine.length ? `<section class="sec"><h2>${t('Mes versions', 'My versions')}</h2><ul class="plinks">${mine.map(([k]) => `<li><a href="#/playground/${k}"><span class="pid">${k === 'custom' ? t('Libre', 'Free') : k}</span><span>${k === 'custom' ? t('Mon propre texte', 'My own text') : esc(L(db.byId.get(k)?.title))}</span>${icon('arrow')}</a></li>`).join('')}</ul></section>` : ''}
<section class="sec"><h2>${t('Pour commencer', 'To get started')}</h2><ul class="plinks">${db.content.featured.map((id) => `<li><a href="#/playground/${id}"><span class="pid">${id}</span><span>${esc(L(db.byId.get(id).title))}</span>${icon('arrow')}</a></li>`).join('')}</ul></section></div>`;
}

export async function comparePage(root, params) {
  let a = params.get('a') ?? 'GR-ENG-001', b = params.get('b') ?? 'GR-ENG-002';
  const opt = (v) => db.categories.map((c) => `<optgroup label="${esc(L(c.name))}">${db.index.filter((p) => p.cat === c.id).map((p) => `<option value="${p.id}" ${p.id === v ? 'selected' : ''}>${p.id} · ${esc(L(p.title))}</option>`).join('')}</optgroup>`).join('');
  async function draw() {
    const ps = await Promise.all([a, b].map(getPrompt));
    if (ps.some((x) => !x)) return;
    const words = (p) => new Set(norm(promptText(p)).match(/[a-z0-9]{4,}/g)); const w = ps.map(words);
    const shared = [...w[0]].filter((x) => w[1].has(x)).length, all = new Set([...w[0], ...w[1]]).size;
    const rows = [[t('Niveau', 'Level'), (p) => db.config.levels[p.level - 1][state.lang]], [t('Durée', 'Time'), (p) => `${p.minutes} min`], [t('Données demandées', 'Data requested'), (p) => p.variables.map((v) => esc(L(db.variables[v]))).join(', ')], [t('Étapes', 'Steps'), (p) => p.steps[state.lang].length], [t('Règles propres', 'Own rules'), (p) => p.rules?.[state.lang].length ?? 0], [t('Outils', 'Tools'), (p) => p.tools.map((x) => db.tool.get(x).name).join(', ')], [t('Résultat', 'Output'), (p) => esc(L(p.output))], [t('Contrôle', 'Check'), (p) => esc(L(p.validation))]];
    $('#cmp').innerHTML = `<p class="hint">${t(`${Math.round(shared / all * 100)} % des mots longs sont communs, rubriques standard comprises.`, `${Math.round(shared / all * 100)}% of long words are shared, standard sections included.`)}</p><div class="scroll"><table class="ct"><thead><tr><th></th>${ps.map((p) => `<th><a href="#/p/${p.id}">${p.id}</a><br>${esc(L(p.title))}</th>`).join('')}</tr></thead><tbody>${rows.map(([l, f]) => `<tr><th>${l}</th>${ps.map((p) => `<td>${f(p)}</td>`).join('')}</tr>`).join('')}</tbody></table></div><div class="cmp">${ps.map((p) => `<div><h3>${p.id}</h3><pre tabindex="0">${paint(promptText(p))}</pre><button class="btn sm" data-copy="${p.id}">${icon('copy')}${t('Copier', 'Copy')}</button></div>`).join('')}</div>`;
    history.replaceState(null, '', `#/studio/compare?a=${a}&b=${b}`);
  }
  root.innerHTML = `<div class="wrap">${head(t('Comparer deux prompts', 'Compare two prompts'), t('Côte à côte : ce qu\'ils demandent, ce qu\'ils rendent, comment on les vérifie.', 'Side by side: what they ask for, what they return, how to verify them.'))}<div class="pair"><label class="field"><span>Prompt A</span><select id="a">${opt(a)}</select></label><label class="field"><span>Prompt B</span><select id="b">${opt(b)}</select></label></div><div id="cmp"></div></div>`;
  $('#a').addEventListener('change', (e) => { a = e.target.value; draw(); });
  $('#b').addEventListener('change', (e) => { b = e.target.value; draw(); });
  await draw();
}
