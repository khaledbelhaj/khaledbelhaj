# SQL · Advanced analytics

Run [`00_setup.sql`](../00_setup.sql) first. Every result below was produced by executing the file on the Medivia synthetic data.

[SQL library](../README.md)

## 09 · Like-for-like year to date

**Level** Intermediate · **File** [`09_ytd-vs-prior-year.sql`](09_ytd-vs-prior-year.sql)

Compare 2026 to date with the same days in previous years.

```sql
WITH cutoff AS (SELECT MAX(posting_date) AS d FROM sales),
ytd AS (
  SELECT EXTRACT(YEAR FROM s.posting_date) AS y, SUM(s.amount) AS revenue, SUM(s.qty) AS units
  FROM sales s CROSS JOIN cutoff
  WHERE EXTRACT(MONTH FROM s.posting_date) * 100 + EXTRACT(DAY FROM s.posting_date)
     <= EXTRACT(MONTH FROM cutoff.d) * 100 + EXTRACT(DAY FROM cutoff.d)
  GROUP BY EXTRACT(YEAR FROM s.posting_date))
SELECT y, ROUND(revenue, 2) AS revenue_ytd, units AS units_ytd,
       ROUND(100.0 * (revenue / LAG(revenue) OVER (ORDER BY y) - 1), 2) AS revenue_growth_pct,
       ROUND(100.0 * (units * 1.0 / LAG(units) OVER (ORDER BY y) - 1), 2) AS volume_growth_pct
FROM ytd ORDER BY y;
```

**Result**

| y | revenue_ytd | units_ytd | revenue_growth_pct | volume_growth_pct |
|---|---|---|---|---|
| 2023 | 11,082,573.17 | 1978707 | NULL | NULL |
| 2024 | 11,353,852.06 | 1985255 | 2.45 | 0.33 |
| 2025 | 11,712,267.59 | 2043984 | 3.16 | 2.96 |
| 2026 | 12,416,576.27 | 1963167 | 6.01 | -3.95 |

- **Common mistake:** Comparing a partial year with a full one: 2026 would look 18 % down instead of 6 % up.
- **Good practice:** Derive the cut-off from the data, never from the system date, in a static demo.

## 10 · Top 10 customers and cumulative share, 2026

**Level** Intermediate · **File** [`10_top-customers-share.sql`](10_top-customers-share.sql)

Measure concentration risk.

```sql
WITH r AS (
  SELECT c.customer_name, SUM(s.amount) AS revenue FROM sales s JOIN customer c ON c.customer_id = s.customer_id
  WHERE s.posting_date >= DATE '2026-01-01' GROUP BY c.customer_name)
SELECT ROW_NUMBER() OVER (ORDER BY revenue DESC) AS rk, customer_name, ROUND(revenue, 2) AS revenue,
       ROUND(100.0 * SUM(revenue) OVER (ORDER BY revenue DESC ROWS UNBOUNDED PRECEDING) / SUM(revenue) OVER (), 2) AS cumulative_pct
FROM r ORDER BY rk LIMIT 10;
```

**Result**

| rk | customer_name | revenue | cumulative_pct |
|---|---|---|---|
| 1 | Répartition Médicale du Sud | 1,751,122.87 | 14.10 |
| 2 | Centrale d'Achats Santé Publique | 1,572,900.77 | 26.77 |
| 3 | Atlas MedTrade | 815,497.51 | 33.34 |
| 4 | Pharmacie des Oliviers | 813,288.06 | 39.89 |
| 5 | Pharma Logistique Nord | 476,049.38 | 43.72 |
| 6 | Comptoir Pharmaceutique Atlantique | 429,074.99 | 47.18 |

*10 rows, first 6 shown.*

- **Common mistake:** The default window frame is RANGE: ties are cumulated together.
- **Good practice:** State ROWS UNBOUNDED PRECEDING explicitly.

## 11 · ABC classification of articles, 2025

**Level** Intermediate · **File** [`11_abc-classification.sql`](11_abc-classification.sql)

Rank articles into 80/15/5 classes.

```sql
WITH r AS (
  SELECT item_no, SUM(amount) AS revenue FROM sales
  WHERE posting_date >= DATE '2025-01-01' AND posting_date < DATE '2026-01-01' GROUP BY item_no),
c AS (SELECT item_no, revenue, SUM(revenue) OVER (ORDER BY revenue DESC, item_no) - revenue AS before_me, SUM(revenue) OVER () AS total FROM r)
SELECT CASE WHEN before_me < 0.80 * total THEN 'A' WHEN before_me < 0.95 * total THEN 'B' ELSE 'C' END AS abc_class,
       COUNT(*) AS articles, ROUND(SUM(revenue), 2) AS revenue, ROUND(100.0 * SUM(revenue) / MAX(total), 2) AS share_pct
FROM c GROUP BY 1 ORDER BY 1;
```

**Result**

| abc_class | articles | revenue | share_pct |
|---|---|---|---|
| A | 60 | 12,241,578.81 | 80.54 |
| B | 26 | 2,223,233.90 | 14.63 |
| C | 15 | 735,189.23 | 4.84 |

- **Common mistake:** Testing the running total after adding the row pushes the article that crosses 80 % into class B.
- **Good practice:** Test the cumulative value before the current row.

## 12 · Three-month rolling revenue

**Level** Intermediate · **File** [`12_rolling-3-months.sql`](12_rolling-3-months.sql)

Smooth a seasonal series.

```sql
WITH m AS (SELECT DATE_TRUNC('month', posting_date) AS month_start, SUM(amount) AS revenue FROM sales GROUP BY 1)
SELECT CAST(month_start AS DATE) AS month_start, ROUND(revenue, 0) AS revenue,
       CASE WHEN COUNT(*) OVER w = 3 THEN ROUND(AVG(revenue) OVER w, 0) END AS avg_3m
FROM m WINDOW w AS (ORDER BY month_start ROWS BETWEEN 2 PRECEDING AND CURRENT ROW)
ORDER BY month_start DESC LIMIT 6;
```

**Result**

| month_start | revenue | avg_3m |
|---|---|---|
| 2026-10-01 | 819,472.00 | 1,175,955.00 |
| 2026-09-01 | 1,538,397.00 | 1,240,655.00 |
| 2026-08-01 | 1,169,996.00 | 1,188,328.00 |
| 2026-07-01 | 1,013,572.00 | 1,195,811.00 |
| 2026-06-01 | 1,381,416.00 | 1,201,248.00 |
| 2026-05-01 | 1,192,446.00 | 1,263,363.00 |

- **Common mistake:** The latest month is incomplete (21 October) and drags the average down.
- **Good practice:** Return NULL until the window is full.

## 13 · Longest gap between purchases per customer

**Level** Advanced · **File** [`13_customer-gap.sql`](13_customer-gap.sql)

Detect irregular buyers with LAG.

```sql
WITH d AS (SELECT DISTINCT customer_id, posting_date FROM sales),
g AS (SELECT customer_id, posting_date, posting_date - LAG(posting_date) OVER (PARTITION BY customer_id ORDER BY posting_date) AS gap_days FROM d)
SELECT c.customer_name, c.segment, MAX(g.gap_days) AS longest_gap_days, MAX(g.posting_date) AS last_purchase
FROM g JOIN customer c ON c.customer_id = g.customer_id
GROUP BY c.customer_name, c.segment ORDER BY longest_gap_days DESC LIMIT 5;
```

**Result**

| customer_name | segment | longest_gap_days | last_purchase |
|---|---|---|---|
| Sahel Santé Import | EXPORT | 102 | 2026-10-20 |
| Pharmacie Mistral | A DETERMINER | 99 | 2026-10-16 |
| Iberia Farma Export | EXPORT | 97 | 2026-09-23 |
| Centre Hospitalier de la Côte | HOPITAUX | 90 | 2026-10-10 |
| Baltic Pharma Supply | EXPORT | 90 | 2026-09-25 |

- **Common mistake:** Several invoices on one day create zero-day gaps.
- **Good practice:** Deduplicate to customer-day before using LAG.

## 14 · New, lost and retained customers, 2025 to 2026

**Level** Advanced · **File** [`14_new-lost-retained.sql`](14_new-lost-retained.sql)

Explain a change in customer count. Same 1 January to 21 October window.

```sql
WITH a AS (SELECT DISTINCT customer_id FROM sales WHERE posting_date BETWEEN DATE '2025-01-01' AND DATE '2025-10-21'),
b AS (SELECT DISTINCT customer_id FROM sales WHERE posting_date BETWEEN DATE '2026-01-01' AND DATE '2026-10-21')
SELECT CASE WHEN a.customer_id IS NULL THEN 'new' WHEN b.customer_id IS NULL THEN 'lost' ELSE 'retained' END AS status, COUNT(*) AS customers
FROM a FULL OUTER JOIN b ON a.customer_id = b.customer_id GROUP BY 1 ORDER BY 1;
```

**Result**

| status | customers |
|---|---|
| lost | 2 |
| retained | 67 |

- **Common mistake:** Comparing a full year with a partial year overstates losses.
- **Good practice:** Check: retained + lost = customers in the first period.

## 15 · Price and volume effects by product line

**Level** Advanced · **File** [`15_price-volume-effect.sql`](15_price-volume-effect.sql)

Split the YTD revenue change into volume and price/mix.

```sql
WITH y AS (
  SELECT a.item_no, a.product_line,
         SUM(CASE WHEN s.posting_date BETWEEN DATE '2025-01-01' AND DATE '2025-10-21' THEN s.amount ELSE 0 END) AS r0,
         SUM(CASE WHEN s.posting_date BETWEEN DATE '2025-01-01' AND DATE '2025-10-21' THEN s.qty ELSE 0 END) AS q0,
         SUM(CASE WHEN s.posting_date BETWEEN DATE '2026-01-01' AND DATE '2026-10-21' THEN s.amount ELSE 0 END) AS r1,
         SUM(CASE WHEN s.posting_date BETWEEN DATE '2026-01-01' AND DATE '2026-10-21' THEN s.qty ELSE 0 END) AS q1
  FROM sales s JOIN article a ON a.item_no = s.item_no GROUP BY a.item_no, a.product_line)
SELECT product_line, ROUND(SUM(r1 - r0), 0) AS revenue_change,
       ROUND(SUM(CASE WHEN q0 > 0 THEN (q1 - q0) * r0 / q0 ELSE 0 END), 0) AS volume_effect,
       ROUND(SUM(CASE WHEN q0 > 0 THEN r1 - q1 * r0 / q0 ELSE r1 END), 0) AS price_mix_effect
FROM y GROUP BY product_line ORDER BY revenue_change DESC;
```

**Result**

| product_line | revenue_change | volume_effect | price_mix_effect |
|---|---|---|---|
| Médicaments de marque | 347,479.00 | 86,586.00 | 260,893.00 |
| Dispositifs médicaux | 164,210.00 | 3,238.00 | 160,972.00 |
| Médicaments génériques | 129,843.00 | -241,853.00 | 371,696.00 |
| Gamme hospitalière | 100,044.00 | -39,827.00 | 139,870.00 |
| Parapharmacie et dermo-cosmétique | -37,267.00 | -246,409.00 | 209,142.00 |

- **Common mistake:** Computing the effect on aggregated averages hides the mix inside the family.
- **Good practice:** Compute at article level, then sum. The two effects must add up to the change.

## 16 · Receivables aging

**Level** Intermediate · **File** [`16_receivables-aging.sql`](16_receivables-aging.sql)

Bucket open invoices by days overdue at 21 October 2026.

```sql
SELECT CASE WHEN due_date >= DATE '2026-10-21' THEN '0. not due'
            WHEN DATE '2026-10-21' - due_date <= 30 THEN '1. 1-30 days'
            WHEN DATE '2026-10-21' - due_date <= 90 THEN '2. 31-90 days' ELSE '3. over 90 days' END AS bucket,
       COUNT(*) AS invoices, ROUND(SUM(amount), 2) AS amount
FROM receivable GROUP BY 1 ORDER BY 1;
```

**Result**

| bucket | invoices | amount |
|---|---|---|
| 0. not due | 428 | 2,407,473.14 |
| 1. 1-30 days | 126 | 640,640.16 |
| 2. 31-90 days | 24 | 150,479.11 |
| 3. over 90 days | 8 | 16,468.31 |

- **Common mistake:** Using the posting date instead of the due date.
- **Good practice:** Agree the reference date with Finance and print it on the report.

## 17 · Stock without movement for six months or more

**Level** Intermediate · **File** [`17_dormant-stock.sql`](17_dormant-stock.sql)

List articles that tie up cash.

```sql
SELECT a.item_no, a.item_name, MAX(t.posting_date) AS last_movement, SUM(t.qty) AS units
FROM stock t JOIN article a ON a.item_no = t.item_no
GROUP BY a.item_no, a.item_name HAVING MAX(t.posting_date) <= DATE '2026-04-30' ORDER BY last_movement;
```

**Result**

| item_no | item_name | last_movement | units |
|---|---|---|---|
| ART-0072 | Fer + vitamine C | 2024-08-08 | 892 |
| ART-0039 | Dompéridone 10 mg – Bte 30 | 2024-11-05 | 9312 |
| ART-0061 | Gel nettoyant peau grasse | 2025-01-13 | 2776 |
| ART-0017 | Métronidazole 500 mg – Bte 30 | 2025-03-10 | 2059 |
| ART-0057 | Sumatriptan 50 mg – Bte 20 | 2025-06-30 | 2631 |
| ART-0023 | Atorvastatine 20 mg – Bte 20 | 2025-09-13 | 5566 |

*9 rows, first 6 shown.*

- **Common mistake:** Filtering old rows in WHERE keeps articles that also moved yesterday.
- **Good practice:** Test the latest movement in HAVING, after aggregation.

## 18 · Articles bought together

**Level** Advanced · **File** [`18_basket-pairs.sql`](18_basket-pairs.sql)

Count article pairs on the same invoice, 2026.

```sql
WITH b AS (SELECT DISTINCT document_no, item_no FROM sales WHERE document_no LIKE 'FV26%')
SELECT x.item_no AS item_a, y.item_no AS item_b, COUNT(*) AS invoices
FROM b x JOIN b y ON x.document_no = y.document_no AND x.item_no < y.item_no
GROUP BY x.item_no, y.item_no ORDER BY invoices DESC, item_a, item_b LIMIT 5;
```

**Result**

| item_a | item_b | invoices |
|---|---|---|
| ART-0010 | ART-0092 | 119 |
| ART-0092 | ART-0099 | 113 |
| ART-0010 | ART-0059 | 107 |
| ART-0092 | ART-0100 | 106 |
| ART-0010 | ART-0067 | 105 |

- **Common mistake:** Using <> instead of < counts every pair twice.
- **Good practice:** Report support against all invoices before drawing conclusions.
