// Adds an empty, correctly numbered prompt to a category. Usage: node scripts/new-prompt.mjs 06-DAX
import fs from 'node:fs';
import path from 'node:path';
import { DATA, readJSON } from './lib.mjs';

const categories = readJSON('categories.json'), c = categories.find((x) => x.id === process.argv[2]);
if (!c) { console.error(`Usage: node scripts/new-prompt.mjs <category>\n${categories.map((x) => `  ${x.id}`).join('\n')}`); process.exit(1); }
const file = path.join(DATA, 'prompts', `${c.id}.json`), list = JSON.parse(fs.readFileSync(file, 'utf8'));
const n = Math.max(...list.map((p) => +p.id.slice(-3))) + 1, b = () => ({ fr: '', en: '' }), l = () => ({ fr: [''], en: [''] });
const p = { id: `GR-${c.prefix}-${String(n).padStart(3, '0')}`, category: c.id, collection: c.collection, topic: b(), title: b(), level: 1, minutes: 5, tools: ['chatgpt', 'claude'], roles: ['data-analyst'], objective: b(), variables: [], steps: l(), output: b(), example: b(), validation: b(), mistakes: l(), tip: b() };
list.push(p);
fs.writeFileSync(file, JSON.stringify(list, null, 1) + '\n');
console.log(`${p.id} added to ${path.relative(process.cwd(), file)}\nFill in both languages, then run: node scripts/validate.mjs && node scripts/build.mjs`);
