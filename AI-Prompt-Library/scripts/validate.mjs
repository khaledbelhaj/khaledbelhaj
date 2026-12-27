// Quality checks on the JSON source. Usage: node scripts/validate.mjs   (exit code 1 on error)
import fs from 'node:fs';
import path from 'node:path';
import { load, vectors, cosine, ROOT } from './lib.mjs';
import { compose, completeness, variablesOf, missingVariables } from '../interactive-library/js/compose.mjs';

const { categories, prompts, variables, functions, config, content } = load();
const errors = [], warnings = [];
const err = (id, m) => errors.push(`${id}: ${m}`);
const cat = new Map(categories.map((c) => [c.id, c]));
const known = { tools: new Set(config.tools.map((t) => t.id)), roles: new Set(config.roles.map((r) => r.id)), collections: new Set(config.collections.map((c) => c.id)) };
const TEXT = ['topic', 'title', 'objective', 'output', 'example', 'validation', 'tip'];
const LISTS = ['steps', 'mistakes'];
const AGENT = ['scope', 'sources', 'tools', 'privacy', 'limits', 'human', 'dialogue', 'tests', 'criteria'];

const ids = new Set(), used = new Set(['BUSINESS_CONTEXT', 'CONSTRAINTS']);
const seen = { fr: new Map(), en: new Map() };
for (const p of prompts) {
  const c = cat.get(p.category);
  if (ids.has(p.id)) err(p.id, 'duplicate ID');
  ids.add(p.id);
  if (!c || !new RegExp(`^GR-${c.prefix}-\\d{3}$`).test(p.id)) err(p.id, 'ID does not match its category');
  if (!known.collections.has(p.collection)) err(p.id, `unknown collection ${p.collection}`);
  if (![1, 2, 3].includes(p.level)) err(p.id, 'level must be 1, 2 or 3');
  if (!(p.minutes > 0)) err(p.id, 'missing duration');
  for (const k of ['tools', 'roles']) { if (!p[k]?.length) err(p.id, `no ${k}`); for (const x of p[k]) if (!known[k].has(x)) err(p.id, `unknown ${k}: ${x}`); }
  for (const k of TEXT) for (const l of ['fr', 'en']) if (!p[k]?.[l]?.trim()) err(p.id, `missing ${k}.${l}`);
  const pairs = [...LISTS.map((k) => [k, p[k]]), ['rules', p.rules], ...(p.agent ? AGENT.map((k) => [`agent.${k}`, p.agent[k]]) : [])];
  for (const [k, v] of pairs) {
    if (!v) { if (k !== 'rules') err(p.id, `missing ${k}`); continue; }
    if (!v.fr?.length || v.fr.length !== v.en?.length) err(p.id, `${k}: French and English lists differ`);
  }
  // Translations: identical long texts mean that one language was forgotten.
  for (const k of ['objective', 'output', 'validation', 'tip']) if (p[k].fr === p[k].en) err(p.id, `${k} is not translated`);
  for (const l of ['fr', 'en']) {
    const t = p.title[l].toLowerCase();
    if (seen[l].has(t)) err(p.id, `same ${l} title as ${seen[l].get(t)}`);
    seen[l].set(t, p.id);
  }
  // Variables: declared, defined in both languages, and used in the same way in both languages.
  const text = (l) => JSON.stringify([p.steps[l], p.objective[l], p.output[l], p.rules?.[l]]);
  for (const v of variablesOf(p, c)) { used.add(v); if (!variables[v]?.fr || !variables[v]?.en || !variables[v].example?.fr) err(p.id, `variable ${v} not defined`); }
  const inFr = missingVariables(text('fr')).sort().join(), inEn = missingVariables(text('en')).sort().join();
  if (inFr !== inEn) err(p.id, `variables differ between languages: ${inFr} / ${inEn}`);
  for (const v of missingVariables(text('fr'))) if (!variablesOf(p, c).includes(v)) err(p.id, `variable ${v} used but not declared`);
  for (const f of p.functions ?? []) {
    if (!functions[f]) err(p.id, `unknown Excel function ${f}`);
    else if (functions[f].since !== '2016' && !functions[f].alt?.fr) err(p.id, `${f} has no Excel 2016 alternative`);
  }
  for (const d of p.datasets ?? []) if (!fs.existsSync(path.join(ROOT, 'datasets', d))) err(p.id, `dataset ${d} not found`);
  for (const l of ['fr', 'en']) {
    const t = compose(p, l, { category: c, variables, tools: config.tools });
    const miss = completeness(t).filter((x) => !x.ok).map((x) => x.id);
    if (miss.length) err(p.id, `composed ${l} prompt lacks ${miss}`);
    if (/undefined|\[object/.test(t)) err(p.id, 'composition error');
  }
}
for (const v of Object.keys(variables)) if (!used.has(v)) errors.push(`variable ${v} is never used`);
for (const c of categories) {
  for (const r of c.related) if (!cat.has(r)) err(c.id, `unknown related category ${r}`);
  if (!prompts.some((p) => p.category === c.id)) err(c.id, 'empty category');
}
for (const m of JSON.stringify(content).matchAll(/GR-[A-Z]+-\d{3}/g)) if (!ids.has(m[0])) errors.push(`content.json: unknown prompt ${m[0]}`);

// Near duplicates, in each language.
let top = [];
for (const l of ['en', 'fr']) {
  const v = vectors(prompts, l);
  for (let i = 0; i < v.length; i++) for (let j = i + 1; j < v.length; j++) {
    const s = cosine(v[i], v[j]);
    if (s >= 0.72) errors.push(`near duplicate (${l}, ${s.toFixed(2)}): ${prompts[i].id} / ${prompts[j].id}`);
    if (s >= 0.42) top.push([s, l, prompts[i], prompts[j]]);
  }
}
top = top.filter((x) => x[1] === 'en').sort((a, b) => b[0] - a[0]);
if (process.argv.includes('--similar')) for (const [s, , a, b] of top) console.log(s.toFixed(2), a.id, a.title.en, '|', b.id, b.title.en);

// Secrets and personal data in the source.
const all = JSON.stringify([prompts, content]);
for (const [n, re] of [['e-mail address', /[\w.+-]+@(?!example\.|contoso\.|fabrikam\.)[\w-]+\.[a-z]{2,}/gi], ['secret', /(sk-[A-Za-z0-9]{16,}|AKIA[A-Z0-9]{12,}|ghp_[A-Za-z0-9]{20,})/g]])
  for (const m of all.matchAll(re)) errors.push(`${n} in the source: ${m[0]}`);

console.log(`${prompts.length} prompts, ${categories.length} categories, ${Object.keys(variables).length} variables, ${Object.keys(functions).length} Excel functions`);
console.log(`Closest pair: ${top[0] ? `${top[0][0].toFixed(2)} ${top[0][2].id} / ${top[0][3].id}` : 'below 0.42'} (limit 0.72)`);
warnings.forEach((w) => console.log('warning', w));
errors.forEach((e) => console.log('ERROR', e));
console.log(errors.length ? `${errors.length} error(s)` : 'No error');
process.exit(errors.length ? 1 : 0);
