-- Customers with no purchase in 2026
-- Objective: Find lapsed accounts with an anti-join.
-- Level: Beginner | Prerequisite: ../00_setup.sql
-- Common mistake: NOT IN returns no rows when the subquery contains a NULL.
-- Good practice: Prefer NOT EXISTS for anti-joins.
SELECT c.customer_id, c.customer_name, c.segment FROM customer c
WHERE NOT EXISTS (SELECT 1 FROM sales s WHERE s.customer_id = c.customer_id AND s.posting_date >= DATE '2026-01-01')
ORDER BY c.customer_id;
