-- Net revenue, cost and gross margin by year
-- Objective: Control totals that every other report must reconcile to.
-- Level: Beginner | Prerequisite: ../00_setup.sql
-- Common mistake: Averaging line-level margin rates instead of dividing the two sums.
-- Good practice: Keep these four rows as the reconciliation baseline for DAX.
SELECT EXTRACT(YEAR FROM posting_date) AS sales_year, ROUND(SUM(amount), 2) AS revenue,
       ROUND(SUM(amount - cost), 2) AS gross_margin, ROUND(100.0 * SUM(amount - cost) / SUM(amount), 2) AS margin_pct
FROM sales GROUP BY EXTRACT(YEAR FROM posting_date) ORDER BY sales_year;
