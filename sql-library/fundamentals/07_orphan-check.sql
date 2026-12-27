-- Referential integrity check
-- Objective: Prove that no sale points to a missing dimension row.
-- Level: Beginner | Prerequisite: ../00_setup.sql
-- Common mistake: An INNER JOIN silently hides the orphans you are looking for.
-- Good practice: Run it before every model refresh. Expected: zero everywhere.
SELECT 'sales without article' AS check_name, COUNT(*) AS bad_rows FROM sales s LEFT JOIN article a ON a.item_no = s.item_no WHERE a.item_no IS NULL
UNION ALL
SELECT 'sales without customer', COUNT(*) FROM sales s LEFT JOIN customer c ON c.customer_id = s.customer_id WHERE c.customer_id IS NULL
UNION ALL
SELECT 'receivables without customer', COUNT(*) FROM receivable r LEFT JOIN customer c ON c.customer_id = r.customer_id WHERE c.customer_id IS NULL;
