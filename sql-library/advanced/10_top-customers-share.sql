-- Top 10 customers and cumulative share, 2026
-- Objective: Measure concentration risk.
-- Level: Intermediate | Prerequisite: ../00_setup.sql
-- Common mistake: The default window frame is RANGE: ties are cumulated together.
-- Good practice: State ROWS UNBOUNDED PRECEDING explicitly.
WITH r AS (
  SELECT c.customer_name, SUM(s.amount) AS revenue FROM sales s JOIN customer c ON c.customer_id = s.customer_id
  WHERE s.posting_date >= DATE '2026-01-01' GROUP BY c.customer_name)
SELECT ROW_NUMBER() OVER (ORDER BY revenue DESC) AS rk, customer_name, ROUND(revenue, 2) AS revenue,
       ROUND(100.0 * SUM(revenue) OVER (ORDER BY revenue DESC ROWS UNBOUNDED PRECEDING) / SUM(revenue) OVER (), 2) AS cumulative_pct
FROM r ORDER BY rk LIMIT 10;
