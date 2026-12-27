-- Sargable date filter
-- Objective: Same answer, but an index or partition can be used.
-- Level: Intermediate | Prerequisite: ../00_setup.sql
-- Common mistake: Wrapping the column in a function forces a full scan.
-- Good practice: Transform the constant, not the column.
-- Avoid: WHERE EXTRACT(YEAR FROM posting_date) = 2025 AND EXTRACT(MONTH FROM posting_date) = 3
SELECT COUNT(*) AS lines, ROUND(SUM(amount), 2) AS revenue FROM sales
WHERE posting_date >= DATE '2025-03-01' AND posting_date < DATE '2025-04-01';
