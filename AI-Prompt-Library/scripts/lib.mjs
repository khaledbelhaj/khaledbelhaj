// Shared helpers for the Node scripts (no dependency).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const DATA = path.join(ROOT, 'interactive-library', 'data');
export const readJSON = (f) => JSON.parse(fs.readFileSync(path.join(DATA, f), 'utf8'));
export const load = () => {
  const categories = readJSON('categories.json');
  const prompts = categories.flatMap((c) => readJSON(`prompts/${c.id}.json`));
  return { categories, prompts, variables: readJSON('variables.json'), functions: readJSON('excel-functions.json'), config: readJSON('config.json'), content: readJSON('content.json') };
};
export function write(rel, text) {
  const f = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, text.endsWith('\n') ? text : text + '\n');
}

const STOP = new Set('a an the and or of to in on for with from by is are be it its this that each your you my i un une le la les des du de d l et ou en au aux dans sur pour par avec est sont ce cette ces que qui ne pas se sa son ses votre vos'.split(' '));
const tokens = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').match(/[a-z0-9#]{2,}/g)?.filter((w) => !STOP.has(w)) ?? [];

/** TF-IDF vectors on the wording that makes a prompt specific (title, objective, steps). */
export function vectors(prompts, lang = 'en') {
  const docs = prompts.map((p) => tokens([p.title[lang], p.title[lang], p.objective[lang], ...p.steps[lang], p.output[lang]].join(' ')));
  const df = new Map();
  for (const d of docs) for (const w of new Set(d)) df.set(w, (df.get(w) ?? 0) + 1);
  return docs.map((d) => {
    const v = new Map();
    for (const w of d) v.set(w, (v.get(w) ?? 0) + 1);
    let n = 0;
    for (const [w, c] of v) { const x = (1 + Math.log(c)) * Math.log(1 + docs.length / df.get(w)); v.set(w, x); n += x * x; }
    n = Math.sqrt(n);
    for (const [w, x] of v) v.set(w, x / n);
    return v;
  });
}
export const cosine = (a, b) => { let s = 0; const [x, y] = a.size < b.size ? [a, b] : [b, a]; for (const [w, v] of x) s += v * (y.get(w) ?? 0); return s; };

/** Three related prompts: the two closest, and the closest one from another category. */
export function related(prompts) {
  const v = vectors(prompts);
  return new Map(prompts.map((p, i) => {
    const s = prompts.map((q, j) => [j, i === j ? -1 : cosine(v[i], v[j])]).sort((a, b) => b[1] - a[1]);
    const pick = s.slice(0, 2).map((x) => x[0]);
    const other = s.find((x) => !pick.includes(x[0]) && prompts[x[0]].category !== p.category);
    pick.push(other[0]);
    return [p.id, pick.map((j) => prompts[j].id)];
  }));
}
