// Generates everything that is derived from the JSON source: prompt cards, category pages, light index, statistics, illustrations.
// Usage: node scripts/build.mjs
import fs from 'node:fs';
import path from 'node:path';
import { load, related, write, ROOT } from './lib.mjs';
import { compose, variablesOf, excelRows, LABELS } from '../interactive-library/js/compose.mjs';
import { cover, thumb, banner } from './art.mjs';

const { categories, prompts, variables, functions, config } = load();
const byId = new Map(prompts.map((p) => [p.id, p]));
const cat = new Map(categories.map((c) => [c.id, c]));
const rel = related(prompts);
const toolName = Object.fromEntries(config.tools.map((t) => [t.id, t.name]));
const level = Object.fromEntries(config.levels.map((l) => [l.id, l]));
const role = Object.fromEntries(config.roles.map((r) => [r.id, r]));
const card = (p) => `${p.id}.md`;
const cardFrom = (from, p) => (from === p.category ? card(p) : `../../${p.category}/prompts/${card(p)}`);
const cell = (s) => s.replace(/\|/g, '\\|');
const list = (a) => a.map((x) => `- ${x}`).join('\n');
const both = (k, src = LABELS.card) => `## ${src[k][1]} · ${src[k][0]}`;
const pair = (v) => `**EN.** ${v.en}\n\n**FR.** ${v.fr}`;
const pairList = (v) => `**EN**\n\n${list(v.en)}\n\n**FR**\n\n${list(v.fr)}`;

function promptCard(p) {
  const c = cat.get(p.category), ctx = { category: c, variables, tools: config.tools };
  const site = `${config.site}#/p/${p.id}`;
  const out = [
    `# ${p.id} · ${p.title.en}`, `### ${p.title.fr}`,
    `[${c.name.en}](../README.md) · [${c.name.fr}](../README.fr.md) · [Open in AI Prompt Studio](${site})`,
    `| Field | Value |\n|---|---|\n| **ID** | ${p.id} |\n| **CATEGORY** | ${c.name.en} · ${p.topic.en} |\n| **LEVEL** | ${level[p.level].en} · ${level[p.level].fr} |\n| **TOOLS** | ${p.tools.map((t) => toolName[t]).join(', ')} |\n| **ESTIMATED TIME** | ${p.minutes} min |\n| **FOR** | ${p.roles.map((r) => role[r].en).join(', ')} |`,
    both('objective'), pair(p.objective),
    both('inputs'),
    `| Variable | English | Français | Example · Exemple |\n|---|---|---|---|\n${variablesOf(p, c).map((v) => `| \`{{${v}}}\` | ${variables[v].en} | ${variables[v].fr} | ${cell(variables[v].example.en)} · ${cell(variables[v].example.fr)} |`).join('\n')}`,
    `## PROMPT EN`, '```text\n' + compose(p, 'en', ctx) + '\n```',
    `## PROMPT FR`, '```text\n' + compose(p, 'fr', ctx) + '\n```',
    both('output'), pair(p.output), both('example'), pair(p.example), both('validation'), pair(p.validation),
    both('mistakes'), pairList(p.mistakes),
  ];
  if (p.agent) for (const k of ['dialogue', 'tests', 'criteria']) out.push(both(k, LABELS.agent), pairList(p.agent[k]));
  if (p.functions?.length) out.push(both('excel'), `| English | Français | Since · Depuis | Excel 2016 |\n|---|---|---|---|\n${p.functions.map((n) => { const f = functions[n]; return `| ${n} | ${f.fr} | ${f.since === '2016' ? 'Excel 2016 or earlier' : `Excel ${f.since}, Microsoft 365`} | ${f.alt ? `${cell(f.alt.en)} · ${cell(f.alt.fr)}` : 'Available · Disponible'} |`; }).join('\n')}`);
  if (p.datasets?.length) out.push(both('datasets'), list(p.datasets.map((d) => `[${d}](../../datasets/${d})`)));
  out.push(both('tip'), `> **EN.** ${p.tip.en}\n>\n> **FR.** ${p.tip.fr}`);
  out.push(both('related'), list(rel.get(p.id).map((id) => { const q = byId.get(id); return `[${id}](${cardFrom(p.category, q)}) · ${q.title.en} · ${q.title.fr}`; })));
  out.push('---', '<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>');
  return out.join('\n\n');
}

const T = {
  fr: { other: '[English](README.md) · **Français**', back: 'Bibliothèque', site: 'Ouvrir dans AI Prompt Studio', contents: 'Sommaire', prompts: 'Prompts', by: 'Prompts par niveau', head: '| ID | Prompt | Outils | Durée |', usage: "Exemple d'utilisation", result: 'Résultats attendus', errors: 'Erreurs fréquentes', advice: 'Conseil de Khaled Belhaj', related: 'Catégories complémentaires', sensitive: "**Domaine sensible.** Utilisez des données fictives ou anonymisées. La décision finale revient à une personne responsable.", how: (p) => `Ouvrez [${p.id}](prompts/${card(p)}), copiez le prompt français, puis remplacez les variables.`, obj: 'Objectif', ex: 'Résultat obtenu avec des données fictives', chk: 'Contrôle' },
  en: { other: '**English** · [Français](README.fr.md)', back: 'Library', site: 'Open in AI Prompt Studio', contents: 'Contents', prompts: 'Prompts', by: 'Prompts by level', head: '| ID | Prompt | Tools | Time |', usage: 'Usage example', result: 'Expected results', errors: 'Common mistakes', advice: "Khaled Belhaj's advice", related: 'Complementary categories', sensitive: '**Sensitive domain.** Use fictitious or anonymised data. The final decision belongs to a responsible person.', how: (p) => `Open [${p.id}](prompts/${card(p)}), copy the English prompt, then replace the variables.`, obj: 'Objective', ex: 'Result with fictitious data', chk: 'Check' },
};
const slug = (s) => s.trim().toLowerCase().replace(/[^\p{L}\p{N} _-]/gu, '').replace(/ /g, '-');

function categoryPage(c, lang) {
  const t = T[lang], ps = prompts.filter((p) => p.category === c.id), readme = lang === 'fr' ? 'README.fr.md' : 'README.md';
  const levels = config.levels.filter((l) => ps.some((p) => p.level === l.id));
  const demo = ps.find((p) => p.datasets?.length && p.level < 3) ?? ps[0];
  const heads = [...levels.map((l) => [l[lang], ps.filter((p) => p.level === l.id).length]), [t.usage], [t.result], [t.errors], [t.advice], [t.related]];
  const out = [
    `![${c.name[lang]}](../images/covers/${c.id}.svg)`, `${t.other} · [${t.back}](../${readme}) · [${t.site}](${config.site}#/library?cat=${c.id})`,
    `# ${c.name[lang]}`, c.intro[lang],
  ];
  if (c.sensitive) out.push(`> ${t.sensitive}`);
  out.push(`**${t.contents}** · ${heads.map(([h, n]) => `[${h}${n ? ` (${n})` : ''}](#${slug(h)})`).join(' · ')}`);
  for (const l of levels) out.push(`## ${l[lang]}`, `${t.head}\n|---|---|---|---|\n${ps.filter((p) => p.level === l.id).map((p) => `| [${p.id}](prompts/${card(p)}) | **${cell(p.title[lang])}**<br>${cell(p.objective[lang])} | ${p.tools.map((x) => toolName[x]).join(', ')} | ${p.minutes} min |`).join('\n')}`);
  const colon = lang === 'fr' ? ' :' : ':';
  out.push(`## ${t.usage}`, t.how(demo), `**${demo.title[lang]}**\n\n- ${t.obj}${colon} ${demo.objective[lang]}\n- ${t.ex}${colon} ${demo.example[lang]}\n- ${t.chk}${colon} ${demo.validation[lang]}`,
    `## ${t.result}`, c.result[lang], `## ${t.errors}`, list(c.errors[lang]), `## ${t.advice}`, `> ${c.advice[lang]}`,
    `## ${t.related}`, list(c.related.map((r) => `[${cat.get(r).name[lang]}](../${r}/${readme}) · ${cat.get(r).intro[lang]}`)));
  return out.join('\n\n');
}

// Remove cards of deleted prompts, then write.
for (const c of categories) {
  const dir = path.join(ROOT, c.id, 'prompts');
  if (fs.existsSync(dir)) for (const x of fs.readdirSync(dir)) if (!byId.has(x.replace(/\.md$/, ''))) fs.rmSync(path.join(dir, x));
}
for (const p of prompts) write(`${p.category}/prompts/${card(p)}`, promptCard(p));
for (const c of categories) { write(`${c.id}/README.md`, categoryPage(c, 'en')); write(`${c.id}/README.fr.md`, categoryPage(c, 'fr')); }

const count = (fn) => { const o = {}; for (const p of prompts) for (const k of [fn(p)].flat()) o[k] = (o[k] ?? 0) + 1; return o; };
const stats = { prompts: prompts.length, categories: categories.length, agents: prompts.filter((p) => p.agent).length, variables: Object.keys(variables).length, datasets: fs.readdirSync(path.join(ROOT, 'datasets')).filter((x) => x.endsWith('.xlsx')).length, byCategory: count((p) => p.category), byCollection: count((p) => p.collection), byLevel: count((p) => p.level), byTool: count((p) => p.tools), byRole: count((p) => p.roles) };
write('interactive-library/data/stats.json', JSON.stringify(stats, null, 1));
write('interactive-library/data/index.json', '[\n' + prompts.map((p) => JSON.stringify({ id: p.id, cat: p.category, col: p.collection, topic: p.topic, title: p.title, objective: p.objective, level: p.level, min: p.minutes, tools: p.tools, roles: p.roles, rel: rel.get(p.id), fx: p.functions, agent: p.agent ? 1 : undefined })).join(',\n') + '\n]');

for (const c of categories) write(`images/covers/${c.id}.svg`, cover(c, stats.byCategory[c.id]));
for (const k of config.collections) write(`images/collections/${k.id}.svg`, thumb(k, stats.byCollection[k.id]));
write('assets/banner.svg', banner(stats, 'en'));
write('assets/banner.fr.svg', banner(stats, 'fr'));

// Numbers and tables inside the hand-written pages, between <!-- auto:NAME --> and <!-- /auto -->.
const li = config.levels;
const auto = {
  categories: (lang) => `| | ${lang === 'fr' ? 'Catégorie' : 'Category'} | Prompts | ${lang === 'fr' ? 'Contenu' : 'Content'} |\n|---|---|---:|---|\n` + categories.map((c) => { const r = lang === 'fr' ? 'README.fr.md' : 'README.md'; return `| [<img src="images/covers/${c.id}.svg" width="150" alt="${c.name[lang]}">](${c.id}/${r}) | **[${c.name[lang]}](${c.id}/${r})** | ${stats.byCategory[c.id]} | ${c.intro[lang]} |`; }).join('\n'),
  counters: (lang) => (lang === 'fr' ? `**${stats.prompts} prompts** bilingues · **${stats.categories} catégories** · **${stats.agents} agents** entièrement spécifiés · **${stats.datasets} jeux de données** fictifs avec corrigé` : `**${stats.prompts} bilingual prompts** · **${stats.categories} categories** · **${stats.agents} fully specified agents** · **${stats.datasets} fictitious datasets** with an answer key`),
  levels: (lang) => li.map((l) => `${l[lang]} ${stats.byLevel[l.id]}`).join(' · '),
  collections: (lang) => { const cells = config.collections.map((k) => `[<img src="images/collections/${k.id}.svg" width="250" alt="${k[lang]}">](${config.site}#/library?col=${k.id})<br>**${k[lang]}**<br>${k.text[lang]}`); const rows = []; for (let i = 0; i < cells.length; i += 3) rows.push(`| ${[0, 1, 2].map((j) => cells[i + j] ?? '').join(' | ')} |`); return `${rows[0]}\n|---|---|---|\n${rows.slice(1).join('\n')}`; },
  tools: (lang) => `| ${lang === 'fr' ? 'Outil | Point fort | Données acceptées | Limite à connaître | Source' : 'Tool | Strength | Data accepted | Limit to know | Source'} |\n|---|---|---|---|---|\n` + config.tools.map((t) => `| **${t.name}** | ${t.strength[lang]} | ${t.data[lang]} | ${t.limit[lang]} | [${lang === 'fr' ? 'Page officielle' : 'Official page'}](${t.source}) |`).join('\n'),
};
const pages = ['README.md', 'README.fr.md', 'documentation/tools.md', 'documentation/tools.fr.md'];
for (const f of pages) {
  const file = path.join(ROOT, f);
  if (!fs.existsSync(file)) continue;
  const lang = f.endsWith('.fr.md') ? 'fr' : 'en';
  const s = fs.readFileSync(file, 'utf8');
  const r = s.replace(/<!-- auto:(\w+) -->[\s\S]*?<!-- \/auto -->/g, (_, k) => `<!-- auto:${k} -->\n${auto[k](lang)}\n<!-- /auto -->`)
    .replace(/(badge\/prompts-)\d+/g, `$1${stats.prompts}`).replace(/(badge\/(?:categories|catégories|cat%C3%A9gories)-)\d+/g, `$1${stats.categories}`);
  if (r !== s) fs.writeFileSync(file, r);
}
console.log(`${prompts.length} cards, ${categories.length * 2} category pages, ${categories.length + config.collections.length + 2} illustrations`);
