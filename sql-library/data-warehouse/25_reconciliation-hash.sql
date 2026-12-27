-- Reconcile detail and aggregate by month
-- Objective: Flag any month where two layers disagree.
-- Level: Advanced | Prerequisite: ../00_setup.sql
-- Common mistake: Strict equality on floating point values raises false alarms.
-- Good practice: Use a tolerance, or store money as DECIMAL.
WITH d AS (SELECT DATE_TRUNC('month', posting_date) AS m, SUM(amount) AS v FROM sales GROUP BY 1),
a AS (SELECT DATE_TRUNC('month', posting_date) AS m, SUM(v) AS v FROM (SELECT posting_date, document_no, SUM(amount) AS v FROM sales GROUP BY 1, 2) t GROUP BY 1)
SELECT COUNT(*) AS months_checked, SUM(CASE WHEN ABS(d.v - a.v) > 0.01 THEN 1 ELSE 0 END) AS months_in_error
FROM d JOIN a ON a.m = d.m;
