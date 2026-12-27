-- EXISTS instead of JOIN + DISTINCT
-- Objective: Stop at the first match.
-- Level: Intermediate | Prerequisite: ../00_setup.sql
-- Common mistake: DISTINCT often hides a fan-out that should be fixed.
-- Good practice: Ask why duplicates appear before removing them.
SELECT COUNT(*) AS customers_with_overdue FROM customer c
WHERE EXISTS (SELECT 1 FROM receivable r WHERE r.customer_id = c.customer_id AND r.due_date < DATE '2026-10-21');
