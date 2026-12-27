# SQL · Data warehouse

Run [`00_setup.sql`](../00_setup.sql) first. Every result below was produced by executing the file on the Medivia synthetic data.

[SQL library](../README.md)

## 19 · Generate a date dimension

**Level** Beginner · **File** [`19_dim-date.sql`](19_dim-date.sql)

Build a complete calendar without gaps.

```sql
WITH RECURSIVE d AS (SELECT DATE '2023-01-01' AS dt UNION ALL SELECT CAST(dt + INTERVAL 1 DAY AS DATE) FROM d WHERE dt < DATE '2026-12-31')
SELECT COUNT(*) AS days, MIN(dt) AS first_day, MAX(dt) AS last_day, COUNT(DISTINCT EXTRACT(YEAR FROM dt)) AS years FROM d;
```

**Result**

| days | first_day | last_day | years |
|---|---|---|---|
| 1461 | 2023-01-01 | 2026-12-31 | 4 |

- **Common mistake:** Taking dates from the fact table leaves holes on days without sales.
- **Good practice:** Cover full years. T-SQL needs OPTION (MAXRECURSION 0).

## 20 · Prove the grain of the fact table

**Level** Intermediate · **File** [`20_star-grain-test.sql`](20_star-grain-test.sql)

Check that the declared key is unique.

```sql
SELECT COUNT(*) AS row_count, COUNT(DISTINCT entry_no) AS distinct_keys,
       COUNT(*) - COUNT(DISTINCT entry_no) AS duplicates FROM sales;
```

**Result**

| row_count | distinct_keys | duplicates |
|---|---|---|
| 94894 | 94894 | 0 |

- **Common mistake:** Assuming document number + article is unique.
- **Good practice:** Declare the grain in one sentence, then test it.

## 21 · Monthly aggregate table

**Level** Intermediate · **File** [`21_monthly-snapshot.sql`](21_monthly-snapshot.sql)

Reduce volume for trend pages.

```sql
WITH agg AS (
  SELECT CAST(DATE_TRUNC('month', posting_date) AS DATE) AS month_start, item_no, customer_id,
         SUM(amount) AS amount, SUM(cost) AS cost, SUM(qty) AS qty
  FROM sales GROUP BY 1, 2, 3)
SELECT COUNT(*) AS agg_rows, (SELECT COUNT(*) FROM sales) AS detail_rows,
       ROUND(SUM(amount), 2) AS agg_revenue, (SELECT ROUND(SUM(amount), 2) FROM sales) AS detail_revenue FROM agg;
```

**Result**

| agg_rows | detail_rows | agg_revenue | detail_revenue |
|---|---|---|---|
| 70613 | 94894 | 56,591,348.79 | 56,591,348.79 |

- **Common mistake:** Storing distinct counts in an aggregate: they cannot be summed later.
- **Good practice:** Always reconcile the aggregate to the detail.

## 22 · Slowly changing dimension, type 2

**Level** Advanced · **File** [`22_scd2-merge.sql`](22_scd2-merge.sql)

Keep history when a customer changes region.

```sql
WITH dim AS (SELECT * FROM (VALUES (1, 'C1', 'Nord-Est', DATE '2024-01-01', DATE '9999-12-31'), (2, 'C2', 'Sud-Est', DATE '2024-01-01', DATE '9999-12-31')) v(sk, customer_id, region, valid_from, valid_to)),
src AS (SELECT * FROM (VALUES ('C1', 'Grand Tunis'), ('C2', 'Sud-Est'), ('C3', 'Centre-Est')) v(customer_id, region)),
closed AS (
  SELECT d.sk, d.customer_id, d.region, d.valid_from,
         CASE WHEN s.region <> d.region THEN DATE '2026-06-30' ELSE d.valid_to END AS valid_to
  FROM dim d LEFT JOIN src s ON s.customer_id = d.customer_id),
added AS (
  SELECT 2 + ROW_NUMBER() OVER (ORDER BY s.customer_id) AS sk, s.customer_id, s.region, DATE '2026-07-01' AS valid_from, DATE '9999-12-31' AS valid_to
  FROM src s LEFT JOIN dim d ON d.customer_id = s.customer_id WHERE d.customer_id IS NULL OR d.region <> s.region)
SELECT * FROM closed UNION ALL SELECT * FROM added ORDER BY customer_id, valid_from;
```

**Result**

| sk | customer_id | region | valid_from | valid_to |
|---|---|---|---|---|
| 1 | C1 | Nord-Est | 2024-01-01 | 2026-06-30 |
| 3 | C1 | Grand Tunis | 2026-07-01 | 9999-12-31 |
| 2 | C2 | Sud-Est | 2024-01-01 | 9999-12-31 |
| 4 | C3 | Centre-Est | 2026-07-01 | 9999-12-31 |

- **Common mistake:** Overwriting the row (type 1) moves past sales to the new region.
- **Good practice:** Facts must store the surrogate key, not the business key.

## 23 · Replace missing attributes with an explicit member

**Level** Intermediate · **File** [`23_unknown-member.sql`](23_unknown-member.sql)

Avoid blank rows in slicers.

```sql
SELECT COALESCE(region, 'Unknown region') AS region, COUNT(*) AS customers
FROM customer GROUP BY 1 ORDER BY customers DESC, region;
```

**Result**

| region | customers |
|---|---|
| Centre-Est | 12 |
| Centre-Ouest | 10 |
| Nord-Ouest | 10 |
| Sud-Est | 10 |
| Grand Tunis | 9 |
| Nord-Est | 9 |

*8 rows, first 6 shown.*

- **Common mistake:** Hiding NULLs in the report hides a data quality problem.
- **Good practice:** Show the unknown member and give it an owner.

## 24 · Incremental load window

**Level** Intermediate · **File** [`24_incremental-window.sql`](24_incremental-window.sql)

Reload only the recent period, idempotently.

```sql
WITH w AS (SELECT MAX(posting_date) - INTERVAL 30 DAY AS from_date FROM sales)
SELECT COUNT(*) AS rows_to_reload, ROUND(100.0 * COUNT(*) / (SELECT COUNT(*) FROM sales), 2) AS pct_of_table
FROM sales, w WHERE posting_date > w.from_date;
```

**Result**

| rows_to_reload | pct_of_table |
|---|---|
| 2232 | 2.35 |

- **Common mistake:** Appending without deleting the window first creates duplicates on rerun.
- **Good practice:** Delete then insert the same window inside one transaction.

## 25 · Reconcile detail and aggregate by month

**Level** Advanced · **File** [`25_reconciliation-hash.sql`](25_reconciliation-hash.sql)

Flag any month where two layers disagree.

```sql
WITH d AS (SELECT DATE_TRUNC('month', posting_date) AS m, SUM(amount) AS v FROM sales GROUP BY 1),
a AS (SELECT DATE_TRUNC('month', posting_date) AS m, SUM(v) AS v FROM (SELECT posting_date, document_no, SUM(amount) AS v FROM sales GROUP BY 1, 2) t GROUP BY 1)
SELECT COUNT(*) AS months_checked, SUM(CASE WHEN ABS(d.v - a.v) > 0.01 THEN 1 ELSE 0 END) AS months_in_error
FROM d JOIN a ON a.m = d.m;
```

**Result**

| months_checked | months_in_error |
|---|---|
| 46 | 0 |

- **Common mistake:** Strict equality on floating point values raises false alarms.
- **Good practice:** Use a tolerance, or store money as DECIMAL.
