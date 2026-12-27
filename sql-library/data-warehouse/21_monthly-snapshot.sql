-- Monthly aggregate table
-- Objective: Reduce volume for trend pages.
-- Level: Intermediate | Prerequisite: ../00_setup.sql
-- Common mistake: Storing distinct counts in an aggregate: they cannot be summed later.
-- Good practice: Always reconcile the aggregate to the detail.
WITH agg AS (
  SELECT CAST(DATE_TRUNC('month', posting_date) AS DATE) AS month_start, item_no, customer_id,
         SUM(amount) AS amount, SUM(cost) AS cost, SUM(qty) AS qty
  FROM sales GROUP BY 1, 2, 3)
SELECT COUNT(*) AS agg_rows, (SELECT COUNT(*) FROM sales) AS detail_rows,
       ROUND(SUM(amount), 2) AS agg_revenue, (SELECT ROUND(SUM(amount), 2) FROM sales) AS detail_revenue FROM agg;
