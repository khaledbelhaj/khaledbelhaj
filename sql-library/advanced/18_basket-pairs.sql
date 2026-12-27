-- Articles bought together
-- Objective: Count article pairs on the same invoice, 2026.
-- Level: Advanced | Prerequisite: ../00_setup.sql
-- Common mistake: Using <> instead of < counts every pair twice.
-- Good practice: Report support against all invoices before drawing conclusions.
WITH b AS (SELECT DISTINCT document_no, item_no FROM sales WHERE document_no LIKE 'FV26%')
SELECT x.item_no AS item_a, y.item_no AS item_b, COUNT(*) AS invoices
FROM b x JOIN b y ON x.document_no = y.document_no AND x.item_no < y.item_no
GROUP BY x.item_no, y.item_no ORDER BY invoices DESC, item_a, item_b LIMIT 5;
