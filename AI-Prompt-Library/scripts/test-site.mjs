// Browser tests of the site. Needs Playwright. Usage: node scripts/test-site.mjs [base-url] [--part features|desktop|tablet|phone] [--shots folder]
// Without --part everything runs. The parts are independent and can run at the same time.
import { createRequire } from 'node:module';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { ROOT, readJSON } from './lib.mjs';

const req = createRequire(import.meta.url);
let pw; try { pw = req('playwright'); } catch { pw = req(path.join(execSync('npm root -g').toString().trim(), 'playwright')); }
const arg = process.argv.slice(2), opt = (k) => (arg.includes(k) ? arg[arg.indexOf(k) + 1] : ''), shots = opt('--shots'), part = opt('--part'), run = (k) => !part || part === k;
let base = arg.find((a) => a.startsWith('http')), server;
if (!base) {
  const TYPES = { '.html': 'text/html', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.xlsx': 'application/octet-stream' };
  server = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html')); if (!f.startsWith(ROOT) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': TYPES[path.extname(f)] ?? 'text/plain' }); fs.createReadStream(f).pipe(r); });
  await new Promise((ok) => server.listen(0, ok)); base = `http://localhost:${server.address().port}/`;
}
let pass = 0; const fail = [];
const ok = (name, cond, more = '') => { if (cond) pass++; else { fail.push(`${name} ${more}`); console.log('FAIL', name, more); } };
const browser = await pw.chromium.launch();
const context = async (o = {}) => { const c = await browser.newContext({ locale: 'fr-FR', viewport: { width: 1360, height: 900 }, acceptDownloads: true, colorScheme: 'dark', ...o }); await c.grantPermissions(['clipboard-read', 'clipboard-write']).catch(() => {}); return c; };
const watch = (p, bag) => { p.on('console', (m) => m.type() === 'error' && bag.push(m.text())); p.on('pageerror', (e) => bag.push(String(e))); p.on('response', (r) => r.status() >= 400 && bag.push(`${r.status()} ${r.url()}`)); p.on('request', (r) => { if (!r.url().startsWith(base) && !/^(blob|data):/.test(r.url())) bag.push(`external request ${r.url()}`); }); };
const index = readJSON('index.json'), stats = readJSON('stats.json');
const clip = (p) => p.evaluate(() => navigator.clipboard.readText());
const goto = async (p, h) => { await p.goto('about:blank'); await p.goto(base + h); await p.waitForFunction(() => document.querySelector('#main h1, #main h2')); };

const S = ['day', 'chains', 'before-after', 'challenges', 'toolbox', 'recipes', 'powerbi-doctor', 'excel-rescue', 'improve', 'cfo', 'trainers', 'security', 'compare', 'path', '30-days', 'tools'];
if (run('features')) {
const ctx = await context(), p = await ctx.newPage(), bag = []; watch(p, bag);
await goto(p, '');
ok('home: counter is the real number', (await p.textContent('.counters dd')) === String(stats.prompts));
ok('home: language follows the browser', (await p.getAttribute('html', 'lang')) === 'fr');
await p.fill('#hq', 'recherchex'); await p.waitForSelector('#sug li'); await p.keyboard.press('ArrowDown'); await p.keyboard.press('Enter');
await p.waitForSelector('#ptext'); ok('home: suggestion opens a prompt', /#\/p\/GR-/.test(p.url()));
await goto(p, ''); await p.fill('#hq', 'trésorerie'); await p.press('#hq', 'Enter'); await p.waitForSelector('#count');
ok('home: search opens the library', /q=tr/.test(p.url()) && parseInt(await p.textContent('#count')) > 0);

await goto(p, '#/library'); const n = async () => parseInt(await p.textContent('#count')) || 0;
ok('library: all prompts', (await n()) === stats.prompts, await n());
ok('library: every prompt of a facet', (await (async () => { await p.selectOption('[data-k=cat]', '06-DAX'); return n(); })()) === stats.byCategory['06-DAX']);
await p.selectOption('[data-k=level]', '3'); const want = index.filter((x) => x.cat === '06-DAX' && x.level === 3).length; ok('library: filters combine', (await n()) === want, `${await n()} / ${want}`);
await p.click('#reset'); ok('library: reset', (await n()) === stats.prompts);
for (const [k, v, count] of [['role', 'cfo', stats.byRole.cfo], ['tool', 'copilot-excel', stats.byTool['copilot-excel']], ['col', 'agents', stats.byCollection.agents], ['time', '5', index.filter((x) => x.min <= 5).length]]) { await p.selectOption(`[data-k=${k}]`, v); ok(`library: filter ${k}`, (await n()) === count, `${await n()} / ${count}`); await p.click('#reset'); }
for (const [q, id] of [['XLOOKUP', 'GR-XLS-001'], ['recherchex', 'GR-XLS-001'], ['GR-FIN-001', 'GR-FIN-001'], ['seuil rentabilite', 'GR-XLS-040']]) { await p.fill('#q', q); await p.waitForTimeout(150); ok(`search: ${q}`, (await p.$$eval('#results .pid', (e) => e.slice(0, 12).map((x) => x.textContent))).includes(id)); }
await p.fill('#q', 'zzzz'); await p.waitForTimeout(150); ok('search: empty state', await p.isVisible('#reset2')); await p.click('#reset2');
await p.click('[data-v=list]'); ok('library: list view', (await p.$$('.row')).length > 0); await p.click('[data-v=grid]');
await p.click('#more'); ok('library: show more', (await p.$$('.card')).length === 72);
await p.click('.card [data-copy]'); await p.waitForTimeout(300); ok('library: copy from a card', (await clip(p)).startsWith('# Rôle'));
await p.selectOption('[data-k=cat]', '07-SQL');
for (const [k, ext] of [['md', '.md'], ['txt', '.txt'], ['json', '.json']]) { await p.click('.menu summary'); const [d] = await Promise.all([p.waitForEvent('download'), p.click(`[data-x=${k}]`)]); const f = fs.readFileSync(await d.path(), 'utf8'); ok(`library: export ${k}`, d.suggestedFilename().endsWith(ext) && (f.match(/GR-SQL-\d{3}/g) ?? []).length >= 14); }
await p.evaluate(() => { window.print = () => { window.printed = document.querySelectorAll('#print article').length; }; }); await p.click('.menu summary'); await p.click('[data-x=pdf]'); await p.waitForFunction(() => window.printed); ok('library: printable PDF', (await p.evaluate(() => window.printed)) === 14);

await goto(p, '#/p/GR-XLS-001');
await p.click('#cp'); ok('prompt: copy in French', (await clip(p)).startsWith('# Rôle')); await p.click('#cp2'); ok('prompt: copy in English', (await clip(p)).startsWith('# Role\nYou are'));
await p.selectOption('#tool', 'copilot-excel'); ok('prompt: tool instruction', (await p.textContent('#ptext')).includes('Copilot in Excel') && await p.isVisible('#tnote a')); await p.selectOption('#tool', '');
await p.click('.d-act .fav'); await p.click('#share'); const link = await clip(p); ok('prompt: shared link', link.includes('#/p/GR-XLS-001?lang=fr'));
ok('prompt: Excel 2016 table', (await p.textContent('.d-main table')).includes('RECHERCHEX'));
ok('prompt: three related', (await p.$$('.sec .card')).length === 3);
for (const k of ['md', 'txt']) { await p.click('.ed-foot .menu summary'); const [d] = await Promise.all([p.waitForEvent('download'), p.click(`.ed-foot [data-x=${k}]`)]); ok(`prompt: export ${k}`, d.suggestedFilename() === `GR-XLS-001-fr.${k}`); }
await goto(p, '#/favourites'); ok('favourites: kept after reload', (await p.$$('.card')).length === 1); ok('history: kept after reload', (await p.$$('.plinks li')).length >= 1);
await goto(p, '#/p/GR-AGT-001'); ok('agent: dialogue, tests, criteria', (await p.$$('.talk p')).length >= 4);

await goto(p, '#/playground/GR-FIN-001'); await p.fill('[data-var=BUSINESS_CONTEXT]', '<img src=x onerror=alert(1)> PME'); ok('playground: value replaces the variable and is escaped', (await p.textContent('#ptext')).includes('<img src=x onerror=alert(1)> PME') && !(await p.$('#ptext img')));
ok('playground: indicator 8/8', (await p.textContent('#ring b')) === '8/8'); await p.click('[data-m=both]'); ok('playground: FR and EN side by side', (await p.$$('.cmp pre')).length === 2);
await p.click('[data-m=edit]'); await p.fill('#edit', '# Objectif\nTest {{MA_VARIABLE}}'); ok('playground: indicator follows the text', (await p.textContent('#ring b')) !== '8/8'); await p.click('#sv'); await goto(p, '#/playground/GR-FIN-001'); ok('playground: saved version', (await p.textContent('#ptext')).includes('Test')); await p.click('#undo'); ok('playground: original restored', (await p.textContent('#ptext')).includes('# Rôle')); await p.click('#demo'); ok('playground: example fills everything', !(await p.textContent('#ptext')).includes('{{'));

await goto(p, '#/builder'); const b0 = await p.textContent('#bout'); await p.fill('[data-k=goal]', 'Expliquer la baisse de marge'); await p.click('[type=submit]'); ok('builder: objective used', (await p.textContent('#bout')).includes('Expliquer la baisse de marge'));
for (const f of ['tech', 'quality', 'privacy']) { const a = (await p.textContent('#bout')).length; await p.click(`[data-f=${f}]`); ok(`builder: ${f}`, (await p.textContent('#bout')).length > a); } const lg = (await p.textContent('#bout')).length; await p.click('[data-f=simple]'); ok('builder: simplify shortens', (await p.textContent('#bout')).length < lg); await p.click('[data-f=structure]'); ok('builder: structure adds a method', (await p.textContent('#bout')).includes('# Méthode') && b0.length > 0);
for (const k of ['role', 'tool', 'level', 'sector', 'data', 'output', 'out_lang', 'detail']) { const a = await p.textContent('#bout'), v = await p.$$eval(`[data-k=${k}] option`, (o) => o.find((x) => !x.selected).value); await p.selectOption(`[data-k=${k}]`, v); ok(`builder: ${k} changes the prompt`, (await p.textContent('#bout')) !== a); }
await p.click('#pg'); await p.waitForSelector('#edit'); ok('builder: opens in the playground', (await p.inputValue('#edit')).length > 200);

for (const s of S) { await goto(p, `#/studio/${s}`); ok(`studio: ${s}`, (await p.textContent('#main')).length > 600); }
await goto(p, '#/studio/security'); await p.click('input[name=secrets][value=yes]'); ok('security: stop', await p.isVisible('.verdict.stop')); await p.click('#again'); for (const r of await p.$$('input[value=no]')) await r.check(); ok('security: no risk reported', await p.isVisible('.verdict.ok'));
await goto(p, '#/studio/30-days'); await p.check('[data-d="1"]'); await p.reload(); await p.waitForSelector('[data-d="1"]'); ok('30 days: progress kept', await p.isChecked('[data-d="1"]'));
await goto(p, '#/studio/chains'); await p.click('[data-chain]'); await p.waitForTimeout(600); ok('chains: copy all', ((await clip(p)).match(/=====/g) ?? []).length === 12);
await goto(p, '#/library'); await p.keyboard.press('/'); ok('keyboard: / focuses the search', await p.evaluate(() => document.activeElement.id === 'q')); await p.keyboard.press('Escape'); await p.evaluate(() => document.activeElement.blur()); await p.keyboard.press('j'); ok('keyboard: j moves to a card', await p.evaluate(() => !!document.activeElement.closest('.card'))); await p.keyboard.press('?'); ok('keyboard: ? opens help', await p.evaluate(() => document.querySelector('#help').open)); await p.keyboard.press('Escape'); await p.keyboard.press('l'); ok('keyboard: l switches language', (await p.getAttribute('html', 'lang')) === 'en'); await p.keyboard.press('t'); ok('keyboard: t switches theme', (await p.getAttribute('html', 'data-theme')) === 'light');
await goto(p, '#/p/GR-NOPE-1'); ok('unknown prompt is handled', await p.isVisible('.empty')); await goto(p, '#/nope'); ok('unknown page is handled', await p.isVisible('.empty'));

// English interface: no French left in the chrome of the main pages.
for (const h of ['', '#/library', '#/builder', '#/playground/GR-DAX-001', '#/p/GR-DAX-001', ...S.map((s) => `#/studio/${s}`)]) { await goto(p, h); const x = await p.evaluate(() => { const c = document.querySelector('#main').cloneNode(true); c.querySelectorAll('.cmp,select,table').forEach((e) => e.remove()); return c.textContent.match(/\b(vérifier|données|prompts? liés|télécharger|métier|avec|depuis|causes probables)\b/gi); }); ok(`English page ${h || 'home'}`, !x || h.includes('compare'), x?.slice(0, 4)); }
ok('no console error, no failed or external request', !bag.length, bag.slice(0, 4).join(' | '));

// All prompt pages render in both languages.
const bad = await p.evaluate(async () => { const { getPrompt, promptText, db } = await import('./interactive-library/js/ui.mjs'); const r = []; for (const x of db.index) { const q = await getPrompt(x.id); for (const l of ['fr', 'en']) { const s = promptText(q, l); if (s.length < 500 || /undefined|null/.test(s.replace(/\bnull(s|e|es)?\b/gi, ''))) r.push(x.id + l); } } return r; }); ok('every prompt composes in the browser', !bad.length, bad.join());
}

// Layout: no horizontal overflow, targets, contrast and names, on desktop, tablet and phone, in both themes.
for (const [name, o] of [['desktop', {}], ['tablet', { viewport: { width: 820, height: 1180 } }], ['phone', { ...pw.devices['iPhone 13'], defaultBrowserType: undefined }]]) for (const theme of run(name) ? ['dark', 'light'] : []) {
  const c = await context({ ...o, colorScheme: theme }), q = await c.newPage(), e = []; watch(q, e);
  for (const h of ['', '#/library?cat=09-Finance-Accounting', '#/p/GR-AGT-001', '#/p/GR-XLS-003', '#/playground/GR-DAX-001', '#/builder', '#/favourites', '#/studio', ...S.map((s) => `#/studio/${s}`)]) {
    await goto(q, h); const r = await q.evaluate(audit); ok(`${name} ${theme} ${h || 'home'}`, !r.length, r.slice(0, 5).join(' | '));
  }
  if (name === 'phone' && theme === 'dark') { await goto(q, ''); await q.click('#burger'); await q.click('#nav a[href="#/library"]'); await q.waitForSelector('#count'); ok('phone: menu works', q.url().endsWith('#/library')); }
  ok(`${name} ${theme}: no error`, !e.length, e[0]); await c.close();
}
function audit() {
  const r = [], root = document.documentElement; if (root.scrollWidth > innerWidth + 1) r.push(`overflow ${root.scrollWidth}/${innerWidth}`);
  const lum = (c) => { const [a, b, d] = c.map((v) => { v /= 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * a + .7152 * b + .0722 * d; };
  const cv = document.createElement('canvas').getContext('2d', { willReadFrequently: true }); const rgb = (s, under) => { cv.fillStyle = `rgb(${under.join()})`; cv.fillRect(0, 0, 1, 1); cv.fillStyle = s; cv.fillRect(0, 0, 1, 1); return [...cv.getImageData(0, 0, 1, 1).data].slice(0, 3); };
  const bg = (e) => { const s = []; for (let x = e; x; x = x.parentElement) s.push(getComputedStyle(x).backgroundColor); return s.reverse().reduce((u, c) => rgb(c, u), [255, 255, 255]); };
  if (document.querySelectorAll('h1').length !== 1) r.push(`h1 count ${document.querySelectorAll('h1').length}`);
  const seen = new Set();
  for (const e of document.querySelectorAll('body *')) {
    if (!e.checkVisibility() || e.closest('svg,#toast,.skip')) continue; const st = getComputedStyle(e);
    if (/^(BUTTON|A|INPUT|SELECT|TEXTAREA)$/.test(e.tagName)) { const nm = e.getAttribute('aria-label') || e.textContent.trim() || e.labels?.[0]?.textContent.trim() || e.querySelector('img')?.alt; if (!nm) r.push(`no name ${e.outerHTML.slice(0, 70)}`); const b = e.getBoundingClientRect(); if (e.tagName === 'BUTTON' && (b.height < 24 || b.width < 24)) r.push(`small target ${e.className}`); }
    if (e.id) { if (seen.has(e.id)) r.push(`duplicate id ${e.id}`); seen.add(e.id); }
    if ([...e.childNodes].some((c) => c.nodeType === 3 && c.textContent.trim()) && !e.disabled && e.tagName !== 'OPTION') { const u = bg(e), f = rgb(st.color, u), a = lum(f), b = lum(u), k = (Math.max(a, b) + .05) / (Math.min(a, b) + .05), big = parseFloat(st.fontSize) >= 24; if (k < (big ? 3 : 4.5)) r.push(`contrast ${k.toFixed(2)} ${e.className || e.tagName} "${e.textContent.trim().slice(0, 24)}"`); }
  }
  return [...new Set(r)];
}
if (shots) {
  fs.mkdirSync(shots, { recursive: true });
  for (const [f, h, o, w] of [['home', ''], ['home-light', '', { colorScheme: 'light' }], ['library', '#/library?cat=06-DAX'], ['prompt', '#/p/GR-XLS-001'], ['playground', '#/playground/GR-FIN-001', {}, async (q) => { await q.click('#demo'); }], ['builder', '#/builder', {}, async (q) => { await q.fill('[data-k=goal]', 'Expliquer pourquoi la marge baisse alors que les ventes montent'); await q.click('[data-f=quality]'); await q.click('[data-f=privacy]'); await q.evaluate(() => scrollTo(0, 0)); }], ['powerbi-doctor', '#/studio/powerbi-doctor'], ['security', '#/studio/security', {}, async (q) => { await q.click('input[name=personal][value=yes]'); await q.click('input[name=tool][value=yes]'); await q.evaluate(() => scrollTo(0, 0)); }], ['phone', '', { ...pw.devices['iPhone 13'], defaultBrowserType: undefined }]]) {
    const c = await context({ deviceScaleFactor: 2, ...o }), q = await c.newPage(); await goto(q, h); if (w) await w(q); await q.waitForTimeout(2600); await q.screenshot({ path: path.join(shots, `${f}.png`) }); await c.close();
  }
}
await browser.close(); server?.close();
console.log(`${pass} checks passed, ${fail.length} failed`); process.exit(fail.length ? 1 : 0);
