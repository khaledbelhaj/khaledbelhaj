-- Revenue share by customer segment, 2025
-- Objective: Join a fact to a dimension and compute a share of total.
-- Level: Beginner | Prerequisite: ../00_setup.sql
-- Common mistake: Filtering with YEAR(posting_date) = 2025 prevents index seeks on large tables.
-- Good practice: Use half-open date ranges: >= start and < next start.
SELECT c.segment, ROUND(SUM(s.amount), 2) AS revenue,
       ROUND(100.0 * SUM(s.amount) / SUM(SUM(s.amount)) OVER (), 2) AS share_pct
FROM sales s JOIN customer c ON c.customer_id = s.customer_id
WHERE s.posting_date >= DATE '2025-01-01' AND s.posting_date < DATE '2026-01-01'
GROUP BY c.segment ORDER BY revenue DESC;
