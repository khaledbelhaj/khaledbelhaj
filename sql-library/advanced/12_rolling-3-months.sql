-- Three-month rolling revenue
-- Objective: Smooth a seasonal series.
-- Level: Intermediate | Prerequisite: ../00_setup.sql
-- Common mistake: The latest month is incomplete (21 October) and drags the average down.
-- Good practice: Return NULL until the window is full.
WITH m AS (SELECT DATE_TRUNC('month', posting_date) AS month_start, SUM(amount) AS revenue FROM sales GROUP BY 1)
SELECT CAST(month_start AS DATE) AS month_start, ROUND(revenue, 0) AS revenue,
       CASE WHEN COUNT(*) OVER w = 3 THEN ROUND(AVG(revenue) OVER w, 0) END AS avg_3m
FROM m WINDOW w AS (ORDER BY month_start ROWS BETWEEN 2 PRECEDING AND CURRENT ROW)
ORDER BY month_start DESC LIMIT 6;
