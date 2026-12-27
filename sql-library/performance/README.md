# SQL · Performance

Run [`00_setup.sql`](../00_setup.sql) first. Every result below was produced by executing the file on the Medivia synthetic data.

[SQL library](../README.md)

## 26 · Sargable date filter

**Level** Intermediate · **File** [`26_sargable-filter.sql`](26_sargable-filter.sql)

Same answer, but an index or partition can be used.

```sql
-- Avoid: WHERE EXTRACT(YEAR FROM posting_date) = 2025 AND EXTRACT(MONTH FROM posting_date) = 3
SELECT COUNT(*) AS lines, ROUND(SUM(amount), 2) AS revenue FROM sales
WHERE posting_date >= DATE '2025-03-01' AND posting_date < DATE '2025-04-01';
```

**Result**

| lines | revenue |
|---|---|
| 2346 | 1,427,980.91 |

- **Common mistake:** Wrapping the column in a function forces a full scan.
- **Good practice:** Transform the constant, not the column.

## 27 · Aggregate before joining

**Level** Intermediate · **File** [`27_aggregate-before-join.sql`](27_aggregate-before-join.sql)

Shrink the fact before it meets the dimension.

```sql
WITH s AS (SELECT item_no, SUM(amount) AS revenue FROM sales GROUP BY item_no)
SELECT a.family, ROUND(SUM(s.revenue), 2) AS revenue
FROM s JOIN article a ON a.item_no = s.item_no GROUP BY a.family ORDER BY revenue DESC LIMIT 5;
```

**Result**

| family | revenue |
|---|---|
| Diagnostic et autotests | 6,246,518.72 |
| Anti-infectieux | 5,543,373.39 |
| Dermo-cosmétique | 5,302,266.08 |
| Consommables bloc | 5,204,645.66 |
| Diabète et métabolisme | 4,660,024.18 |

- **Common mistake:** Joining wide text columns first makes the engine carry them on every fact row.
- **Good practice:** Compare the two execution plans before and after.

## 28 · EXISTS instead of JOIN + DISTINCT

**Level** Intermediate · **File** [`28_exists-vs-distinct.sql`](28_exists-vs-distinct.sql)

Stop at the first match.

```sql
SELECT COUNT(*) AS customers_with_overdue FROM customer c
WHERE EXISTS (SELECT 1 FROM receivable r WHERE r.customer_id = c.customer_id AND r.due_date < DATE '2026-10-21');
```

**Result**

| customers_with_overdue |
|---|
| 44 |

- **Common mistake:** DISTINCT often hides a fan-out that should be fixed.
- **Good practice:** Ask why duplicates appear before removing them.

## 29 · Several KPIs in one pass

**Level** Intermediate · **File** [`29_single-pass-kpis.sql`](29_single-pass-kpis.sql)

Replace four scans with conditional aggregation.

```sql
SELECT ROUND(SUM(CASE WHEN posting_date >= DATE '2026-10-01' THEN amount ELSE 0 END), 2) AS revenue_mtd,
       ROUND(SUM(CASE WHEN posting_date >= DATE '2026-01-01' THEN amount ELSE 0 END), 2) AS revenue_ytd,
       COUNT(DISTINCT CASE WHEN posting_date >= DATE '2026-01-01' THEN customer_id END) AS customers_ytd,
       ROUND(SUM(amount), 2) AS revenue_all FROM sales;
```

**Result**

| revenue_mtd | revenue_ytd | customers_ytd | revenue_all |
|---|---|---|---|
| 819,471.93 | 12,416,576.27 | 67 | 56,591,348.79 |

- **Common mistake:** Omitting ELSE inside COUNT is intended; adding ELSE 0 there would count an extra value.
- **Good practice:** Useful for card visuals in DirectQuery.

## 30 · Best article per product line

**Level** Advanced · **File** [`30_top-n-per-group.sql`](30_top-n-per-group.sql)

Top N per group without a correlated subquery.

```sql
WITH r AS (
  SELECT a.product_line, a.item_name, SUM(s.amount) AS revenue,
         ROW_NUMBER() OVER (PARTITION BY a.product_line ORDER BY SUM(s.amount) DESC) AS rn
  FROM sales s JOIN article a ON a.item_no = s.item_no
  WHERE s.posting_date >= DATE '2026-01-01' GROUP BY a.product_line, a.item_name)
SELECT product_line, item_name, ROUND(revenue, 2) AS revenue FROM r WHERE rn = 1 ORDER BY revenue DESC;
```

**Result**

| product_line | item_name | revenue |
|---|---|---|
| Médicaments de marque | Budésonide/formotérol inhalateur | 524,261.67 |
| Dispositifs médicaux | Lecteur de glycémie | 409,378.97 |
| Parapharmacie et dermo-cosmétique | Crème hydratante visage 50 ml | 405,430.22 |
| Gamme hospitalière | Seringue 10 ml x100 | 317,650.29 |
| Médicaments génériques | Amoxicilline 500 mg – Bte 14 | 312,164.38 |

- **Common mistake:** RANK returns several rows on ties; ROW_NUMBER picks one arbitrarily.
- **Good practice:** Add a deterministic tie-breaker in production.
