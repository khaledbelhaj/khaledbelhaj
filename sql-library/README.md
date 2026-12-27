# SQL library · 30 tested queries

Queries for analysts who feed Power BI. They answer business questions on the [Medivia](../portfolios/medivia-analytics/README.md) synthetic data set: 94,894 sales lines, 70 customers, 104 articles.

## Run them in two minutes

```bash
pip install duckdb
python tools/run_sql.py                      # runs all queries
python tools/run_sql.py 11_abc               # runs one query
```

Run from the repository root. No server is needed.

## Validation

Each query was executed with DuckDB and its result pasted next to the code. Yearly totals are also the control values used by the [DAX library](../dax-library/README.md).

## Moving to SQL Server

The logic is portable, a few functions are not. These queries were **not** executed on SQL Server.

| Here | T-SQL |
|---|---|
| `EXTRACT(YEAR FROM d)` | `YEAR(d)` |
| `DATE_TRUNC('month', d)` | `DATETRUNC(month, d)` (SQL Server 2022) or `DATEFROMPARTS(YEAR(d), MONTH(d), 1)` |
| `d1 - d2` on dates | `DATEDIFF(day, d2, d1)` |
| `DATE '2026-01-01'` | `'20260101'` |
| `LIMIT 10` | `TOP (10)` |
| `GROUP BY 1` | repeat the expression |
| `WITH RECURSIVE` | `WITH` + `OPTION (MAXRECURSION 0)` |

### [Fundamentals](fundamentals/README.md)

| # | Query | Level |
|---|---|---|
| 01 | [Net revenue, cost and gross margin by year](fundamentals/01_revenue-by-year.sql) | Beginner |
| 02 | [Invoices versus credit notes](fundamentals/02_invoices-vs-credit-notes.sql) | Beginner |
| 03 | [Revenue share by customer segment, 2025](fundamentals/03_revenue-by-segment.sql) | Beginner |
| 04 | [Customers with no purchase in 2026](fundamentals/04_customers-without-sales.sql) | Beginner |
| 05 | [Average invoice value by segment](fundamentals/05_average-basket.sql) | Beginner |
| 06 | [Articles by average selling price band](fundamentals/06_price-bands.sql) | Beginner |
| 07 | [Referential integrity check](fundamentals/07_orphan-check.sql) | Beginner |
| 08 | [Remaining stock by warehouse](fundamentals/08_stock-by-depot.sql) | Beginner |

### [Advanced analytics](advanced/README.md)

| # | Query | Level |
|---|---|---|
| 09 | [Like-for-like year to date](advanced/09_ytd-vs-prior-year.sql) | Intermediate |
| 10 | [Top 10 customers and cumulative share, 2026](advanced/10_top-customers-share.sql) | Intermediate |
| 11 | [ABC classification of articles, 2025](advanced/11_abc-classification.sql) | Intermediate |
| 12 | [Three-month rolling revenue](advanced/12_rolling-3-months.sql) | Intermediate |
| 13 | [Longest gap between purchases per customer](advanced/13_customer-gap.sql) | Advanced |
| 14 | [New, lost and retained customers, 2025 to 2026](advanced/14_new-lost-retained.sql) | Advanced |
| 15 | [Price and volume effects by product line](advanced/15_price-volume-effect.sql) | Advanced |
| 16 | [Receivables aging](advanced/16_receivables-aging.sql) | Intermediate |
| 17 | [Stock without movement for six months or more](advanced/17_dormant-stock.sql) | Intermediate |
| 18 | [Articles bought together](advanced/18_basket-pairs.sql) | Advanced |

### [Data warehouse](data-warehouse/README.md)

| # | Query | Level |
|---|---|---|
| 19 | [Generate a date dimension](data-warehouse/19_dim-date.sql) | Beginner |
| 20 | [Prove the grain of the fact table](data-warehouse/20_star-grain-test.sql) | Intermediate |
| 21 | [Monthly aggregate table](data-warehouse/21_monthly-snapshot.sql) | Intermediate |
| 22 | [Slowly changing dimension, type 2](data-warehouse/22_scd2-merge.sql) | Advanced |
| 23 | [Replace missing attributes with an explicit member](data-warehouse/23_unknown-member.sql) | Intermediate |
| 24 | [Incremental load window](data-warehouse/24_incremental-window.sql) | Intermediate |
| 25 | [Reconcile detail and aggregate by month](data-warehouse/25_reconciliation-hash.sql) | Advanced |

### [Performance](performance/README.md)

| # | Query | Level |
|---|---|---|
| 26 | [Sargable date filter](performance/26_sargable-filter.sql) | Intermediate |
| 27 | [Aggregate before joining](performance/27_aggregate-before-join.sql) | Intermediate |
| 28 | [EXISTS instead of JOIN + DISTINCT](performance/28_exists-vs-distinct.sql) | Intermediate |
| 29 | [Several KPIs in one pass](performance/29_single-pass-kpis.sql) | Intermediate |
| 30 | [Best article per product line](performance/30_top-n-per-group.sql) | Advanced |

[Back to profile](../README.md)
