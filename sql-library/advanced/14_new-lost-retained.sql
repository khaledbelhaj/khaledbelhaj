-- New, lost and retained customers, 2025 to 2026
-- Objective: Explain a change in customer count. Same 1 January to 21 October window.
-- Level: Advanced | Prerequisite: ../00_setup.sql
-- Common mistake: Comparing a full year with a partial year overstates losses.
-- Good practice: Check: retained + lost = customers in the first period.
WITH a AS (SELECT DISTINCT customer_id FROM sales WHERE posting_date BETWEEN DATE '2025-01-01' AND DATE '2025-10-21'),
b AS (SELECT DISTINCT customer_id FROM sales WHERE posting_date BETWEEN DATE '2026-01-01' AND DATE '2026-10-21')
SELECT CASE WHEN a.customer_id IS NULL THEN 'new' WHEN b.customer_id IS NULL THEN 'lost' ELSE 'retained' END AS status, COUNT(*) AS customers
FROM a FULL OUTER JOIN b ON a.customer_id = b.customer_id GROUP BY 1 ORDER BY 1;
