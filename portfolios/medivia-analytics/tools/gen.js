// Générateur de données 100% fictives — Medivia Distribution
const fs = require('fs');
const OUT = require('path').join(__dirname, '..', 'data') + '/';
fs.mkdirSync(OUT, { recursive: true });

let _s = 0;
function seed(n) { _s = n >>> 0; }
function rnd() { _s |= 0; _s = (_s + 0x6D2B79F5) | 0; let t = Math.imul(_s ^ (_s >>> 15), 1 | _s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
const U = (a, b) => a + (b - a) * rnd();
const RI = (a, b) => Math.floor(U(a, b + 1));
function nrm() { let u = 0, v = 0; while (!u) u = rnd(); while (!v) v = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
const logn = (s) => Math.exp(s * nrm() - s * s / 2);
function pois(l) { if (l <= 0) return 0; if (l > 30) return Math.max(0, Math.round(l + Math.sqrt(l) * nrm())); const L = Math.exp(-l); let k = 0, p = 1; do { k++; p *= rnd(); } while (p > L); return k - 1; }
const r2 = (x) => Math.round(x * 100) / 100;
const D = (y, m, d) => Date.UTC(y, m - 1, d);
const iso = (t) => new Date(t).toISOString().slice(0, 10);
const DAY = 86400000;
const ASOF = D(2026, 10, 21);
const START = D(2023, 1, 1);
const pick = (a) => a[Math.floor(rnd() * a.length)];
function wchoice(items, w) { let t = 0; for (const x of w) t += x; let r = rnd() * t; for (let i = 0; i < items.length; i++) { r -= w[i]; if (r <= 0) return items[i]; } return items[items.length - 1]; }
function csv(file, headers, rows) {
  const esc = (v) => { if (v === null || v === undefined) return ''; const s = String(v); return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
  fs.writeFileSync(OUT + file, [headers.join(',')].concat(rows.map(r => r.map(esc).join(','))).join('\n') + '\n', 'utf8');
}

// ---------- Référentiel produits ----------
const GF = [['GF01', 'Médicaments génériques'], ['GF02', 'Médicaments de marque'], ['GF03', 'Parapharmacie et dermo-cosmétique'], ['GF04', 'Dispositifs médicaux'], ['GF05', 'Gamme hospitalière']];
const GFMARGIN = { GF01: .25, GF02: .21, GF03: .38, GF04: .33, GF05: .23 };
const FAM = [
  ['F01', 'Antalgiques et antipyrétiques', 'GF01', 'CAT-01', [['Paracétamol 500 mg', 1.6], ['Paracétamol 1 g', 2.3], ['Ibuprofène 200 mg', 2.1], ['Ibuprofène 400 mg', 2.8], ['Kétoprofène 100 mg', 3.4], ['Diclofénac 50 mg', 3.1], ['Tramadol 50 mg', 4.2], ['Acide acétylsalicylique 500 mg', 1.9], ['Néfopam 20 mg', 5.6]]],
  ['F02', 'Anti-infectieux', 'GF01', 'CAT-02', [['Amoxicilline 500 mg', 4.1], ['Amoxicilline/acide clavulanique 1 g', 7.8], ['Azithromycine 250 mg', 6.2], ['Ciprofloxacine 500 mg', 5.9], ['Céfuroxime 500 mg', 8.4], ['Doxycycline 100 mg', 4.6], ['Fluconazole 150 mg', 5.2], ['Métronidazole 500 mg', 3.3], ['Clarithromycine 500 mg', 7.1]]],
  ['F03', 'Cardiovasculaire', 'GF01', 'CAT-01', [['Amlodipine 5 mg', 3.2], ['Amlodipine 10 mg', 4.1], ['Bisoprolol 5 mg', 3.6], ['Périndopril 5 mg', 4.4], ['Atorvastatine 20 mg', 6.3], ['Rosuvastatine 10 mg', 6.9], ['Valsartan 80 mg', 5.7], ['Furosémide 40 mg', 2.2], ['Clopidogrel 75 mg', 7.2]]],
  ['F04', 'Diabète et métabolisme', 'GF01', 'CAT-01', [['Metformine 500 mg', 2.4], ['Metformine 850 mg', 2.9], ['Gliclazide 60 mg', 4.3], ['Glimépiride 2 mg', 4.8], ['Sitagliptine 100 mg', 14.2], ['Lévothyroxine 100 µg', 3.7], ['Allopurinol 100 mg', 2.6], ['Insuline glargine stylo', 26.5]]],
  ['F05', 'Gastro-entérologie', 'GF01', 'CAT-02', [['Oméprazole 20 mg', 3.5], ['Ésoméprazole 40 mg', 5.4], ['Pantoprazole 40 mg', 5.1], ['Dompéridone 10 mg', 2.7], ['Lopéramide 2 mg', 2.2], ['Racécadotril 100 mg', 4.9], ['Siméticone gélules', 3.8]]],
  ['F06', 'Système respiratoire', 'GF02', 'CAT-03', [['Salbutamol spray 100 µg', 5.9], ['Budésonide/formotérol inhalateur', 28.4], ['Montélukast 10 mg', 11.3], ['Sirop antitussif adulte', 4.9], ['Sirop antitussif enfant', 4.7], ['Carbocistéine sirop', 4.2], ['Spray nasal décongestionnant', 5.4], ['Cétirizine 10 mg', 3.1]]],
  ['F07', 'Neurologie et psychiatrie', 'GF02', 'CAT-01', [['Sertraline 50 mg', 6.4], ['Escitalopram 10 mg', 7.1], ['Alprazolam 0,5 mg', 3.9], ['Gabapentine 300 mg', 8.6], ['Lamotrigine 100 mg', 9.7], ['Zolpidem 10 mg', 5.2], ['Sumatriptan 50 mg', 8.9], ['Prégabaline 75 mg', 9.3]]],
  ['F08', 'Dermo-cosmétique', 'GF03', 'CAT-05', [['Crème hydratante visage 50 ml', 11.9], ['Crème solaire SPF50 150 ml', 15.4], ['Gel nettoyant peau grasse', 9.6], ['Baume réparateur lèvres', 4.8], ['Sérum anti-âge 30 ml', 24.9], ['Lait corporel 400 ml', 8.9], ['Crème mains 75 ml', 5.4], ['Shampooing antipelliculaire', 8.3]]],
  ['F09', 'Nutrition et compléments', 'GF03', 'CAT-07', [['Magnésium B6 comprimés', 7.4], ['Vitamine D3 gouttes', 6.8], ['Complexe multivitamines', 12.6], ['Oméga-3 capsules', 14.3], ['Probiotiques 10 gélules', 13.9], ['Fer + vitamine C', 8.8], ['Collagène boisson', 19.5]]],
  ['F10', 'Hygiène et soins bébé', 'GF03', 'CAT-08', [['Lingettes bébé x72', 3.2], ['Liniment oléo-calcaire 500 ml', 6.9], ['Sérum physiologique x40', 4.1], ['Crème change 100 g', 5.6], ['Lait infantile 1er âge 800 g', 17.9], ['Thermomètre digital', 7.5]]],
  ['F11', 'Pansements et orthèses', 'GF04', 'CAT-06', [['Pansements assortis x20', 3.4], ['Bande de contention 10 cm', 4.9], ['Compresses stériles x25', 2.8], ['Attelle de poignet', 18.4], ['Genouillère élastique', 21.9], ['Sparadrap micropore', 2.3]]],
  ['F12', 'Diagnostic et autotests', 'GF04', 'CAT-06', [['Autotest COVID-19 x1', 3.9], ['Lecteur de glycémie', 24.5], ['Bandelettes glycémie x50', 17.6], ['Tensiomètre brassard', 39.9], ['Test de grossesse x2', 6.2], ['Oxymètre de pouls', 28.7]]],
  ['F13', 'Solutés et perfusion', 'GF05', 'CAT-04', [['Chlorure de sodium 0,9 % 500 ml', 1.9], ['Glucose 5 % 500 ml', 2.1], ['Ringer lactate 500 ml', 2.4], ['Eau pour préparation injectable 10 ml', 0.7], ['Héparine 5000 UI ampoule', 3.6], ['Ceftriaxone 1 g injectable', 3.9], ['Paracétamol 1 g perfusion', 2.9]]],
  ['F14', 'Consommables bloc', 'GF05', 'CAT-06', [['Gants d\'examen nitrile x100', 6.4], ['Seringue 10 ml x100', 9.8], ['Cathéter veineux 20G x50', 21.4], ['Masque chirurgical x50', 3.9], ['Champ stérile 75x90', 1.8], ['Aiguille 21G x100', 4.7]]],
];
const CAT = [['CAT-01', 'Comprimés'], ['CAT-02', 'Gélules et capsules'], ['CAT-03', 'Sirops et solutions'], ['CAT-04', 'Injectables et perfusions'], ['CAT-05', 'Crèmes et soins cutanés'], ['CAT-06', 'Dispositifs médicaux'], ['CAT-07', 'Compléments alimentaires'], ['CAT-08', 'Hygiène et puériculture']];

seed(101);
const ARTS = [];
let an = 1;
for (const [fc, fname, gf, cat, prods] of FAM) {
  prods.forEach(([name, price], i) => {
    const code = 'ART-' + String(an++).padStart(4, '0');
    const pres = pick(['Bte 20', 'Bte 30', 'Bte 14', 'Bte 60', 'Bte 10']);
    const isMed = gf === 'GF01' || gf === 'GF02';
    const ARTCOST = 1 - GFMARGIN[gf] * U(0.8, 1.2);
    ARTS.push({
      code, fam: fc, gf, cat, price: r2(price * U(0.95, 1.08)), costRatio: ARTCOST,
      name: isMed && !/spray|sirop|stylo|inhalateur|injectable|perfusion|ampoule|gouttes/i.test(name) ? name + ' – ' + pres : name,
      w: 1 / Math.pow(i + 1 + rnd() * 2, 0.85) * (gf === 'GF01' ? 1.6 : gf === 'GF05' ? 0.9 : 1),
      from: null, until: null,
    });
  });
}
// Cycle de vie : produits arrêtés (stock dormant) et lancements tardifs
const idxs = ARTS.map((_, i) => i).sort(() => rnd() - .5);
const dormantEnd = [D(2025, 9, 15), D(2025, 3, 10), D(2026, 1, 20), D(2025, 6, 30), D(2024, 11, 5), D(2026, 4, 18), D(2025, 1, 25), D(2026, 2, 28), D(2024, 8, 14)];
dormantEnd.forEach((d, k) => { ARTS[idxs[k]].until = d; ARTS[idxs[k]].dorm = true; });
[D(2024, 3, 1), D(2024, 9, 1), D(2025, 2, 1), D(2025, 6, 1), D(2025, 10, 1), D(2026, 3, 1)].forEach((d, k) => { ARTS[idxs[20 + k]].from = d; ARTS[idxs[20 + k]].w *= 1.4; });

// ---------- Clients ----------
const REG = [['Grand Tunis', ['Tunis', 'La Marsa', 'Ariana', 'Ben Arous', 'Manouba']], ['Nord-Est', ['Nabeul', 'Bizerte', 'Hammamet', 'Zaghouan']], ['Nord-Ouest', ['Béja', 'Jendouba', 'Le Kef', 'Siliana']], ['Centre-Est', ['Sousse', 'Monastir', 'Mahdia', 'Kairouan']], ['Centre-Ouest', ['Kasserine', 'Sidi Bouzid', 'Gafsa']], ['Sud-Est', ['Sfax', 'Gabès', 'Médenine', 'Djerba']], ['Sud-Ouest', ['Tozeur', 'Kébili', 'Tataouine']]];
const regCity = () => { const r = pick(REG); return [r[0], pick(r[1])]; };
const PH = ['du Lac', 'des Oliviers', 'du Marché', 'Saint-Martin', 'de la Gare', 'des Arts', 'du Centre', 'de la Paix', 'des Tilleuls', 'de la République', 'du Parc', 'Victor Hugo', 'des Écoles', 'du Port', 'de la Mairie', 'des Lilas', 'du Moulin', 'de la Fontaine', 'des Cèdres', 'du Soleil', 'de l\'Horloge', 'des Halles', 'du Pont-Neuf', 'des Platanes', 'du Vieux Bourg', 'de la Source', 'des Acacias', 'Jean Jaurès', 'du Château', 'de la Vallée', 'des Remparts', 'de la Colline', 'Pasteur', 'des Quais', 'du Forum', 'de l\'Étoile', 'des Mimosas', 'de la Citadelle'];
const CLIN = ['Clinique Belle-Rive', 'Clinique des Pins', 'Clinique Saint-Louis', 'Clinique du Parc Bleu', 'Clinique Horizon', 'Clinique Les Cèdres', 'Clinique de l\'Estuaire', 'Clinique Mont-Clair', 'Clinique Val Fleuri', 'Clinique Aurore'];
const HOP = ['Centre Hospitalier de Valmont', 'Hôpital Régional des Trois Rivières', 'Centre Hospitalier Intercommunal du Nord', 'Hôpital Universitaire Saint-Éloi', 'Centre Hospitalier de la Côte', 'Hôpital Général de Montclar', 'Centre Hospitalier du Haut-Pays', 'Hôpital Sainte-Claire'];
const GROS = ['Répartition Médicale du Sud', 'Comptoir Pharmaceutique Atlantique', 'Pharma Logistique Nord', 'Alliance Santé Distribution', 'Union des Répartiteurs de l\'Est', 'Médi-Répartition Centre'];
const EXP = ['Sahel Santé Import', 'Atlas MedTrade', 'Baltic Pharma Supply', 'Golfe Médical Négoce', 'Iberia Farma Export'];
const EXPC = ['SN', 'MA', 'LY', 'DZ', 'CI'];
const CUST = [];
function addC(id, name, grp, size, o = {}) {
  const [county, city] = regCity();
  CUST.push(Object.assign({ id, name, grp, size, county, city, start: START, end: null, trend: null, slow: U(0.95, 1.75), country: 'TN' }, o));
}
const SEG = {
  CENTRALE: { rate: 6, lines: [9, 16], terms: 90, qty: 240, trend: .03, disc: .88 },
  GROSSISTE: { rate: 9, lines: [6, 13], terms: 60, qty: 53, trend: .04, disc: .90 },
  OFFICINES: { rate: 5.2, lines: [3, 8], terms: 30, qty: 31, trend: .03, disc: 1.0 },
  CLINIQUES: { rate: 3, lines: [4, 10], terms: 45, qty: 35, trend: .06, disc: .97 },
  HOPITAUX: { rate: 2.2, lines: [6, 14], terms: 90, qty: 41, trend: .02, disc: .92 },
  EXPORT: { rate: 1.5, lines: [5, 12], terms: 60, qty: 78, trend: .10, disc: 1.04 },
  DET: { rate: 3, lines: [3, 7], terms: 30, qty: 20, trend: .0, disc: 1.0 },
};
seed(202);
addC('CTR-01', 'Centrale d\'Achats Santé Publique', 'CENTRALE', 1.0, { trend: .05, slow: 1.05 });
GROS.forEach((n, i) => addC('GR-' + String(i + 1).padStart(2, '0') + '/G', n, 'GROSSISTE', [2.4, 1.7, 1.2, 0.8, 0.55, 0.4][i], { slow: U(.95, 1.5) }));
PH.forEach((n, i) => addC('PH-' + String(i + 1).padStart(3, '0') + '/O', 'Pharmacie ' + n, 'OFFICINES', logn(0.5) * (i < 3 ? 1.9 : 1)));
CLIN.forEach((n, i) => addC('CL-' + String(i + 1).padStart(3, '0') + '/C', n, 'CLINIQUES', logn(0.45)));
HOP.forEach((n, i) => addC('H-' + String(i + 1).padStart(2, '0'), n, 'HOPITAUX', logn(0.4) * 1.5, { slow: U(1.1, 1.5) }));
EXP.forEach((n, i) => { addC('EX-' + String(i + 1).padStart(2, '0'), n, 'EXPORT', logn(0.4) * 1.2, { country: EXPC[i], city: ['Dakar', 'Casablanca', 'Tripoli', 'Alger', 'Abidjan'][i], county: '' }); });
addC('DV-001', 'Pharmacie Mistral', 'DET', 0.7, { start: D(2025, 4, 1) });
addC('DV-002', 'Dépôt Médical Aubépine', 'DET', 0.8);
// Cycles de vie particuliers
const byName = (n) => CUST.find(c => c.name === n);
byName('Pharmacie des Arts').end = D(2026, 5, 28);        // client perdu (inactif 3-6 mois)
byName('Pharmacie du Port').end = D(2026, 8, 12);         // dernier achat récent
byName('Pharmacie des Tilleuls').end = D(2025, 6, 20);    // inactif > 12 mois? (4 mois+)
byName('Pharmacie de la Paix').end = D(2024, 11, 30);
byName('Pharmacie du Moulin').end = D(2025, 12, 3);
[['Pharmacie du Lac',D(2026,3,15)],['Pharmacie du Centre',D(2026,2,10)],['Pharmacie de la Mairie',D(2026,7,1)],['Pharmacie des Lilas',D(2026,4,20)],['Pharmacie de la Source',D(2026,6,10)],['Pharmacie Jean Jaurès',D(2026,8,25)]].forEach(([n,d])=>byName(n).end=d);
byName('Pharmacie Pasteur').start = D(2024, 4, 1);
byName('Pharmacie des Mimosas').start = D(2025, 2, 1);
byName('Pharmacie de la Citadelle').start = D(2025, 9, 1);
byName('Pharmacie du Forum').start = D(2024, 10, 1);
byName('Clinique Aurore').start = D(2024, 6, 1);
byName('Clinique Val Fleuri').start = D(2025, 1, 1);
byName('Iberia Farma Export').start = D(2024, 5, 1);
byName('Golfe Médical Négoce').start = D(2023, 9, 1);
// Clients en baisse / en forte croissance
['Pharmacie du Marché', 'Pharmacie Victor Hugo', 'Comptoir Pharmaceutique Atlantique'].forEach(n => byName(n).trend = -0.18);
['Pharmacie de la Gare', 'Pharmacie des Cèdres', 'Alliance Santé Distribution', 'Clinique Mont-Clair'].forEach(n => byName(n).trend = 0.15);
CUST.forEach(c => { if (c.trend === null) c.trend = SEG[c.grp].trend + U(-.05, .05); });
const CBY = Object.fromEntries(CUST.map(c => [c.id, c]));

// ---------- Ventes ----------
const SEAS = [1.12, 1.05, 1.04, .96, .95, .93, .90, .78, .98, 1.06, 1.10, 1.13];
const AFF = (c, a) => { // affinité segment x gamme
  const g = c.grp; let f = 1;
  if (g === 'HOPITAUX') f = a.gf === 'GF05' ? 6 : a.gf === 'GF03' ? .1 : a.gf === 'GF02' ? 1.5 : 1;
  else if (g === 'CLINIQUES') f = a.gf === 'GF05' ? 3 : a.gf === 'GF03' ? .3 : 1;
  else if (g === 'OFFICINES' || g === 'DET') f = a.gf === 'GF03' ? 2.2 : a.gf === 'GF05' ? .08 : 1;
  else if (g === 'EXPORT') f = a.gf === 'GF01' ? 2 : a.gf === 'GF05' ? .5 : 1;
  else if (g === 'CENTRALE') f = a.gf === 'GF05' ? 2 : a.gf === 'GF03' ? .3 : 1.3;
  return f;
};
function genSales(scale) {
  seed(303);
  const lines = []; let fv = 0, av = 0, entry = 1, ile = 1;
  for (let y = 2023; y <= 2026; y++) for (let m = 1; m <= 12; m++) {
    const mStart = D(y, m, 1); if (mStart > ASOF) break;
    const dim = new Date(Date.UTC(y, m, 0)).getUTCDate();
    const avail = Math.min(dim, Math.floor((ASOF - mStart) / DAY) + 1);
    for (const c of CUST) {
      const seg = SEG[c.grp];
      const lastDay = D(y, m, avail);
      if (c.start > lastDay || (c.end && c.end < mStart)) continue;
      const yrs = (mStart - START) / (365.25 * DAY);
      let growth = Math.pow(1 + c.trend, yrs);
      const sinceStart = (mStart - c.start) / (30 * DAY);
      if (c.start > START && sinceStart < 3) growth *= (0.5 + 0.5 * Math.max(0, sinceStart) / 3);
      const hosp = c.grp === 'HOPITAUX' ? ([3, 6, 9, 12].includes(m) ? 1.6 : 0.8) : 1;
      let lam = seg.rate * Math.sqrt(c.size) * SEAS[m - 1] * hosp * (avail / dim) * logn(0.1);
      if (c.end && c.end < D(y, m, dim)) lam *= Math.max(0, (c.end - mStart) / DAY + 1) / dim;
      const n = pois(lam);
      for (let k = 0; k < n; k++) {
        let day; let tries = 0;
        do { day = RI(1, avail); tries++; } while (tries < 8 && new Date(Date.UTC(y, m - 1, day)).getUTCDay() === 0);
        const dt = D(y, m, day);
        if (c.start > dt || (c.end && dt > c.end)) continue;
        fv++;
        const docNo = 'FV' + String(y).slice(2) + '-' + String(fv).padStart(6, '0');
        const nl = RI(seg.lines[0], seg.lines[1]);
        const used = new Set(); const docLines = [];
        for (let l = 0; l < nl; l++) {
          const cand = ARTS.filter(a => (!a.from || a.from <= dt) && (!a.until || a.until >= dt) && !used.has(a.code));
          const a = wchoice(cand, cand.map(x => x.w * AFF(c, x)));
          used.add(a.code);
          const infl = Math.pow(1.025, (dt - START) / (365.25 * DAY)) * (y === 2026 ? 1.06 : 1);
          const unit = r2(a.price * infl * seg.disc);
          const q = Math.max(1, Math.round(seg.qty * c.size * scale * growth * logn(0.55) * Math.pow(3 / a.price, 0.3) * (y === 2026 ? (m === 10 ? 0.80 : 0.945) : 1) * (c.grp === 'HOPITAUX' && a.gf === 'GF05' ? 2 : 1)));
          const amt = r2(q * unit);
          const cost = r2(a.price * a.costRatio * infl * (y === 2026 ? 0.97 : 1));
          const row = { entry: entry++, item: a.code, date: dt, doc: docNo, ile: ile++, qty: -q, cpu: cost, amt, cust: c.id, cost: -r2(q * cost) };
          docLines.push(row); lines.push(row);
        }
        // avoir éventuel
        if (rnd() < 0.008) {
          av++;
          const adt = Math.min(ASOF, dt + RI(5, 25) * DAY);
          const aNo = 'AV' + String(new Date(adt).getUTCFullYear()).slice(2) + '-' + String(av).padStart(6, '0');
          const nc = Math.min(docLines.length, RI(1, 2));
          for (let z = 0; z < nc; z++) {
            const src = docLines[z]; const f = U(.3, 1);
            const q = Math.max(1, Math.round(-src.qty * f));
            lines.push({ entry: entry++, item: src.item, date: adt, doc: aNo, ile: ile++, qty: q, cpu: src.cpu, amt: -r2(src.amt * q / -src.qty), cust: c.id, cost: r2(q * src.cpu) });
          }
        }
      }
    }
  }
  return lines;
}
const yearTotal = (L, y) => L.filter(r => new Date(r.date).getUTCFullYear() === y).reduce((s, r) => s + r.amt, 0);
let scale = 1, SALES;
for (let it = 0; it < 4; it++) { SALES = genSales(scale); const t = yearTotal(SALES, 2025); scale *= 15.2e6 / t; }
SALES = genSales(scale);
const FV = SALES.filter(r => r.doc.startsWith('FV'));

// ---------- CSV : ventes ----------
csv('fact_value_entry.csv', ['Entry No_', 'Item No_', 'Posting Date', 'Item Ledger Entry Type', 'ID CLIENTS', 'Document No_', 'Item Ledger Entry No_', 'Valued Quantity', 'Item Ledger Entry Quantity', 'Invoiced Quantity', 'Cost per Unit', 'Sales Amount (Actual)', 'Source Type', 'Cost Amount (Actual)', 'Entry Type', 'Type'],
  SALES.map(r => [r.entry, r.item, iso(r.date), 1, r.cust, r.doc, r.ile, r.qty, r.qty, r.qty, r.cpu, r.amt, 1, r.cost, 0, 0]));

// ---------- Dimensions ----------
const custTot = {}; SALES.forEach(r => custTot[r.cust] = (custTot[r.cust] || 0) + r.amt);

// ---------- Créances ----------
seed(404);
const docs = {}; FV.forEach(r => { (docs[r.doc] = docs[r.doc] || { doc: r.doc, cust: r.cust, date: r.date, amt: 0 }).amt += r.amt; });
const OPEN = []; let cle = 1;
const badPayers = new Set(['Pharmacie de la Gare', 'Dépôt Médical Aubépine', 'Hôpital Sainte-Claire'].map(n => byName(n).id));
for (const d of Object.values(docs)) {
  const c = CBY[d.cust], seg = SEG[c.grp];
  const age = (ASOF - d.date) / DAY;
  const delay = seg.terms * c.slow * logn(0.25) + (c.grp === 'HOPITAUX' ? 15 : 0);
  let open = age <= delay;
  if (!open && badPayers.has(c.id) && age > 40 && age < 420 && rnd() < 0.10) open = true;   // impayés anciens
  if (!open) continue;
  const partial = rnd() < 0.15;
  const rem = partial ? r2(d.amt * U(.35, .8)) : r2(d.amt);
  OPEN.push([cle++, d.cust, iso(d.date), iso(d.date + seg.terms * DAY), 2, d.doc, r2(d.amt), d.cust, 1, r2(d.amt - rem), rem]);
}
csv('fact_customer_montant_ds.csv', ['Entry No_', 'ID CLIENTS', 'Posting Date', 'Due Date', 'Document Type', 'Document No_', 'Sales (LCY)', 'Sell-to Customer No_', 'Open', 'Closed by Amount', 'Montant DS'], OPEN);
const DS = OPEN.reduce((s, r) => s + r[10], 0);
const dsBy = {}; OPEN.forEach(r => dsBy[r[1]] = (dsBy[r[1]] || 0) + r[10]);

// ---------- Clients (suite) ----------
seed(505);
const custRows = CUST.map((c, i) => {
  const s = dsBy[c.id] || 0;
  const traiteN = ['OFFICINES', 'GROSSISTE', 'CLINIQUES'].includes(c.grp) && rnd() < .45 ? r2(s * U(.05, .3)) : 0;
  const traiteE = traiteN && rnd() < .3 ? r2(traiteN * U(.1, .5)) : 0;
  const imp = rnd() < .12 && c.grp !== 'CENTRALE' ? r2(U(1500, 22000)) : 0;
  return [c.id, c.name, c.city, c.grp, 'STD', c.country, c.country === 'TN' ? 'NATIONAL' : 'EXPORT', c.county, c.country === 'TN' ? 'TN' : 'EXPORT', 1, iso(Math.min(c.start, D(2023, 1, 1)) - RI(200, 2500) * DAY), 'CLI-' + (100000 + RI(0, 899999)), 0, imp, traiteE, traiteN, 0, 0, 0, 0, r2(custTot[c.id] || 0), 1, 1, RI(1, 4)];
});
csv('dim_customer.csv', ['ID CLIENTS', 'Name', 'City', 'Customer Posting Group', 'Customer Disc_ Group', 'Country_Region Code', 'Gen_ Bus_ Posting Group', 'County', 'VAT Bus_ Posting Group', 'Statut', 'Date Création', 'Identificateur Unique', 'Type Client', 'Effets impayés', 'Traites acceptées échues', 'Traites acceptées non échues', 'Effet récuperer non échus', 'Effet récuperer échu', 'Effet Payé D_avance', 'Effet impayé rég', 'Amount invoice HT', 'Catégorie', 'Client', 'Zone'], custRows);
csv('dim_articles.csv', ['CODE A', 'Description A', 'Description 2', 'Base Unit of Measure', 'Inventory Posting Group', 'Statut', 'Type Article', 'Code Grande Famille', 'Code famille', 'Code sous-famille', 'Code Groupe', 'Item Tracking Code', 'Item Category Code'],
  ARTS.map(a => [a.code, a.name, '', 'BTE', a.gf === 'GF03' ? 'PARAPHARMA' : a.gf === 'GF04' ? 'DM' : 'PHARMA', a.dorm ? 2 : 1, 1, a.gf, a.fam, a.fam + '-A', a.gf, 'LOT', a.cat]));
csv('dim_grande_famille.csv', ['Code GF', 'Désignation GF'], GF);
csv('dim_famille_article.csv', ['Code FAMILLE', 'Désignation F'], FAM.map(f => [f[0], f[1]]));
csv('dim_categorie.csv', ['Code cat', 'Description Catégorie'], CAT);

// ---------- Effets (G/L + lignes de paiement) ----------
seed(606);
const eligible = CUST.filter(c => ['OFFICINES', 'GROSSISTE', 'CLINIQUES'].includes(c.grp) && (!c.end || c.end > D(2026, 6, 1)));
const mkEff = (n, total, pref) => {
  const raw = Array.from({ length: n }, () => logn(0.6));
  const sum = raw.reduce((a, b) => a + b, 0);
  return raw.map(x => ({ amt: r2(total * x / sum), c: pick(eligible), due: ASOF + RI(3, 110) * DAY }));
};
const gl = []; let gl_e = 1;
mkEff(95, DS * 0.22).forEach((e, i) => { const post = e.due - RI(30, 90) * DAY; gl.push([gl_e++, e.amt, '411100', iso(post), 1, 'BREN' + String(i + 1).padStart(5, '0'), iso(e.due), e.c.id, e.amt]); });
mkEff(60, DS * 0.17).forEach((e, i) => { const post = e.due - RI(30, 90) * DAY; gl.push([gl_e++, e.amt, '411200', iso(post), 1, 'BRES' + String(i + 1).padStart(5, '0'), iso(e.due), e.c.id, e.amt]); });
// écritures échues / autres (ne comptent pas dans les mesures)
for (let i = 0; i < 260; i++) { const c = pick(CUST); const due = ASOF - RI(5, 700) * DAY; const a = r2(U(2000, 60000)); gl.push([gl_e++, a, '411100', iso(due - RI(30, 90) * DAY), 1, (rnd() < .6 ? 'BREN' : 'BRES') + String(900 + i).padStart(5, '0'), iso(due), c.id, a]); }
for (let i = 0; i < 300; i++) { const c = pick(CUST); const d = START + RI(0, (ASOF - START) / DAY) * DAY; const a = r2(U(500, 40000)); gl.push([gl_e++, a, '706000', iso(d), 2, 'FV' + String(i + 1).padStart(6, '0'), iso(d + 45 * DAY), c.id, a]); }
csv('fact_gl_entry.csv', ['Entry No_', 'Amount', 'G_L Account No_', 'Posting Date', 'Document Type', 'Document No_', 'Due Date', 'Source No_', 'Debit Amount'], gl);
const pay = []; let pl = 1;
mkEff(210, DS * 0.70).forEach((e, i) => { const post = e.due - RI(20, 80) * DAY; pay.push(['TC' + String(i + 1).padStart(5, '0'), pl++, -e.amt, 1, e.c.id, iso(e.due), RI(1, 3), 'TC' + String(i + 1).padStart(5, '0'), 0, e.amt, iso(post), rnd() < .3 ? 1 : 0]); });
for (let i = 0; i < 240; i++) { const c = pick(CUST); const due = ASOF - RI(5, 600) * DAY; const a = r2(U(1500, 45000)); pay.push(['TC9' + String(i).padStart(4, '0'), pl++, -a, 1, c.id, iso(due), 3, 'TC9' + String(i).padStart(4, '0'), 0, a, iso(due - RI(20, 80) * DAY), 0]); }
csv('fact_payment_line.csv', ['No_', 'Line No_', 'Effet en Coffre', 'Account Type', 'Account No_', 'Due Date', 'Status No_', 'Document No_', 'Debit Amount', 'Credit Amount', 'Posting Date', 'Payment in Progress'], pay);

// ---------- Stock ----------
seed(707);
const stock = [];
const LOC = ['DEP-CENT', 'DEP-NORD', 'DEP-SUD'];
const qtyBy = {}; // quantité mensuelle moyenne des 12 derniers mois
const a12 = ASOF - 365 * DAY;
SALES.forEach(r => { if (r.date > a12 && r.doc.startsWith('FV')) qtyBy[r.item] = (qtyBy[r.item] || 0) - r.qty; });
for (const a of ARTS) {
  const lastSale = a.until || ASOF;
  let monthly = (qtyBy[a.code] || 0) / 12;
  if (a.dorm) { // moyenne sur la dernière année d'activité
    const e = a.until; let q = 0; SALES.forEach(r => { if (r.item === a.code && r.date > e - 365 * DAY && r.date <= e && r.doc.startsWith('FV')) q -= r.qty; }); monthly = q / 12;
  }
  if (monthly <= 0) monthly = 20;
  const first = Math.max(a.from || START, D(2024, 8, 1));
  const lastR = a.dorm ? a.until : ASOF;
  const lots = [];
  for (let t = first; t <= lastR; t += 30 * DAY) {
    const dt = Math.min(lastR, t + RI(0, 20) * DAY);
    lots.push({ dt, q: Math.round(monthly * U(.8, 1.4)) });
  }
  let remaining = a.dorm ? Math.round(monthly * U(1.2, 3.5)) : Math.round(monthly * U(1.6, 3.2));
  const loc = pick(LOC);
  for (let i = lots.length - 1; i >= 0; i--) {
    const take = Math.min(lots[i].q, remaining); remaining -= take;
    stock.push([a.code, iso(lots[i].dt), take, loc]);
  }
}
csv('fact_stock.csv', ['Item No_', 'Posting Date', 'Remaining Quantity', 'Location Code'], stock);

// ---------- Contrôles ----------
const caY = (y) => r2(yearTotal(SALES, y));
const ytd = (y) => r2(SALES.filter(r => r.date >= D(y, 1, 1) && r.date <= D(y, 10, 21)).reduce((s, r) => s + r.amt, 0) );
const grp = {}; SALES.filter(r => new Date(r.date).getUTCFullYear() === 2026).forEach(r => { const g = CBY[r.cust].grp; grp[g] = (grp[g] || 0) + r.amt; });
const top = Object.entries(SALES.reduce((o, r) => (new Date(r.date).getUTCFullYear() === 2026 && (o[r.cust] = (o[r.cust] || 0) + r.amt), o), {})).sort((a, b) => b[1] - a[1]);
const tot26 = top.reduce((s, x) => s + x[1], 0);
const od = OPEN.filter(r => r[3] < iso(ASOF)).reduce((s, r) => s + r[10], 0);
const sum = (arr, f) => arr.reduce((s, x) => s + f(x), 0);
console.log(JSON.stringify({
  scale: +scale.toFixed(3), lignes: SALES.length, clients: CUST.length, articles: ARTS.length,
  CA: { 2023: caY(2023), 2024: caY(2024), 2025: caY(2025), y2026: caY(2026) }, ytd_21oct: { 2025: ytd(2025), 2026: ytd(2026) },
  evolYTD: +(ytd(2026) / ytd(2025) - 1).toFixed(4),
  segments2026: Object.fromEntries(Object.entries(grp).map(([k, v]) => [k, Math.round(v)])),
  top10Part: +(top.slice(0, 10).reduce((s, x) => s + x[1], 0) / tot26).toFixed(3),
  creancesOuvertes: Math.round(DS), echues: Math.round(od), partEchues: +(od / DS).toFixed(3), nbFacturesOuvertes: OPEN.length,
  avoirs: SALES.filter(r => r.doc.startsWith('AV')).length,
  stockQty: stock.reduce((s, r) => s + r[2], 0),
  qtyYTD: {2025: Math.round(-SALES.filter(r=>r.doc.startsWith('FV')&&r.date>=D(2025,1,1)&&r.date<=D(2025,10,21)).reduce((s,r)=>s+r.qty,0)), 2026: Math.round(-SALES.filter(r=>r.doc.startsWith('FV')&&r.date>=D(2026,1,1)).reduce((s,r)=>s+r.qty,0))},
  oct: {2025: Math.round(SALES.filter(r=>r.date>=D(2025,10,1)&&r.date<=D(2025,10,21)).reduce((s,r)=>s+r.amt,0)), 2026: Math.round(SALES.filter(r=>r.date>=D(2026,10,1)).reduce((s,r)=>s+r.amt,0))},
  cliYTD: {2025: new Set(SALES.filter(r=>r.date>=D(2025,1,1)&&r.date<=D(2025,10,21)).map(r=>r.cust)).size, 2026: new Set(SALES.filter(r=>r.date>=D(2026,1,1)).map(r=>r.cust)).size},
  margePct: +(1 + sum(SALES, r => r.cost) / sum(SALES, r => r.amt)).toFixed(3),
}, null, 1));


