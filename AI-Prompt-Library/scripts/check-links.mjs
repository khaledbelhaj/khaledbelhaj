// Checks local links in every Markdown page and in the site data. Add --web to test external addresses too.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from './lib.mjs';

const pages = [], bad = [], web = new Set(); let n = 0;
const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const f = path.join(d, e.name); if (e.isDirectory()) walk(f); else if (e.name.endsWith('.md')) pages.push(f); } };
walk(ROOT);
const slug = (s) => s.replace(/[`*]/g, '').trim().toLowerCase().replace(/[^\p{L}\p{N} _-]/gu, '').replace(/ /g, '-');
const read = new Map(), text = (f) => { if (!read.has(f)) read.set(f, fs.readFileSync(f, 'utf8').replace(/```[\s\S]*?```/g, '')); return read.get(f); };
for (const f of pages) for (const m of text(f).replace(/`[^`\n]*`/g, '').matchAll(/\]\(<?([^)\s>]+)>?\)|(?:src|href)="([^"]+)"/g)) {
  const l = m[1] ?? m[2];
  if (/^https?:/.test(l)) { web.add(l.split('#')[0]); continue; }
  n++;
  const [p, a] = l.split('#'), t = p ? path.resolve(path.dirname(f), decodeURIComponent(p)) : f;
  if (!fs.existsSync(t)) bad.push(`${path.relative(ROOT, f)} -> ${l}`);
  else if (a && t.endsWith('.md') && ![...text(t).matchAll(/^#{1,6} (.+)$/gm)].some((h) => slug(h[1]) === decodeURIComponent(a))) bad.push(`${path.relative(ROOT, f)} -> missing anchor ${l}`);
}
if (process.argv.includes('--web')) await Promise.all([...web].map(async (u) => { try { const r = await fetch(u, { signal: AbortSignal.timeout(20000) }); if (r.status >= 400 && ![403, 405, 429, 999].includes(r.status)) bad.push(`${u} -> ${r.status}`); } catch (e) { bad.push(`${u} -> ${e.message}`); } }));
console.log(`${pages.length} pages, ${n} local links, ${web.size} external addresses${process.argv.includes('--web') ? ' tested' : ' not tested'}`);
bad.forEach((b) => console.log('ERROR', b)); console.log(bad.length ? `${bad.length} error(s)` : 'No error'); process.exit(bad.length ? 1 : 0);
