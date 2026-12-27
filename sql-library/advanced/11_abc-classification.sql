-- ABC classification of articles, 2025
-- Objective: Rank articles into 80/15/5 classes.
-- Level: Intermediate | Prerequisite: ../00_setup.sql
-- Common mistake: Testing the running total after adding the row pushes the article that crosses 80 % into class B.
-- Good practice: Test the cumulative value before the current row.
WITH r AS (
  SELECT item_no, SUM(amount) AS revenue FROM sales
  WHERE posting_date >= DATE '2025-01-01' AND posting_date < DATE '2026-01-01' GROUP BY item_no),
c AS (SELECT item_no, revenue, SUM(revenue) OVER (ORDER BY revenue DESC, item_no) - revenue AS before_me, SUM(revenue) OVER () AS total FROM r)
SELECT CASE WHEN before_me < 0.80 * total THEN 'A' WHEN before_me < 0.95 * total THEN 'B' ELSE 'C' END AS abc_class,
       COUNT(*) AS articles, ROUND(SUM(revenue), 2) AS revenue, ROUND(100.0 * SUM(revenue) / MAX(total), 2) AS share_pct
FROM c GROUP BY 1 ORDER BY 1;
