"""Builds the ten synthetic workbooks and their answer key.

Usage: python scripts/make_datasets.py      (needs openpyxl, fixed seed)
Every anomaly is planted here on purpose, then found again by an independent
check before its value is written to the answer key.
"""
import datetime as dt
import pathlib
import random
from collections import Counter, defaultdict

from openpyxl import Workbook
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.table import Table, TableStyleInfo

OUT = pathlib.Path(__file__).resolve().parent.parent / "datasets"
R = random.Random(20261227)
STAMP = dt.datetime(2026, 12, 27)
D = dt.date
KEY = []          # (file, fr, en) lines of the answer key
CATALOG = []      # (file, sheets) lines of the dataset index


def day(start, end):
    return start + dt.timedelta(days=R.randrange((end - start).days + 1))


def book(name, about_fr, about_en, sheets):
    wb = Workbook()
    ws = wb.active
    ws.title = "README"
    rows = [["GOLD REPORT · AI Prompt Library"], [name], [about_fr], [about_en],
            ["Données 100 % synthétiques. Aucune personne, entreprise ou transaction réelle."],
            ["100% synthetic data. No real person, company or transaction."],
            ["Des anomalies sont volontaires. Cherchez avant d'ouvrir le corrigé."],
            ["Some anomalies are deliberate. Look for them before opening the answer key."]]
    for r in rows:
        ws.append(r)
    ws.column_dimensions["A"].width = 110
    ws["A1"].font = Font(bold=True, size=16, color="7A5F00")
    ws["A2"].font = Font(bold=True, size=13)
    for title, (head, data) in sheets.items():
        s = wb.create_sheet(title)
        s.append(head)
        for r in data:
            s.append(list(r))
        for i, h in enumerate(head, 1):
            c = s.cell(1, i)
            c.font = Font(bold=True, color="FFFFFF")
            c.fill = PatternFill("solid", fgColor="071426")
            c.alignment = Alignment(vertical="center")
            width = max([len(str(h))] + [len(str(r[i - 1])) for r in data[:60] if r[i - 1] is not None])
            s.column_dimensions[get_column_letter(i)].width = min(46, width + 4)
            for cell in s[get_column_letter(i)][1:]:
                if isinstance(cell.value, (dt.date, dt.datetime)):
                    cell.number_format = "yyyy-mm-dd"
                elif isinstance(cell.value, float):
                    cell.number_format = "#,##0.00"
        t = Table(displayName=title.replace(" ", "_"), ref=f"A1:{get_column_letter(len(head))}{len(data) + 1}")
        t.tableStyleInfo = TableStyleInfo(name="TableStyleMedium2", showRowStripes=True)
        s.add_table(t)
        s.freeze_panes = "A2"
    wb.properties.creator = "GOLD REPORT Consulting"
    wb.properties.created = wb.properties.modified = STAMP
    wb.save(OUT / name)
    CATALOG.append((name, about_fr, about_en, [(k, len(v[1]), v[0]) for k, v in sheets.items()]))


def key(f, fr, en):
    KEY.append((f, fr, en))


def n(x, d=0):
    return f"{x:,.{d}f}".replace(",", " ")


# 1 ---------------------------------------------------------------- Finance
accounts = [("101000", "Share capital", "Equity"), ("164000", "Bank loans", "Liability"),
            ("218000", "Equipment", "Asset"), ("310000", "Inventory", "Asset"),
            ("401000", "Suppliers", "Liability"), ("411000", "Customers", "Asset"),
            ("445000", "VAT", "Liability"), ("512000", "Bank", "Asset"),
            ("607000", "Purchases", "Expense"), ("613000", "Rent", "Expense"),
            ("626000", "Telecom", "Expense"), ("641000", "Salaries", "Expense"),
            ("661000", "Interest", "Expense"), ("707000", "Sales", "Revenue")]
gl, entry = [], 0
users = ["U01", "U02", "U03", "U04"]


def post(date, journal, lines, user=None, hour=None, ref=""):
    global entry
    entry += 1
    h = hour if hour is not None else R.randrange(8, 18)
    for acc, label, deb, cre in lines:
        gl.append([f"E{entry:04d}", date, f"{h:02d}:{R.randrange(60):02d}", journal, acc, label,
                   round(deb, 2), round(cre, 2), ref, user or R.choice(users[:3])])


def workday(start, end):
    while True:
        d = day(start, end)
        if d.weekday() < 5:
            return d


for i in range(150):
    d = workday(D(2025, 1, 2), D(2025, 12, 30))
    ht = round(R.uniform(400, 14000), 2)
    if i % 2:
        post(d, "SAL", [("411000", "Customer invoice", ht * 1.19, 0), ("707000", "Sales", 0, ht),
                        ("445000", "VAT collected", 0, round(ht * 1.19, 2) - ht)], ref=f"FC{i:04d}")
    else:
        post(d, "PUR", [("607000", "Goods purchased", ht * .7, 0), ("445000", "VAT deductible", ht * .133, 0),
                        ("401000", "Supplier invoice", 0, round(ht * .7, 2) + round(ht * .133, 2))], ref=f"FF{i:04d}")
for m in range(1, 13):
    d = D(2025, m, 25)
    while d.weekday() > 4:
        d -= dt.timedelta(days=1)
    post(d, "PAY", [("641000", "Payroll", 38000 + 150 * m, 0), ("512000", "Bank", 0, 38000 + 150 * m)], ref=f"PAY{m:02d}")
    post(d, "BNK", [("613000", "Rent", 4200, 0), ("512000", "Bank", 0, 4200)], ref=f"RENT{m:02d}")
# planted: 2 unbalanced entries, 3 late weekend entries by one user, 1 duplicated supplier invoice
post(D(2025, 5, 14), "MISC", [("626000", "Telecom", 1250, 0), ("401000", "Supplier invoice", 0, 1205)], ref="OD-17")
post(D(2025, 9, 18), "MISC", [("607000", "Goods purchased", 3480, 0), ("401000", "Supplier invoice", 0, 3408)], ref="OD-31")
for d, a in ((D(2025, 3, 29), 9900), (D(2025, 6, 28), 9900), (D(2025, 11, 29), 9900)):
    post(d, "MISC", [("607000", "Consulting adjustment", a, 0), ("401000", "Supplier invoice", 0, a)], "U04", 23, "ADJ")
for d in (D(2025, 7, 8), D(2025, 7, 22)):
    post(d, "PUR", [("607000", "Goods purchased", 7310.4, 0), ("401000", "Supplier invoice", 0, 7310.4)], ref="FF-S08-2291")
gl.sort(key=lambda r: (r[1], r[0]))
bal = defaultdict(float)
for r in gl:
    bal[r[0]] += r[6] - r[7]
unb = {k: round(v, 2) for k, v in bal.items() if abs(v) > .01}
late = {r[0] for r in gl if r[1].weekday() > 4}
assert len(unb) == 2 and len(late) == 3
ar, custs = [], [f"C{i:03d}" for i in range(1, 31)]
for i in range(1, 241):
    c = R.choice(custs)
    issue = workday(D(2025, 1, 6), D(2025, 12, 12))
    due = issue + dt.timedelta(days=R.choice([30, 45, 60]))
    amt = round(R.uniform(300, 9000), 2)
    pay = due + dt.timedelta(days=int(R.gauss(6, 14)))
    if c in ("C007", "C019"):
        pay = due + dt.timedelta(days=R.randrange(50, 160))
    paid = pay <= D(2025, 12, 31)
    ar.append([f"INV{i:04d}", c, issue, due, amt, amt if paid else 0.0, max(pay, issue) if paid else None])
AS_OF = D(2025, 12, 31)
age, by_c = defaultdict(float), defaultdict(float)
for r in ar:
    o = r[4] - r[5]
    if o > 0:
        late_d = (AS_OF - r[3]).days
        b = "0 not due" if late_d <= 0 else "1-30" if late_d <= 30 else "31-60" if late_d <= 60 else "61-90" if late_d <= 90 else ">90"
        age[b] += o
        if late_d > 0:
            by_c[r[1]] += o
top = sorted(by_c.items(), key=lambda x: -x[1])[:2]
bs = [("Non-current assets", 820000, 905000), ("Inventory", 210000, 298000), ("Trade receivables", 265000, 371000),
      ("Other current assets", 42000, 39000), ("Cash", 128000, 46000), ("Equity", 690000, 716000),
      ("Long-term debt", 340000, 385000), ("Trade payables", 298000, 402000), ("Other current liabilities", 137000, 156000),
      ("Revenue", 2140000, 2290000), ("Cost of goods sold", 1410000, 1568000), ("Operating expenses", 602000, 641000),
      ("Interest", 21000, 27000), ("Income tax", 27000, 14000)]
B = {a: (x, y) for a, x, y in bs}
assert all(sum(B[k][i] for k in list(B)[:5]) == sum(B[k][i] for k in list(B)[5:9]) for i in (0, 1))
net = [B["Revenue"][i] - B["Cost of goods sold"][i] - B["Operating expenses"][i] - B["Interest"][i] - B["Income tax"][i] for i in (0, 1)]
book("Finance.xlsx", "Journal 2025, créances clients et états financiers simplifiés.",
     "2025 journal, customer receivables and simplified financial statements.",
     {"GL_Journal": (["entry_id", "date", "time", "journal", "account", "label", "debit", "credit", "reference", "user_id"], gl),
      "Receivables": (["invoice_id", "customer_id", "issue_date", "due_date", "amount", "paid_amount", "payment_date"], ar),
      "Statements": (["line", "y2024", "y2025"], bs), "Accounts": (["account", "label", "type"], accounts)})
f = "Finance.xlsx"
key(f, "Deux écritures déséquilibrées : " + ", ".join(f"{k} ({n(v,2)})" for k, v in unb.items()) + ". Les deux écarts viennent de chiffres inversés (1250/1205 et 3480/3408).",
    "Two unbalanced entries: " + ", ".join(f"{k} ({n(v,2)})" for k, v in unb.items()) + ". Both gaps come from transposed digits (1250/1205 and 3480/3408).")
key(f, f"Trois écritures un samedi à 23 h, toutes saisies par U04, de 9 900 chacune : {', '.join(sorted(late))}.",
    f"Three Saturday entries at 11 pm, all by U04, 9 900 each: {', '.join(sorted(late))}.")
key(f, "La référence FF-S08-2291 (7 310,40) est comptabilisée deux fois, les 8 et 22 juillet 2025.",
    "Reference FF-S08-2291 (7 310.40) is booked twice, on 8 and 22 July 2025.")
key(f, "Balance âgée au 31/12/2025 : " + " ; ".join(f"{k} = {n(age[k])}" for k in sorted(age)) + f". Les retards se concentrent sur {top[0][0]} ({n(top[0][1])}) et {top[1][0]} ({n(top[1][1])}).",
    "Ageing at 2025-12-31: " + "; ".join(f"{k} = {n(age[k])}" for k in sorted(age)) + f". Overdue amounts concentrate on {top[0][0]} ({n(top[0][1])}) and {top[1][0]} ({n(top[1][1])}).")
key(f, f"Chiffre d'affaires +7,0 %, mais résultat net de {n(net[0])} à {n(net[1])} et trésorerie de 128 000 à 46 000 : le besoin en fonds de roulement absorbe la croissance.",
    f"Revenue +7.0%, yet net income moves from {n(net[0])} to {n(net[1])} and cash from 128 000 to 46 000: working capital absorbs the growth.")

# 2 ------------------------------------------------------ Budget_vs_Actual
ccs = ["Sales", "Marketing", "IT", "HR", "Operations", "Finance"]
accs = ["Salaries", "Travel", "Software", "Consulting", "Training", "Rent", "Supplies", "Advertising"]
bud, act = [], []
base = {(c, a): R.randrange(8, 60) * 100 for c in ccs for a in accs}
for m in range(1, 13):
    for c in ccs:
        for a in accs:
            b = base[c, a]
            v = round(b * R.uniform(.95, 1.05), 2)
            if c == "Marketing" and a == "Advertising" and m >= 4:
                v = round(b * 1.45, 2)
            if c == "HR" and a == "Training" and m >= 4:
                v = round(b * .15, 2)
            bud.append([D(2025, m, 1), c, a, float(b)])
            if c == "IT" and m == 9:
                continue
            act.append([D(2025, m, 1), "Mktg" if (c == "Marketing" and m == 11) else c, a,
                        -v if (c, a, m) == ("Operations", "Supplies", 6) else v])
tb, ta = sum(r[3] for r in bud), sum(r[3] for r in act)
def bva(c, a):
    return sum(r[3] for r in bud if r[1:3] == [c, a]), sum(r[3] for r in act if r[2] == a and (r[1] == c or (c == "Marketing" and r[1] == "Mktg")))
ma, ht = bva("Marketing", "Advertising"), bva("HR", "Training")
sg = next(r for r in act if r[3] < 0)
book("Budget_vs_Actual.xlsx", "Budget et réalisé 2025 : 6 centres de coûts, 8 natures, 12 mois.",
     "2025 budget and actuals: 6 cost centres, 8 accounts, 12 months.",
     {"Budget": (["month", "cost_center", "account", "amount"], bud), "Actual": (["month", "cost_center", "account", "amount"], act)})
f = "Budget_vs_Actual.xlsx"
key(f, f"Total budget {n(tb)}, réalisé brut {n(ta)} ({n((ta/tb-1)*100,1)} %). Le total rassure, le détail non.",
    f"Total budget {n(tb)}, raw actuals {n(ta)} ({n((ta/tb-1)*100,1)}%). The total looks fine, the detail does not.")
key(f, f"Marketing / Advertising dépasse de {n(ma[1]-ma[0])} ; HR / Training est sous-consommé de {n(ht[0]-ht[1])}. L'un masque l'autre en partie.",
    f"Marketing / Advertising overspends by {n(ma[1]-ma[0])}; HR / Training underspends by {n(ht[0]-ht[1])}. One partly hides the other.")
key(f, "Trois défauts de données : IT absent en septembre (8 lignes), « Mktg » au lieu de « Marketing » en novembre (8 lignes), signe inversé pour Operations / Supplies en juin "
    f"({n(sg[3],2)}).", f"Three data defects: IT missing in September (8 rows), \"Mktg\" instead of \"Marketing\" in November (8 rows), inverted sign for Operations / Supplies in June ({n(sg[3],2)}).")

# 3 ----------------------------------------------------------------- Sales
prods = [[f"P{i:02d}", f"Product {i:02d}", R.choice(["Hardware", "Software", "Services", "Accessories"]), float(R.randrange(20, 400))] for i in range(1, 25)]
for p in prods:
    p.append(round(p[3] * R.uniform(.5, .72), 2))
cu = [[f"C{i:03d}", f"Customer {i:03d}", R.choice(["North", "Centre", "South", "Export"]), R.choice(["SME", "Large", "Public"]),
       day(D(2022, 1, 1), D(2025, 6, 30))] for i in range(1, 81)]
w = [1 / (i ** 1.1) for i in range(1, 81)]
sales = []
for i in range(1, 2989):
    d = day(D(2024, 1, 1), D(2025, 12, 31))
    p, c = R.choice(prods), R.choices(cu, w)[0]
    if d < c[4]:
        c = cu[R.randrange(5)]
        d = max(d, c[4])
    q = R.randrange(1, 20)
    price = p[3] * (1.03 if d.year == 2025 else 1) * R.uniform(.93, 1)
    if p[0] == "P11" and d >= D(2025, 10, 1):
        price = p[4] * .9
    if R.random() < .015:
        q = -q
    sales.append([f"SO{i:05d}", d, c[0], p[0], q, round(price, 2), round(q * price, 2), round(q * p[4], 2)])
dups = R.sample(sales, 12)
sales += [list(x) for x in dups]
sales.sort(key=lambda r: (r[1], r[0]))
seen, clean = set(), []
for r in sales:
    if r[0] not in seen:
        seen.add(r[0]); clean.append(r)
s24, s25 = (sum(r[6] for r in clean if r[1].year == y) for y in (2024, 2025))
m24, m25 = (sum(r[6] - r[7] for r in clean if r[1].year == y) for y in (2024, 2025))
p11 = [r for r in clean if r[3] == "P11" and r[1] >= D(2025, 10, 1)]
cs = Counter()
for r in clean:
    cs[r[2]] += r[6]
acc, k80 = 0, 0
for _, v in cs.most_common():
    acc += v; k80 += 1
    if acc >= .8 * sum(cs.values()):
        break
book("Sales.xlsx", "Ventes 2024-2025, produits et clients : trois tables prêtes pour un modèle en étoile.",
     "Sales 2024-2025, products and customers: three tables ready for a star schema.",
     {"Sales": (["order_id", "order_date", "customer_id", "product_id", "quantity", "unit_price", "net_amount", "cost_amount"], sales),
      "Products": (["product_id", "product_name", "category", "list_price", "unit_cost"], prods),
      "Customers": (["customer_id", "customer_name", "region", "segment", "first_order_date"], cu)})
f = "Sales.xlsx"
key(f, f"12 commandes en double (même order_id). Montant compté en trop : {n(sum(r[6] for r in dups),2)}.", f"12 duplicated orders (same order_id). Amount counted twice: {n(sum(r[6] for r in dups),2)}.")
key(f, f"Après dédoublonnage : CA 2024 = {n(s24)}, CA 2025 = {n(s25)} ({n((s25/s24-1)*100,1)} %) ; marge {n(m24/s24*100,1)} % puis {n(m25/s25*100,1)} %.",
    f"After removing duplicates: 2024 revenue = {n(s24)}, 2025 revenue = {n(s25)} ({n((s25/s24-1)*100,1)}%); margin {n(m24/s24*100,1)}% then {n(m25/s25*100,1)}%.")
key(f, f"P11 est vendu sous son coût depuis octobre 2025 : {len(p11)} commandes, marge {n(sum(r[6]-r[7] for r in p11),2)}.", f"P11 sells below cost since October 2025: {len(p11)} orders, margin {n(sum(r[6]-r[7] for r in p11),2)}.")
key(f, f"{sum(r[4]<0 for r in clean)} lignes à quantité négative : des retours, sans colonne qui le signale.", f"{sum(r[4]<0 for r in clean)} rows with a negative quantity: returns, with no column saying so.")
key(f, f"{k80} clients sur {len(cs)} font 80 % du chiffre d'affaires.", f"{k80} customers out of {len(cs)} make 80% of revenue.")

# 4 ------------------------------------------------------------- Inventory
items = []
for i in range(1, 101):
    items.append([f"I{i:03d}", f"Item {i:03d}", R.choice(["Raw", "Packaging", "Finished", "Spare"]), "PCS", round(R.lognormvariate(3, 1), 2),
                  R.randrange(5, 45), R.randrange(10, 80), R.randrange(200, 900)])
mv, stock = [], {i[0]: i[7] for i in items}
dead = {"I021", "I047", "I088"}
for d0 in range(365):
    d = D(2025, 1, 1) + dt.timedelta(days=d0)
    for it in R.sample(items, 7):
        if it[0] in dead:
            continue
        if stock[it[0]] < it[6]:
            q, t = R.randrange(150, 400), "IN"
        else:
            q, t = -min(R.randrange(5, 60), stock[it[0]]), "OUT"
        if q:
            stock[it[0]] += q
            mv.append([None, d, it[0], t, q, "PCS"])
# planted: a box/piece unit error and an issue booked twice -> negative stock
for k, q, u in (("I012", 24, "BOX"), ("I035", 18, "BOX")):
    stock[k] += q
    mv.append([None, D(2025, 8, 12), k, "IN", q, u])
neg = "I063"
extra = stock[neg] + 37
stock[neg] -= extra
mv.append([None, D(2025, 12, 18), neg, "OUT", -extra, "PCS"])
mv.sort(key=lambda r: r[1])
for i, r in enumerate(mv, 1):
    r[0] = f"M{i:05d}"
assert [k for k, v in stock.items() if v < 0] == [neg]
val = sum(max(stock[i[0]], 0) * i[4] for i in items)
book("Inventory.xlsx", "100 articles et leurs mouvements de stock 2025.", "100 items and their 2025 stock movements.",
     {"Items": (["item_id", "item_name", "family", "unit", "unit_cost", "lead_time_days", "reorder_point", "opening_stock"], items),
      "Movements": (["movement_id", "date", "item_id", "type", "quantity", "unit"], mv)})
f = "Inventory.xlsx"
key(f, f"I063 finit l'année à -37 : une sortie de {extra} le 18/12/2025 dépasse le stock disponible.", f"I063 ends the year at -37: an issue of {extra} on 2025-12-18 exceeds the available stock.")
key(f, "I012 et I035 : deux entrées du 12/08/2025 sont en BOX, alors que l'article est géré en PCS.", "I012 and I035: two receipts on 2025-08-12 are in BOX while the item is managed in PCS.")
key(f, "Trois articles sans aucun mouvement en 2025 : I021, I047, I088.", "Three items with no movement in 2025: I021, I047, I088.")
key(f, f"Valeur du stock final (quantités négatives comptées à zéro) : {n(val)}.", f"Closing stock value (negative quantities counted as zero): {n(val)}.")

# 5 --------------------------------------------------- Bank_Reconciliation
bank, led = [], []
for i in range(1, 151):
    d = workday(D(2025, 12, 1), D(2025, 12, 29))
    a = round(R.uniform(60, 6000), 2) * R.choice([1, -1, -1])
    a = round(a, 2)
    ref = f"TX{i:04d}"
    led.append([f"L{i:04d}", d, ref, a])
    bank.append([d + dt.timedelta(days=R.choice([0, 0, 1, 2])), f"{'VIR' if a > 0 else 'PRLV'} {ref}", a])
os_ = led[-4:]
bank = [b for b in bank if not any(o[2] in b[1] for o in os_)]           # 4 ledger items not yet at bank
for i, m in enumerate((12.5, 12.5, 38.0, 7.9, 54.2)):                    # 5 fees never booked
    bank.append([D(2025, 12, 8 + 4 * i), "FRAIS BANCAIRES", -m])
sw = led[20]; bk = next(b for b in bank if sw[2] in b[1])                # 1 amount transposed
sw[3], bk[2] = -4530.0, -4350.0
grp = led[40:43]                                                         # 3 receipts banked as one
for g in grp:
    g[3] = abs(g[3])
bank = [b for b in bank if not any(g[2] in b[1] for g in grp)] + [[D(2025, 12, 19), "REMISE GROUPEE", round(sum(g[3] for g in grp), 2)]]
bank.sort(key=lambda r: r[0]); led.sort(key=lambda r: r[1])
OB = 248250.0
bb, lb = OB + sum(b[2] for b in bank), OB + sum(l[3] for l in led)
adj_bank, adj_led = bb + sum(o[3] for o in os_), lb - 125.1 + 180
assert abs(adj_bank - adj_led) < .01
book("Bank_Reconciliation.xlsx", f"Relevé bancaire et grand livre de décembre 2025. Solde d'ouverture commun : {n(OB)}.",
     f"December 2025 bank statement and ledger. Shared opening balance: {n(OB)}.",
     {"Bank": (["value_date", "description", "amount"], bank), "Ledger": (["line_id", "date", "reference", "amount"], led)})
f = "Bank_Reconciliation.xlsx"
key(f, f"Solde banque {n(bb,2)}, solde comptable {n(lb,2)}, écart {n(bb-lb,2)}.", f"Bank balance {n(bb,2)}, ledger balance {n(lb,2)}, gap {n(bb-lb,2)}.")
key(f, f"Quatre écritures comptables pas encore en banque : {', '.join(o[2] for o in os_)} (total {n(sum(o[3] for o in os_),2)}).", f"Four ledger entries not yet at the bank: {', '.join(o[2] for o in os_)} (total {n(sum(o[3] for o in os_),2)}).")
key(f, "Cinq lignes de frais bancaires jamais comptabilisées (total -125,10).", "Five bank fee lines never booked (total -125.10).")
key(f, f"{sw[2]} : 4 530 en comptabilité, 4 350 en banque. Chiffres inversés, écart de 180, multiple de 9.", f"{sw[2]}: 4 530 in the ledger, 4 350 at the bank. Transposed digits, gap of 180, a multiple of 9.")
key(f, f"« REMISE GROUPEE » regroupe {', '.join(g[2] for g in grp)}. Soldes corrigés identiques : {n(adj_bank,2)}.", f"\"REMISE GROUPEE\" groups {', '.join(g[2] for g in grp)}. Both adjusted balances match: {n(adj_bank,2)}.")

# 6 ---------------------------------------------------------- HR_Analytics
depts = ["Production", "Sales", "IT", "Finance", "Support"]
emp = []
for i in range(1, 161):
    dp = R.choices(depts, [6, 3, 2, 1.5, 3])[0]
    h = day(D(2016, 1, 1), D(2025, 6, 30))
    lv = None
    if R.random() < (.33 if dp == "Support" else .06):
        lv = day(max(D(2025, 1, 15), h + dt.timedelta(days=60)), D(2025, 12, 31))
    emp.append([f"EMP{i:03d}", dp, R.choice(["Permanent", "Permanent", "Permanent", "Fixed-term"]), h, lv, R.choice(["<30", "30-44", "45+"])])
ab = []
for e in emp:
    for _ in range(R.randrange(0, 7)):
        s = day(max(D(2025, 1, 2), e[3]), min(D(2025, 12, 20), e[4] or D(2025, 12, 20)))
        dur = R.choice([1, 1, 2, 3, 5, 10])
        dur = min(dur, ((e[4] or D(2025, 12, 31)) - s).days + 1)
        ab.append([e[0], s, s + dt.timedelta(days=dur - 1), R.choice(["Sick", "Sick", "Leave", "Leave", "Leave", "Training", "Unjustified"])])
gone = [e for e in emp if e[4] and e[4] < D(2025, 11, 1)][:2]
for g in gone:
    ab.append([g[0], g[4] + dt.timedelta(days=12), g[4] + dt.timedelta(days=14), "Sick"])
ab.sort(key=lambda r: r[1]); ab = [[f"A{i:04d}"] + r for i, r in enumerate(ab, 1)]
ts = []
for e in emp[:40]:
    for k in range(20):
        d = D(2025, 11, 3) + dt.timedelta(days=k + 2 * (k // 5))
        if (e[4] and d > e[4]) or any(a[1] == e[0] and a[2] <= d <= a[3] for a in ab):
            continue
        i_, o_ = 8 * 60 + int(R.gauss(5, 9)), 17 * 60 + int(R.gauss(10, 18))
        ts.append([e[0], d, f"{i_//60:02d}:{i_%60:02d}", f"{o_//60:02d}:{o_%60:02d}"])
for i in (57, 211, 390):
    ts[i][3] = None
left = Counter(e[1] for e in emp if e[4])
def head(dp, d):
    return sum(e[1] == dp and e[3] <= d and (not e[4] or e[4] >= d) for e in emp)
to = {dp: left[dp] / ((head(dp, D(2025, 1, 1)) + head(dp, D(2025, 12, 31))) / 2) * 100 for dp in depts}
skills = [[e[0], s, R.randrange(1, 6), R.choice([3, 4, 4, 5])] for e in emp[:60] for s in ("Excel", "Power BI", "Communication")]
book("HR_Analytics.xlsx", "160 salariés fictifs, absences 2025, pointages de novembre et compétences.",
     "160 fictitious employees, 2025 absences, November time clock and skills.",
     {"Employees": (["employee_id", "department", "contract", "hire_date", "leave_date", "age_band"], emp),
      "Absences": (["absence_id", "employee_id", "start_date", "end_date", "reason"], ab),
      "TimeClock": (["employee_id", "date", "clock_in", "clock_out"], ts), "Skills": (["employee_id", "skill", "current_level", "target_level"], skills)})
f = "HR_Analytics.xlsx"
key(f, "Turnover 2025 (départs / effectif moyen) : " + ", ".join(f"{k} {n(v,1)} %" for k, v in to.items()) + ". Le problème est au Support, pas dans l'entreprise.",
    "2025 turnover (leavers / average headcount): " + ", ".join(f"{k} {n(v,1)}%" for k, v in to.items()) + ". The issue is in Support, not company-wide.")
key(f, f"Deux absences commencent après la date de départ du salarié : {gone[0][0]} et {gone[1][0]}.", f"Two absences start after the employee's leave date: {gone[0][0]} and {gone[1][0]}.")
key(f, f"Trois pointages sans heure de sortie : {', '.join(ts[i][0]+' le '+str(ts[i][1]) for i in (57,211,390))}.", f"Three clock records without an exit time: {', '.join(ts[i][0]+' on '+str(ts[i][1]) for i in (57,211,390))}.")

# 7 ----------------------------------------------------------- Procurement
sup = [[f"S{i:02d}", f"Supplier {i:02d}", R.choice(["Local", "EU", "Asia"]), R.choice([30, 45, 60])] for i in range(1, 13)]
its = {f"M{i:02d}": round(R.uniform(5, 300), 2) for i in range(1, 21)}
po = []
for i in range(1, 421):
    s, it = R.choice(sup), R.choice(list(its))
    d = workday(D(2025, 1, 2), D(2025, 11, 14))
    pr = its[it] * R.uniform(.97, 1.03) * (1.22 if s[0] == "S05" else 1)
    prom = d + dt.timedelta(days=R.randrange(10, 40))
    rec = prom + dt.timedelta(days=int(R.gauss(12, 6) if s[0] == "S09" else R.gauss(0, 3)))
    po.append([f"PO{i:04d}", d, s[0], it, R.randrange(5, 60), round(pr, 2), prom, max(rec, d), R.choice(["B1", "B2", "B3"])])
for k in range(4):
    po.append([f"PO{421+k:04d}", D(2025, 10, 6) + dt.timedelta(days=k), "S03", "M07", 40, round(9800 / 40, 2), D(2025, 10, 30), D(2025, 10, 30), "B2"])
offers = []
for lot in ("LOT-A", "LOT-B", "LOT-C"):
    b0 = R.randrange(40, 120) * 1000
    for s, k, dl, q in (("S01", 1.0, 30, 82), ("S04", .93, 55, 64), ("S08", 1.06, 18, 91), ("S11", .98, 35, 77)):
        offers.append([lot, s, round(b0 * k * R.uniform(.98, 1.02), 2), dl, q, R.choice([12, 24, 36]), "No" if (lot, s) == ("LOT-B", "S04") else "Yes"])
otd = {s[0]: sum(r[7] <= r[6] for r in po if r[2] == s[0]) / max(1, sum(r[2] == s[0] for r in po)) * 100 for s in sup}
s5 = [(r[5] / its[r[3]] - 1) * 100 for r in po if r[2] == "S05"]
book("Procurement.xlsx", "Commandes 2025, fournisseurs et réponses à un appel d'offres (3 lots). Seuil d'approbation : 10 000 par commande.",
     "2025 purchase orders, suppliers and tender answers (3 lots). Approval threshold: 10 000 per order.",
     {"Orders": (["po_id", "order_date", "supplier_id", "item_id", "quantity", "unit_price", "promised_date", "received_date", "buyer_id"], po),
      "Suppliers": (["supplier_id", "supplier_name", "zone", "payment_days"], sup),
      "Offers": (["lot", "supplier_id", "price", "lead_time_days", "quality_score", "warranty_months", "compliant"], offers)})
f = "Procurement.xlsx"
key(f, "Quatre commandes S03 du 6 au 9 octobre 2025, 9 800 chacune, même article, même acheteur B2 : fractionnement probable sous le seuil de 10 000.",
    "Four S03 orders from 6 to 9 October 2025, 9 800 each, same item, same buyer B2: likely splitting under the 10 000 threshold.")
key(f, f"S09 livre à l'heure {n(otd['S09'],1)} % du temps, contre {n(sum(v for k,v in otd.items() if k!='S09')/11,1)} % en moyenne pour les autres.", f"S09 delivers on time {n(otd['S09'],1)}% of the time, against {n(sum(v for k,v in otd.items() if k!='S09')/11,1)}% on average for the others.")
key(f, f"S05 facture en moyenne {n(sum(s5)/len(s5),1)} % au-dessus du prix de référence des mêmes articles.", f"S05 charges on average {n(sum(s5)/len(s5),1)}% above the reference price of the same items.")
key(f, "LOT-B : l'offre S04 est non conforme. Elle doit être écartée avant toute notation.", "LOT-B: the S04 offer is not compliant. It must be excluded before any scoring.")

# 8 ------------------------------------------------------ Customer_Service
verb = {"Billing": ["Invoice amount does not match my order", "Charged twice this month", "Need a corrected invoice"],
        "Delivery": ["Parcel still not received", "Delivered to the wrong address", "Box arrived damaged"],
        "Technical": ["The application closes when I export", "Cannot sign in since the update", "Report shows an empty page"],
        "Other": ["How do I change my contact details?", "Question about opening hours"]}
tk = []
for i in range(1, 901):
    cat = R.choices(list(verb), [3, 4, 5, 1])[0]
    o = dt.datetime(2025, 1, 2, 8) + dt.timedelta(hours=R.randrange(24 * 360))
    pr = R.choice(["Low", "Normal", "Normal", "High"])
    sla = {"Low": 72, "Normal": 48, "High": 8}[pr]
    late_ = cat == "Technical" and o >= dt.datetime(2025, 9, 1)
    h = max(1, round(R.expovariate(1 / (sla * (1.3 if late_ else .45))), 1))
    tk.append([f"T{i:04d}", o, o + dt.timedelta(hours=h), cat, pr, sla, R.choice(["Email", "Phone", "Chat"]),
               R.randrange(1, 4) if h > sla else R.randrange(3, 6), R.choice(verb[cat])])
tk.sort(key=lambda r: r[1])
for i in (100, 350, 700):
    tk[i][2] = tk[i][1] - dt.timedelta(hours=5)
def sla_(f_):
    s_ = [r for r in tk if f_(r) and r[2] >= r[1]]
    return sum((r[2] - r[1]).total_seconds() / 3600 <= r[5] for r in s_) / len(s_) * 100
sep = dt.datetime(2025, 9, 1)
a_, b_ = sla_(lambda r: r[3] == "Technical" and r[1] < sep), sla_(lambda r: r[3] == "Technical" and r[1] >= sep)
book("Customer_Service.xlsx", "900 tickets 2025 avec délai cible (SLA), satisfaction et verbatim.", "900 tickets from 2025 with target time (SLA), satisfaction and verbatim.",
     {"Tickets": (["ticket_id", "opened_at", "closed_at", "category", "priority", "sla_hours", "channel", "csat", "verbatim"], tk)})
f = "Customer_Service.xlsx"
key(f, f"Respect du délai sur les tickets techniques : {n(a_,1)} % avant septembre, {n(b_,1)} % ensuite. Global : {n(sla_(lambda r: True),1)} %.", f"Technical tickets within target: {n(a_,1)}% before September, {n(b_,1)}% after. Overall: {n(sla_(lambda r: True),1)}%.")
key(f, f"Trois tickets fermés avant leur ouverture : {', '.join(tk[i][0] for i in (100,350,700))}.", f"Three tickets closed before they were opened: {', '.join(tk[i][0] for i in (100,350,700))}.")

# 9 ------------------------------------------------------------- Logistics
sh = []
for i in range(1, 801):
    c = R.choice(["Carrier A", "Carrier B", "Carrier C", "Carrier D"])
    d = workday(D(2025, 1, 2), D(2025, 12, 12))
    z = R.choice(["North", "Centre", "South", "Export"])
    lead = {"North": 2, "Centre": 3, "South": 4, "Export": 9}[z]
    dl = max(0, int(R.gauss(3.2, 1.5) if (c, z) == ("Carrier C", "South") else R.gauss(-.3, .8)))
    kg = round(R.uniform(5, 900), 1)
    bill = round(kg * (1.15 if c == "Carrier B" and d >= D(2025, 7, 1) else 1), 1)
    sh.append([f"SH{i:04d}", d, c, z, lead, d + dt.timedelta(days=lead + dl), kg, bill, round(12 + bill * {"North": .11, "Centre": .14, "South": .18, "Export": .55}[z], 2)])
def ot(c, z):
    s_ = [r for r in sh if (r[2], r[3]) == (c, z)]
    return sum((r[5] - r[1]).days <= r[4] for r in s_) / len(s_) * 100
rate = {"North": .11, "Centre": .14, "South": .18, "Export": .55}
over = sum((r[7] - r[6]) * rate[r[3]] for r in sh if r[7] > r[6])
book("Logistics.xlsx", "800 expéditions 2025 : transporteur, zone, délai promis, poids réel et facturé, coût.", "800 shipments in 2025: carrier, zone, promised time, actual and billed weight, cost.",
     {"Shipments": (["shipment_id", "ship_date", "carrier", "zone", "promised_days", "delivery_date", "actual_kg", "billed_kg", "cost"], sh)})
f = "Logistics.xlsx"
key(f, f"Carrier C n'est à l'heure que {n(ot('Carrier C','South'),1)} % du temps vers South, contre {n(ot('Carrier A','South'),1)} % pour Carrier A.", f"Carrier C is on time only {n(ot('Carrier C','South'),1)}% of the time to South, against {n(ot('Carrier A','South'),1)}% for Carrier A.")
key(f, f"Carrier B facture 15 % de poids en trop depuis le 01/07/2025. Surcoût : {n(over,2)}.", f"Carrier B bills 15% too much weight since 2025-07-01. Overcharge: {n(over,2)}.")

# 10 --------------------------------------------------------- Data_Quality
city = {"Tunis": ["Tunis", "TUNIS", "tunis ", "Tuniss"], "Sfax": ["Sfax", "SFAX", " Sfax"], "Sousse": ["Sousse", "sousse", "Souse"], "Lyon": ["Lyon", "LYON"]}
dq = []
for i in range(1, 301):
    c = R.choice(list(city))
    d = day(D(2023, 1, 1), D(2025, 12, 1))
    dq.append([i, f"Company {i:03d}", R.choice(city[c]), f"contact{i:03d}@example.com", R.choice([d.strftime("%Y-%m-%d"), d.strftime("%d/%m/%Y"), d.strftime("%d %b %Y")]),
               R.choice([f"{R.randrange(1000,90000)}", f"{R.randrange(1,90)} {R.randrange(100,999)},50", f"{R.randrange(1000,90000)} TND"]), R.choice(["Active", "active", "Inactive", "ACTIVE"])])
for i in R.sample(range(300), 14):
    dq[i][3] = R.choice(["", dq[i][3].replace("@", " at "), dq[i][3].replace(".com", "")])
bad = sum("@" not in r[3] or "." not in r[3].split("@")[-1] for r in dq)
nd = 0
for i in R.sample(range(300), 9):
    x = list(dq[i]); x[0] = 301 + nd; x[1] = R.choice([x[1].upper(), x[1] + " ", x[1].replace("Company", "Cie")]); dq.append(x); nd += 1
book("Data_Quality.xlsx", "Fichier clients volontairement sale : villes, dates, montants, e-mails, doublons.", "Deliberately dirty customer file: cities, dates, amounts, e-mails, duplicates.",
     {"Raw_Customers": (["row_id", "company_name", "city", "email", "created_on", "credit_limit", "status"], dq)})
f = "Data_Quality.xlsx"
key(f, f"{len({r[2] for r in dq})} écritures pour 4 villes ; {len({r[6] for r in dq})} écritures pour 2 statuts.", f"{len({r[2] for r in dq})} spellings for 4 cities; {len({r[6] for r in dq})} spellings for 2 statuses.")
key(f, f"{bad} e-mails vides ou invalides parmi les 300 premières lignes.", f"{bad} empty or invalid e-mails in the first 300 rows.")
key(f, "9 quasi-doublons ajoutés en fin de fichier (row_id 301 à 309) : même e-mail, nom écrit autrement.", "9 near-duplicates added at the end (row_id 301 to 309): same e-mail, name written differently.")
key(f, "Trois formats de date et trois formats de montant dans la même colonne, tous en texte.", "Three date formats and three amount formats in the same column, all stored as text.")

# ---------------------------------------------------------------- Documents
for lang, name, title, intro, back in (
        ("fr", "ANSWER_KEY.fr.md", "Corrigé des jeux de données", "Cherchez d'abord. Chaque valeur ci-dessous est calculée par le script qui génère les fichiers.", "Jeux de données"),
        ("en", "ANSWER_KEY.md", "Dataset answer key", "Look first. Every value below is computed by the script that builds the files.", "Datasets")):
    L = [f"# {title}", "", f"[{back}](README.md) · " + ("[English](ANSWER_KEY.md)" if lang == "fr" else "[Français](ANSWER_KEY.fr.md)"), "", intro, ""]
    for file in dict.fromkeys(k[0] for k in KEY):
        L += [f"## {file}", ""] + [f"- {k[1] if lang == 'fr' else k[2]}" for k in KEY if k[0] == file] + [""]
    (OUT / name).write_text("\n".join(L), encoding="utf-8")
L = ["# Datasets · Jeux de données", "", "Ten synthetic workbooks, one fixed seed. No real person, company or transaction.<br>",
     "Dix classeurs synthétiques, une graine fixe. Aucune personne, entreprise ou transaction réelle.", "",
     "**Answer key:** [English](ANSWER_KEY.md) · [Français](ANSWER_KEY.fr.md)", "", "| File | Content | Contenu | Sheets (rows) |", "|---|---|---|---|"]
for name, fr, en, sh_ in CATALOG:
    L.append(f"| [{name}]({name}) | {en} | {fr} | " + ", ".join(f"{a} ({b})" for a, b, _ in sh_) + " |")
L += ["", "## Columns · Colonnes", ""]
for name, fr, en, sh_ in CATALOG:
    L += [f"**{name}**", ""] + [f"- `{a}`: " + ", ".join(f"`{c}`" for c in h) for a, _, h in sh_] + [""]
L += ["## Rebuild · Régénérer", "", "```bash", "pip install openpyxl", "python scripts/make_datasets.py", "```", "", "[AI Prompt Library](../README.md)", ""]
(OUT / "README.md").write_text("\n".join(L), encoding="utf-8")
print(len(CATALOG), "workbooks,", len(KEY), "answers")
