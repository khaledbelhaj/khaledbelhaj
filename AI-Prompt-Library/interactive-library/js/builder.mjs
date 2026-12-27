// Prompt Builder: visible rules turn ten choices into a structured prompt. No AI, no request.
import { state, t, L, esc, db, $, $$, icon, paint, copy, download, head, toast } from './ui.mjs';
import { completeness } from './compose.mjs';

const O = (fr, en, x = {}) => ({ fr, en, ...x });
const SECTORS = [O('Services', 'Services'), O('Distribution', 'Distribution'), O('Industrie', 'Manufacturing'), O('Banque et assurance', 'Banking and insurance', { sens: 1 }), O('Santé', 'Healthcare', { sens: 1 }), O('Hôtellerie et tourisme', 'Hotels and tourism'), O('Secteur public', 'Public sector', { sens: 1 }), O('Éducation', 'Education')];
const DATA = [
  O('Texte collé', 'Pasted text', { r: O('Signale les passages ambigus du texte avant de répondre.', 'Flag ambiguous passages in the text before answering.') }),
  O('Tableau Excel ou CSV', 'Excel or CSV table', { r: O("Dis ce qu'une ligne représente et cherche les doublons avant tout calcul.", 'State what one row represents and look for duplicates before any calculation.') }),
  O('Modèle Power BI', 'Power BI model', { r: O('Utilise les noms exacts des tables, colonnes et mesures.', 'Use the exact names of tables, columns and measures.') }),
  O('Base SQL', 'SQL database', { r: O('Donne le nombre de lignes attendu avant et après chaque jointure.', 'State the expected row count before and after each join.') }),
  O('Document PDF ou Word', 'PDF or Word document', { r: O('Cite la page ou la section de chaque information.', 'Quote the page or section of each piece of information.') }),
  O("Capture d'écran", 'Screenshot', { r: O("Dis ce que l'image ne permet pas de lire.", 'State what cannot be read in the image.') }),
  O('Aucune donnée', 'No data', { r: O('Appuie-toi sur mes réponses à tes questions, pas sur des suppositions.', 'Rely on my answers to your questions, not on assumptions.') }),
];
const OUT = [
  O('Tableau', 'Table', { d: O('Un tableau avec des colonnes nommées et une ligne de contrôle.', 'A table with named columns and a check row.') }),
  O("Synthèse d'une page", 'One-page summary', { d: O('Une page : conclusion, trois preuves, limite, action.', 'One page: conclusion, three pieces of evidence, limit, action.') }),
  O('Procédure étape par étape', 'Step-by-step procedure', { d: O('Des étapes numérotées, chacune avec son contrôle.', 'Numbered steps, each with its check.') }),
  O('Code commenté', 'Commented code', { d: O('Le code, son explication, ses limites et un test.', 'The code, its explanation, its limits and a test.') }),
  O('E-mail', 'E-mail', { d: O("Un objet et un message court avec une seule demande.", 'A subject line and a short message with a single request.') }),
  O('Plan de présentation', 'Presentation outline', { d: O('Une diapositive par idée : titre en conclusion, preuve, visuel.', 'One slide per idea: conclusion as title, evidence, visual.') }),
  O('JSON', 'JSON', { d: O('Un objet JSON valide, sans texte autour, avec null pour les valeurs absentes.', 'One valid JSON object, no text around it, with null for missing values.') }),
];
const DETAIL = [O('Essentiel', 'Essential', { d: O('150 mots au plus.', '150 words at most.') }), O('Standard', 'Standard', { d: O('Une page au plus.', 'One page at most.') }), O('Approfondi', 'In depth', { d: O('Détaille le raisonnement et les cas limites.', 'Detail the reasoning and edge cases.') })];
const STEPS = O(['Reformule la demande en une phrase.', 'Vérifie que les données suffisent.', "Réalise l'analyse et montre les étapes utiles.", 'Contrôle le résultat par un second chemin.', 'Rédige la réponse au format demandé.'], ['Restate the request in one sentence.', 'Check that the data is sufficient.', 'Carry out the analysis and show the useful steps.', 'Check the result by a second route.', 'Write the answer in the requested format.']);
const TECH = O(['Précise les versions, noms d\'objets et paramètres utilisés.', 'Compare deux méthodes et justifie ton choix.', 'Traite les cas limites : valeurs vides, doublons, période incomplète.', 'Fournis un test reproductible avec son résultat attendu.'], ['State the versions, object names and settings used.', 'Compare two methods and justify your choice.', 'Handle edge cases: blanks, duplicates, incomplete period.', 'Supply a reproducible test with its expected result.']);
const QUALITY = O(['Rapproche au moins un total avec une référence.', "Donne le meilleur argument contre ta conclusion.", 'Classe chaque affirmation : constatée, calculée ou supposée.', 'Termine par trois points que je dois vérifier moi-même.'], ['Reconcile at least one total with a reference.', 'Give the best argument against your conclusion.', 'Label each statement: observed, calculated or assumed.', 'End with three points I must verify myself.']);
const PRIVACY = O(['Ne recopie aucun nom, compte, adresse ou identifiant.', 'Signale toute donnée personnelle ou confidentielle avant de continuer.', 'Présente les résultats par groupe, jamais par personne.', 'Laisse toute décision concernant une personne à un responsable humain.'], ['Do not repeat any name, account, address or identifier.', 'Flag any personal or confidential data before going on.', 'Present results by group, never by person.', 'Leave any decision about a person to a responsible human.']);

const FLAGS = [
  ['structure', 'layers', () => t('Améliorer la structure', 'Improve structure'), () => t('Ajoute une méthode numérotée en cinq étapes.', 'Adds a numbered five-step method.')],
  ['simple', 'close', () => t('Simplifier', 'Simplify'), () => t('Garde le rôle, l\'objectif, les données, les règles essentielles et le format.', 'Keeps role, objective, data, essential rules and format.')],
  ['tech', 'atom', () => t('Rendre plus technique', 'Make more technical'), () => t('Demande versions, comparaison de méthodes, cas limites et test.', 'Asks for versions, method comparison, edge cases and a test.')],
  ['quality', 'check', () => t('Ajouter des contrôles qualité', 'Add quality checks'), () => t('Ajoute un rapprochement, un contre-argument et une liste à vérifier.', 'Adds a reconciliation, a counter-argument and a list to verify.')],
  ['privacy', 'shield', () => t('Ajouter des règles de confidentialité', 'Add confidentiality rules'), () => t('Ajoute quatre règles sur les données personnelles.', 'Adds four rules about personal data.')],
];

export function buildText(s) {
  const l = s.out_lang, fr = l === 'fr', T = (a, b) => (fr ? a : b), c = fr ? ' :' : ':', bul = (a) => a.map((x) => `- ${x}`).join('\n');
  const role = db.role.get(s.role), tool = db.tool.get(s.tool), lvl = db.config.levels[s.level - 1][l], sec = SECTORS[s.sector], dat = DATA[s.data], out = OUT[s.output], det = DETAIL[s.detail];
  const goal = s.goal.trim() || T('{{OBJECTIF}}', '{{OBJECTIVE}}'), p = [];
  p.push(`# ${T('Rôle', 'Role')}\n${T(`Tu assistes un professionnel du domaine « ${role.fr} ».`, `You assist a professional in this field: ${role.en}.`)}`);
  if (!s.simple) p.push(`# ${T('Contexte', 'Context')}\n${T('Secteur', 'Sector')}${c} ${sec[l]}\n${T('Niveau du lecteur', "Reader's level")}${c} ${lvl}`);
  p.push(`# ${T('Objectif', 'Objective')}\n${goal}`);
  p.push(`# ${T('Données fournies', 'Data supplied')}\n${T('Format', 'Format')}${c} ${dat[l]}${s.data === 6 ? '' : `\n{{${T('DONNEES', 'DATA')}}}`}`);
  if (s.structure && !s.simple) p.push(`# ${T('Méthode', 'Method')}\n${STEPS[l].map((x, i) => `${i + 1}. ${x}`).join('\n')}`);
  const rules = [dat.r[l], T("Si une information manque, pose tes questions avant de répondre.", 'If information is missing, ask your questions before answering.'), T("N'invente aucun chiffre ni aucune source. Écris « non trouvé » si besoin.", 'Do not make up any figure or source. Write "not found" when needed.')];
  if (s.cons.trim()) rules.push(`${T('Contraintes', 'Constraints')}${c} ${s.cons.trim()}`);
  if (s.tech && !s.simple) rules.push(...TECH[l]);
  if (tool && !s.simple) rules.push(`${tool.name}${c} ${tool.instruction[l]}`);
  p.push(`# ${T('Règles', 'Rules')}\n${bul(rules)}`);
  p.push(`# ${T('Format de sortie', 'Output format')}\n${out.d[l]} ${det.d[l]}`);
  if (s.quality) p.push(`# ${T('Vérification finale', 'Final check')}\n${bul(s.simple ? QUALITY[l].slice(0, 2) : QUALITY[l])}`);
  if (s.privacy) p.push(`# ${T('Confidentialité', 'Confidentiality')}\n${bul(s.simple ? PRIVACY[l].slice(0, 2) : PRIVACY[l])}`);
  return p.join('\n\n');
}

export function builder(root) {
  const s = { role: 'controller', goal: '', tool: 'chatgpt', level: 2, sector: 1, data: 1, output: 0, cons: '', out_lang: state.lang, detail: 1, structure: true, simple: false, tech: false, quality: false, privacy: false };
  const sel = (k, label, opts) => `<label class="field"><span>${label}</span><select data-k="${k}">${opts.map(([v, x]) => `<option value="${v}" ${String(s[k]) === String(v) ? 'selected' : ''}>${esc(x)}</option>`).join('')}</select></label>`;
  const idx = (a) => a.map((x, i) => [i, x[state.lang]]);
  root.innerHTML = `<div class="wrap">${head('Prompt Builder', t('Dix choix, un prompt structuré. Des règles fixes et visibles font le travail : aucune IA n\'est appelée.', 'Ten choices, one structured prompt. Fixed, visible rules do the work: no AI is called.'))}
<div class="build"><form class="panel" id="bf"><label class="field wide"><span>${t('Objectif', 'Objective')}</span><textarea data-k="goal" rows="3" placeholder="${t('Exemple : expliquer pourquoi la marge baisse alors que les ventes montent', 'Example: explain why margin falls while sales rise')}"></textarea></label>
${sel('role', t('Métier', 'Job'), db.config.roles.map((r) => [r.id, r[state.lang]]))}${sel('tool', t('Outil IA', 'AI tool'), db.config.tools.map((x) => [x.id, x.name]))}${sel('level', t('Niveau technique', 'Technical level'), db.config.levels.map((x) => [x.id, x[state.lang]]))}${sel('sector', t('Secteur', 'Sector'), idx(SECTORS))}${sel('data', t('Format des données', 'Data format'), idx(DATA))}${sel('output', t('Format de sortie', 'Output format'), idx(OUT))}${sel('out_lang', t('Langue du prompt', 'Prompt language'), [['fr', 'Français'], ['en', 'English']])}${sel('detail', t('Niveau de détail', 'Level of detail'), idx(DETAIL))}
<label class="field wide"><span>${t('Contraintes', 'Constraints')}</span><input data-k="cons" placeholder="${t('Exemple : Excel 2016, réponse avant vendredi', 'Example: Excel 2016, answer before Friday')}"></label>
<button class="btn gold wide" type="submit">${icon('spark')}${t('Générer', 'Generate')}</button></form>
<section class="panel ed"><div class="flags" role="group" aria-label="${t('Transformations', 'Transformations')}">${FLAGS.map(([k, ic, l]) => `<button class="btn sm" data-f="${k}">${icon(ic)}${l()}</button>`).join('')}</div><pre id="bout" tabindex="0" aria-live="off"></pre>
<div class="ed-foot"><button class="btn gold" id="cp">${icon('copy')}${t('Copier', 'Copy')}</button><button class="btn" id="dl">${icon('download')}${t('Télécharger', 'Download')}</button><button class="btn ghost" id="pg">${icon('edit')}${t('Ouvrir dans le Playground', 'Open in Playground')}</button></div></section>
<section class="panel why"><h2>${t('Ce que les règles ont fait', 'What the rules did')}</h2><ul id="why"></ul><p class="hint" id="comp"></p></section></div></div>`;
  const upd = () => {
    const text = buildText(s); $('#bout').innerHTML = paint(text);
    $$('[data-f]').forEach((b) => b.setAttribute('aria-pressed', String(s[b.dataset.f])));
    const why = [t(`Format des données : « ${DATA[s.data].r.fr} »`, `Data format: "${DATA[s.data].r.en}"`), t(`Outil : consigne propre à ${db.tool.get(s.tool).name}${s.simple ? ', retirée par « Simplifier »' : ''}.`, `Tool: instruction specific to ${db.tool.get(s.tool).name}${s.simple ? ', removed by "Simplify"' : ''}.`), ...FLAGS.filter(([k]) => s[k]).map((f) => f[3]())];
    if (SECTORS[s.sector].sens && !s.privacy) why.push(t('Secteur sensible : ajoutez les règles de confidentialité.', 'Sensitive sector: add the confidentiality rules.'));
    if (!s.goal.trim()) why.push(t("L'objectif est vide : une variable le remplace.", 'The objective is empty: a variable stands in for it.'));
    $('#why').innerHTML = why.map((x) => `<li>${esc(x)}</li>`).join('');
    const c = completeness(text), n = c.filter((x) => x.ok).length;
    $('#comp').textContent = `${t('Rubriques présentes', 'Sections present')} ${n}/${c.length}. ${n < c.length ? t('Manque', 'Missing') + (state.lang === 'fr' ? ' : ' : ': ') + c.filter((x) => !x.ok).map((x) => x[state.lang].toLowerCase()).join(', ') + '.' : ''}`;
    return text;
  };
  $('#bf').addEventListener('input', (e) => { const k = e.target.dataset.k; if (k) { s[k] = ['level', 'sector', 'data', 'output', 'detail'].includes(k) ? +e.target.value : e.target.value; upd(); } });
  $('#bf').addEventListener('submit', (e) => { e.preventDefault(); upd(); $('#bout').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); toast(t('Prompt généré par des règles locales', 'Prompt generated by local rules')); });
  $$('[data-f]').forEach((b) => b.addEventListener('click', () => { const k = b.dataset.f; s[k] = !s[k]; if (k === 'simple' && s.simple) { s.structure = false; s.tech = false; } if ((k === 'structure' || k === 'tech') && s[k]) s.simple = false; upd(); }));
  $('#cp').addEventListener('click', () => copy(buildText(s)));
  $('#dl').addEventListener('click', () => download('prompt-builder.md', buildText(s), 'text/markdown'));
  $('#pg').addEventListener('click', () => { root.dispatchEvent(new CustomEvent('draft', { bubbles: true, detail: buildText(s) })); });
  upd();
  return () => copy(buildText(s));
}
