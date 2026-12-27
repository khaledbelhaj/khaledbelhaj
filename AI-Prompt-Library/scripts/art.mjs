// Original SVG illustrations: one cover per category, one thumbnail per collection, the banner and the social card base.
// Every drawing is computed from a seed, so it can be regenerated identically.
import { ICONS } from '../interactive-library/js/icons.mjs';

const GOLD = '#D4AF37', BLUE = '#5AA9E6', LINE = '#2A4870', WHITE = '#F4F1E8';
const rng = (seed) => { let a = [...seed].reduce((s, c) => (s * 31 + c.charCodeAt(0)) >>> 0, 7); return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const f = (n) => +n.toFixed(1);

const MOTIF = {
  bars(r) {
    let s = '', pts = [];
    for (let i = 0; i < 16; i++) { const h = 40 + r() * 70 + i * 9, x = 430 + i * 44; s += `<rect x="${x}" y="${f(330 - h)}" width="24" height="${f(h)}" rx="4" fill="${i % 5 === 3 ? GOLD : BLUE}" opacity="${i % 5 === 3 ? .95 : f(.2 + i * .03)}"/>`; pts.push(`${x + 12},${f(330 - h - 34 - r() * 18)}`); }
    return `<path d="M410 330H1150" stroke="${LINE}"/>${s}<polyline points="${pts.join(' ')}" fill="none" stroke="${WHITE}" stroke-width="2" opacity=".75"/>` + pts.map((p) => `<circle cx="${p.split(',')[0]}" cy="${p.split(',')[1]}" r="3.500" fill="${WHITE}"/>`).join('');
  },
  cells(r) {
    let s = '';
    for (let y = 0; y < 7; y++) for (let x = 0; x < 14; x++) { const v = r(), g = x === 4 || y === 3; s += `<rect x="${430 + x * 51}" y="${52 + y * 42}" width="45" height="36" rx="5" fill="${g && v > .35 ? GOLD : BLUE}" opacity="${f(g ? .25 + v * .65 : .05 + v * .32)}"/>`; }
    return s + `<rect x="${430 + 4 * 51 - 4}" y="${52 + 3 * 42 - 4}" width="53" height="44" rx="7" fill="none" stroke="${WHITE}" stroke-width="2.500"/>`;
  },
  flow(r) {
    let s = '';
    for (let i = 0; i < 9; i++) { const y0 = 50 + i * 39, m = 210 + (i - 4) * 9, y1 = 90 + ((i * 5) % 9) * 29; s += `<path d="M420 ${y0}C600 ${y0} 590 ${m} 740 ${m}S920 ${y1} 1150 ${y1}" fill="none" stroke="${i % 3 === 1 ? GOLD : BLUE}" stroke-width="${f(1.5 + r() * 3.5)}" opacity="${f(.4 + r() * .5)}"/><circle cx="420" cy="${y0}" r="6" fill="${BLUE}"/><circle cx="1150" cy="${y1}" r="6" fill="${GOLD}"/>`; }
    return s + `<rect x="705" y="158" width="70" height="104" rx="14" fill="#0D2038" stroke="${GOLD}" stroke-width="2"/>`;
  },
  waves(r) {
    let s = '';
    for (let k = 0; k < 13; k++) { let d = ''; const a = 14 + k * 5, ph = r() * .6 + k * .32; for (let x = 410; x <= 1170; x += 20) d += `${d ? 'L' : 'M'}${x} ${f(210 + (k - 6) * 9 + Math.sin(x / 92 + ph) * a * Math.sin((x - 410) / 242))}`; s += `<path d="${d}" fill="none" stroke="${k === 6 ? GOLD : BLUE}" stroke-width="${k === 6 ? 3 : 1.3}" opacity="${k === 6 ? 1 : f(.2 + k * .04)}"/>`; }
    return s;
  },
  network(r) {
    const n = Array.from({ length: 30 }, (_, i) => [420 + (i % 6) * 125 + r() * 100, 45 + Math.floor(i / 6) * 68 + r() * 62]); let s = '';
    n.forEach((a, i) => n.forEach((b, j) => { const d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (j > i && d < 175) s += `<path d="M${f(a[0])} ${f(a[1])}L${f(b[0])} ${f(b[1])}" stroke="${(i + j) % 7 ? BLUE : GOLD}" opacity="${f(.8 - d / 260)}"/>`; }));
    return s + n.map((a, i) => `<circle cx="${f(a[0])}" cy="${f(a[1])}" r="${i % 7 === 2 ? 8 : 4}" fill="${i % 7 === 2 ? GOLD : BLUE}"/>`).join('');
  },
  orbits(r) {
    let s = `<circle cx="790" cy="210" r="17" fill="${GOLD}"/>`;
    for (let k = 1; k < 7; k++) { const R = 22 + k * 27, a = r() * 6.3; s += `<ellipse cx="790" cy="210" rx="${f(R * 2)}" ry="${R}" fill="none" stroke="${k % 3 ? LINE : GOLD}" stroke-width="1.500" opacity="${k % 3 ? 1 : .6}"/>`; for (let m = 0; m < 1 + k % 3; m++) s += `<circle cx="${f(790 + Math.cos(a + m * 2.2) * R * 2)}" cy="${f(210 + Math.sin(a + m * 2.2) * R)}" r="${f(4 + r() * 5)}" fill="${m ? BLUE : WHITE}"/>`; }
    return s;
  },
  steps(r) {
    let s = '';
    for (let i = 0; i < 7; i++) { const x = 440 + i * 100, y = 330 - i * 38; s += `<path d="M${x} ${y}l50-24 50 24-50 24z" fill="${i === 6 ? GOLD : BLUE}" opacity="${f(.4 + i * .09)}"/><path d="M${x} ${y}l50 24v${f(26 + i * 6)}l-50-24z" fill="${BLUE}" opacity=".18"/><path d="M${x + 100} ${y}l-50 24v${f(26 + i * 6)}l50-24z" fill="${BLUE}" opacity=".09"/>`; if (r() > .4) s += `<circle cx="${x + 50}" cy="${y - 34}" r="4" fill="${WHITE}" opacity=".7"/>`; }
    return s;
  },
  radar(r) {
    let s = ''; const N = 8, P = (R, i) => [f(790 + Math.cos(i * Math.PI * 2 / N - 1.57) * R * 1.5), f(212 + Math.sin(i * Math.PI * 2 / N - 1.57) * R)];
    for (const R of [45, 85, 125, 165]) s += `<polygon points="${Array.from({ length: N }, (_, i) => P(R, i)).join(' ')}" fill="none" stroke="${LINE}"/>`;
    for (let i = 0; i < N; i++) s += `<path d="M790 212L${P(165, i).join(' ')}" stroke="${LINE}"/>`;
    for (const [c, b] of [[BLUE, 80], [GOLD, 60]]) { const pts = Array.from({ length: N }, (_, i) => P(b + r() * 75, i)); s += `<polygon points="${pts.join(' ')}" fill="${c}" fill-opacity=".16" stroke="${c}" stroke-width="2.500"/>` + pts.map((p) => `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="${c}"/>`).join(''); }
    return s;
  },
  gantt(r) {
    let s = '', x = 430;
    for (let i = 0; i < 9; i++) s += `<path d="M${430 + i * 88} 50V350" stroke="${LINE}" opacity=".6"/>`;
    for (let i = 0; i < 8; i++) { const w = 90 + r() * 170; s += `<rect x="${f(x)}" y="${62 + i * 36}" width="${f(w)}" height="20" rx="10" fill="${i % 3 === 2 ? GOLD : BLUE}" opacity="${f(.45 + r() * .5)}"/>`; if (i < 7) s += `<path d="M${f(x + w * .7)} ${82 + i * 36}v16" stroke="${WHITE}" opacity=".5"/>`; x += w * .52; }
    return s + `<path d="M905 40V356" stroke="${WHITE}" stroke-width="2" stroke-dasharray="4 6"/><circle cx="905" cy="40" r="5" fill="${WHITE}"/>`;
  },
  bubbles(r) {
    const b = []; let s = `<path d="M430 350H1160M430 350V50" stroke="${LINE}"/>`;
    for (let i = 0; i < 400 && b.length < 26; i++) { const c = [450 + r() * 680, 60 + r() * 260, 8 + r() * r() * 46]; if (b.every((o) => Math.hypot(o[0] - c[0], o[1] - c[1]) > o[2] + c[2] + 5) && c[1] + c[2] < 345) b.push(c); }
    return s + b.map((c, i) => `<circle cx="${f(c[0])}" cy="${f(c[1])}" r="${f(c[2])}" fill="${i % 6 === 1 ? GOLD : BLUE}" fill-opacity="${i % 6 === 1 ? .75 : .28}" stroke="${i % 6 === 1 ? GOLD : BLUE}" stroke-width="1.5"/>`).join('');
  },
  tree(r) {
    let s = ''; const go = (x, y, w, d) => { const g = r() > .72; s += `<rect x="${f(x - 17)}" y="${f(y - 10)}" width="34" height="20" rx="6" fill="${g || !d ? GOLD : BLUE}" opacity="${f(1 - d * .14)}"/>`; if (d === 4) return; for (const k of [-1, 1]) { const nx = x + k * w / 2, ny = y + 72; s = `<path d="M${f(x)} ${f(y)}C${f(x)} ${f(y + 40)} ${f(nx)} ${f(y + 30)} ${f(nx)} ${f(ny)}" fill="none" stroke="${g ? GOLD : BLUE}" opacity=".5" stroke-width="1.5"/>` + s; go(nx, ny, w / 2, d + 1); } };
    go(790, 62, 370, 0); return s;
  },
  dots(r) {
    let s = '';
    for (let y = 0; y < 11; y++) for (let x = 0; x < 24; x++) { const d = Math.hypot(x - 15, (y - 5) * 1.5), v = Math.max(0, 1 - d / 13); s += `<circle cx="${430 + x * 31}" cy="${50 + y * 32}" r="${f(1.6 + v * 8 + r() * 1.6)}" fill="${d < 4 ? GOLD : BLUE}" opacity="${f(.2 + v * .7)}"/>`; }
    return s;
  },
};
const STYLE = { chart: 'bars', grid: 'cells', flow: 'flow', sigma: 'waves', eye: 'radar', link: 'flow', bolt: 'gantt', database: 'dots', spark: 'network', wand: 'waves', search: 'bubbles', target: 'orbits', flag: 'gantt', cap: 'tree', shield: 'radar', atom: 'orbits', coins: 'bars', gauge: 'radar', cart: 'bubbles', box: 'steps', users: 'network', compass: 'steps', building: 'dots', layers: 'tree', robot: 'network', copilot: 'orbits', route: 'flow' };
const big = (icon, x, y, k, color) => `<g transform="translate(${x} ${y}) scale(${k})" fill="none" stroke="${color}" stroke-width="1.300" stroke-linecap="round" stroke-linejoin="round">${ICONS[icon]}</g>`;
const defs = `<defs><linearGradient id="b" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#071426"/><stop offset="1" stop-color="#0F2A4A"/></linearGradient><radialGradient id="g"><stop stop-color="${GOLD}" stop-opacity=".2"/><stop offset="1" stop-color="${GOLD}" stop-opacity="0"/></radialGradient><linearGradient id="h"><stop offset=".25" stop-color="#0A1B32"/><stop offset=".7" stop-color="#0A1B32" stop-opacity="0"/></linearGradient></defs>`;
const clean = (s) => s.replace(/(\.\d)00"/g, '$1"');

export const cover = (c, count) => clean(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 420" role="img" aria-label="${c.name.en.replace(/&/g, '&amp;')}">${defs}<rect width="1200" height="420" fill="url(#b)"/><circle cx="190" cy="180" r="230" fill="url(#g)"/>${MOTIF[STYLE[c.icon]](rng(c.id))}<path d="M330 60v300" stroke="${LINE}"/>${big(c.icon, 112, 86, 6.6, GOLD)}<text x="191" y="312" text-anchor="middle" font-family="Segoe UI,Helvetica,Arial,sans-serif" font-size="30" font-weight="600" letter-spacing="4" fill="${WHITE}">GR-${c.prefix}</text><text x="191" y="346" text-anchor="middle" font-family="Segoe UI,Helvetica,Arial,sans-serif" font-size="19" fill="#9DB4CF">${count} prompts</text></svg>`);

export const thumb = (k, count) => clean(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" role="img" aria-label="${k.en.replace(/&/g, '&amp;')}">${defs}<rect width="640" height="360" fill="url(#b)"/><g opacity=".5" transform="translate(-150 40) scale(.68)">${MOTIF[STYLE[k.icon]](rng('k' + k.id))}</g><rect width="640" height="360" fill="url(#h)"/><circle cx="130" cy="150" r="170" fill="url(#g)"/>${big(k.icon, 62, 60, 5, GOLD)}<text x="62" y="252" font-family="Segoe UI,Helvetica,Arial,sans-serif" font-size="64" font-weight="700" fill="${WHITE}">${count}</text><text x="62" y="288" font-family="Segoe UI,Helvetica,Arial,sans-serif" font-size="20" fill="#9DB4CF">prompts</text></svg>`);

export function banner({ prompts, categories, agents }, lang = 'en') {
  const t = lang === 'fr'
    ? { sub: 'Des prompts IA professionnels pour les métiers, les données et l\'analyse', a: 'prompts bilingues', b: 'catégories', c: 'agents spécifiés' }
    : { sub: 'Professional AI Prompts for Business, Data &amp; Analytics', a: 'bilingual prompts', b: 'categories', c: 'specified agents' };
  const F = 'font-family="Segoe UI,Helvetica,Arial,sans-serif"';
  const stat = (x, n, l) => `<text x="${x}" y="342" ${F} font-size="38" font-weight="700" fill="${GOLD}">${n}</text><text x="${x}" y="368" ${F} font-size="16" fill="#9DB4CF">${l}</text>`;
  return clean(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 420" role="img" aria-label="GOLD REPORT, AI Prompt Library. ${t.sub}">${defs}
<style>.p{stroke-dasharray:5 175;animation:m 5s linear infinite}.q{animation-duration:7s;animation-delay:-2s}@keyframes m{to{stroke-dashoffset:-180}}@media(prefers-reduced-motion:reduce){.p{animation:none}}</style>
<rect width="1280" height="420" rx="18" fill="url(#b)"/><circle cx="1010" cy="210" r="330" fill="url(#g)"/>
<g>${neural()}</g>
<text x="64" y="92" ${F} font-size="19" font-weight="600" letter-spacing="7" fill="${GOLD}">GOLD REPORT</text>
<text x="62" y="168" ${F} font-size="64" font-weight="700" fill="${WHITE}">AI Prompt Library</text>
<text x="64" y="212" ${F} font-size="22" fill="#C6D4E6">${t.sub}</text>
<text x="64" y="252" ${F} font-size="16" fill="#9DB4CF">Khaled Belhaj · Microsoft Certified Trainer · GOLD REPORT Consulting</text>
<path d="M64 286H600" stroke="${LINE}"/>${stat(64, prompts, t.a)}${stat(262, categories, t.b)}${stat(420, agents, t.c)}</svg>`);
}
function neural() {
  const cols = [[5, 780], [7, 900], [7, 1020], [4, 1140]]; const pts = cols.map(([n, x]) => Array.from({ length: n }, (_, i) => [x, 210 + (i - (n - 1) / 2) * 48])); let s = '';
  for (let c = 0; c < 3; c++) pts[c].forEach((a, i) => pts[c + 1].forEach((b, j) => { const hot = (i * 3 + j * 5 + c) % 9 === 0; const d = `M${a[0]} ${a[1]}L${b[0]} ${b[1]}`; s += `<path d="${d}" stroke="${BLUE}" opacity=".16"/>`; if (hot) s += `<path class="p${j % 2 ? ' q' : ''}" d="${d}" stroke="${GOLD}" stroke-width="2.500" stroke-linecap="round"/>`; }));
  return s + pts.flatMap((l, c) => l.map(([x, y], i) => { const g = (i + c * 2) % 4 === 1; return `<circle cx="${x}" cy="${y}" r="${g ? 11 : 8}" fill="#0D2038" stroke="${g ? GOLD : BLUE}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="3" fill="${g ? GOLD : BLUE}"/>`; })).join('');
}
