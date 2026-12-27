# SQL · Fundamentals

Run [`00_setup.sql`](../00_setup.sql) first. Every result below was produced by executing the file on the Medivia synthetic data.

[SQL library](../README.md)

## 01 · Net revenue, cost and gross margin by year

**Level** Beginner · **File** [`01_revenue-by-year.sql`](01_revenue-by-year.sql)

Control totals that every other report must reconcile to.

```sql
SELECT EXTRACT(YEAR FROM posting_date) AS sales_year, ROUND(SUM(amount), 2) AS revenue,
       ROUND(SUM(amount - cost), 2) AS gross_margin, ROUND(100.0 * SUM(amount - cost) / SUM(amount), 2) AS margin_pct
FROM sales GROUP BY EXTRACT(YEAR FROM posting_date) ORDER BY sales_year;
```

**Result**

| sales_year | revenue | gross_margin | margin_pct |
|---|---|---|---|
| 2023 | 14,319,154.52 | 3,427,792.44 | 23.94 |
| 2024 | 14,655,616.06 | 3,525,485.65 | 24.06 |
| 2025 | 15,200,001.94 | 3,594,204.80 | 23.65 |
| 2026 | 12,416,576.27 | 3,239,053.16 | 26.09 |

- **Common mistake:** Averaging line-level margin rates instead of dividing the two sums.
- **Good practice:** Keep these four rows as the reconciliation baseline for DAX.

## 02 · Invoices versus credit notes

**Level** Beginner · **File** [`02_invoices-vs-credit-notes.sql`](02_invoices-vs-credit-notes.sql)

Separate commercial activity (FV) from corrections (AV).

```sql
SELECT LEFT(document_no, 2) AS doc_type, COUNT(DISTINCT document_no) AS documents, ROUND(SUM(amount), 2) AS amount
FROM sales GROUP BY LEFT(document_no, 2) ORDER BY doc_type;
```

**Result**

| doc_type | documents | amount |
|---|---|---|
| AV | 111 | -61,925.85 |
| FV | 13645 | 56,653,274.64 |

- **Common mistake:** COUNT(*) counts invoice lines, not invoices.
- **Good practice:** Decide and document whether credit notes reduce revenue. Here they do.

## 03 · Revenue share by customer segment, 2025

**Level** Beginner · **File** [`03_revenue-by-segment.sql`](03_revenue-by-segment.sql)

Join a fact to a dimension and compute a share of total.

```sql
SELECT c.segment, ROUND(SUM(s.amount), 2) AS revenue,
       ROUND(100.0 * SUM(s.amount) / SUM(SUM(s.amount)) OVER (), 2) AS share_pct
FROM sales s JOIN customer c ON c.customer_id = s.customer_id
WHERE s.posting_date >= DATE '2025-01-01' AND s.posting_date < DATE '2026-01-01'
GROUP BY c.segment ORDER BY revenue DESC;
```

**Result**

| segment | revenue | share_pct |
|---|---|---|
| OFFICINES | 4,493,760.17 | 29.56 |
| GROSSISTE | 4,490,284.19 | 29.54 |
| CENTRALE | 2,203,884.46 | 14.50 |
| HOPITAUX | 1,911,613.69 | 12.58 |
| CLINIQUES | 1,162,879.10 | 7.65 |
| EXPORT | 905,042.88 | 5.95 |

*7 rows, first 6 shown.*

- **Common mistake:** Filtering with YEAR(posting_date) = 2025 prevents index seeks on large tables.
- **Good practice:** Use half-open date ranges: >= start and < next start.

## 04 · Customers with no purchase in 2026

**Level** Beginner · **File** [`04_customers-without-sales.sql`](04_customers-without-sales.sql)

Find lapsed accounts with an anti-join.

```sql
SELECT c.customer_id, c.customer_name, c.segment FROM customer c
WHERE NOT EXISTS (SELECT 1 FROM sales s WHERE s.customer_id = c.customer_id AND s.posting_date >= DATE '2026-01-01')
ORDER BY c.customer_id;
```

**Result**

| customer_id | customer_name | segment |
|---|---|---|
| PH-008/O | Pharmacie de la Paix | OFFICINES |
| PH-009/O | Pharmacie des Tilleuls | OFFICINES |
| PH-017/O | Pharmacie du Moulin | OFFICINES |

- **Common mistake:** NOT IN returns no rows when the subquery contains a NULL.
- **Good practice:** Prefer NOT EXISTS for anti-joins.

## 05 · Average invoice value by segment

**Level** Beginner · **File** [`05_average-basket.sql`](05_average-basket.sql)

Compute a ratio at the right grain.

```sql
SELECT c.segment, COUNT(DISTINCT s.document_no) AS invoices,
       ROUND(SUM(s.amount) / COUNT(DISTINCT s.document_no), 2) AS avg_invoice
FROM sales s JOIN customer c ON c.customer_id = s.customer_id
WHERE s.document_no LIKE 'FV%' GROUP BY c.segment ORDER BY avg_invoice DESC;
```

**Result**

| segment | invoices | avg_invoice |
|---|---|---|
| CENTRALE | 286 | 26,937.83 |
| EXPORT | 322 | 13,092.00 |
| HOPITAUX | 1024 | 7,084.19 |
| GROSSISTE | 2603 | 6,292.74 |
| CLINIQUES | 1300 | 3,013.43 |
| OFFICINES | 7930 | 2,147.61 |

*7 rows, first 6 shown.*

- **Common mistake:** AVG(amount) gives the average line, not the average invoice.
- **Good practice:** Name the grain in the column alias.

## 06 · Articles by average selling price band

**Level** Beginner · **File** [`06_price-bands.sql`](06_price-bands.sql)

Bucket a measure with CASE.

```sql
WITH p AS (SELECT item_no, SUM(amount) / NULLIF(SUM(qty), 0) AS avg_price FROM sales GROUP BY item_no)
SELECT CASE WHEN avg_price < 5 THEN '1. under 5' WHEN avg_price < 10 THEN '2. 5 to 10'
            WHEN avg_price < 20 THEN '3. 10 to 20' ELSE '4. 20 and over' END AS price_band, COUNT(*) AS articles
FROM p GROUP BY 1 ORDER BY 1;
```

**Result**

| price_band | articles |
|---|---|
| 1. under 5 | 48 |
| 2. 5 to 10 | 36 |
| 3. 10 to 20 | 12 |
| 4. 20 and over | 8 |

- **Common mistake:** Overlapping CASE conditions: the first match wins.
- **Good practice:** Prefix labels with a sort key, or keep a sort column.

## 07 · Referential integrity check

**Level** Beginner · **File** [`07_orphan-check.sql`](07_orphan-check.sql)

Prove that no sale points to a missing dimension row.

```sql
SELECT 'sales without article' AS check_name, COUNT(*) AS bad_rows FROM sales s LEFT JOIN article a ON a.item_no = s.item_no WHERE a.item_no IS NULL
UNION ALL
SELECT 'sales without customer', COUNT(*) FROM sales s LEFT JOIN customer c ON c.customer_id = s.customer_id WHERE c.customer_id IS NULL
UNION ALL
SELECT 'receivables without customer', COUNT(*) FROM receivable r LEFT JOIN customer c ON c.customer_id = r.customer_id WHERE c.customer_id IS NULL;
```

**Result**

| check_name | bad_rows |
|---|---|
| sales without article | 0 |
| sales without customer | 0 |
| receivables without customer | 0 |

- **Common mistake:** An INNER JOIN silently hides the orphans you are looking for.
- **Good practice:** Run it before every model refresh. Expected: zero everywhere.

## 08 · Remaining stock by warehouse

**Level** Beginner · **File** [`08_stock-by-depot.sql`](08_stock-by-depot.sql)

Aggregate a second fact table without mixing it with sales.

```sql
SELECT location_code, SUM(qty) AS units, COUNT(DISTINCT item_no) AS articles
FROM stock WHERE qty > 0 GROUP BY location_code ORDER BY units DESC;
```

**Result**

| location_code | units | articles |
|---|---|---|
| DEP-SUD | 224700 | 39 |
| DEP-CENT | 177098 | 36 |
| DEP-NORD | 131882 | 29 |

- **Common mistake:** Joining stock to sales on item_no multiplies rows (fan-out).
- **Good practice:** Aggregate each fact first, then join the results.
