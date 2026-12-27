-- Longest gap between purchases per customer
-- Objective: Detect irregular buyers with LAG.
-- Level: Advanced | Prerequisite: ../00_setup.sql
-- Common mistake: Several invoices on one day create zero-day gaps.
-- Good practice: Deduplicate to customer-day before using LAG.
WITH d AS (SELECT DISTINCT customer_id, posting_date FROM sales),
g AS (SELECT customer_id, posting_date, posting_date - LAG(posting_date) OVER (PARTITION BY customer_id ORDER BY posting_date) AS gap_days FROM d)
SELECT c.customer_name, c.segment, MAX(g.gap_days) AS longest_gap_days, MAX(g.posting_date) AS last_purchase
FROM g JOIN customer c ON c.customer_id = g.customer_id
GROUP BY c.customer_name, c.segment ORDER BY longest_gap_days DESC LIMIT 5;
