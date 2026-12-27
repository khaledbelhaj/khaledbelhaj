-- Best article per product line
-- Objective: Top N per group without a correlated subquery.
-- Level: Advanced | Prerequisite: ../00_setup.sql
-- Common mistake: RANK returns several rows on ties; ROW_NUMBER picks one arbitrarily.
-- Good practice: Add a deterministic tie-breaker in production.
WITH r AS (
  SELECT a.product_line, a.item_name, SUM(s.amount) AS revenue,
         ROW_NUMBER() OVER (PARTITION BY a.product_line ORDER BY SUM(s.amount) DESC) AS rn
  FROM sales s JOIN article a ON a.item_no = s.item_no
  WHERE s.posting_date >= DATE '2026-01-01' GROUP BY a.product_line, a.item_name)
SELECT product_line, item_name, ROUND(revenue, 2) AS revenue FROM r WHERE rn = 1 ORDER BY revenue DESC;
