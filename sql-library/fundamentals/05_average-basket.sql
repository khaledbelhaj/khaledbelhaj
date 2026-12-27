-- Average invoice value by segment
-- Objective: Compute a ratio at the right grain.
-- Level: Beginner | Prerequisite: ../00_setup.sql
-- Common mistake: AVG(amount) gives the average line, not the average invoice.
-- Good practice: Name the grain in the column alias.
SELECT c.segment, COUNT(DISTINCT s.document_no) AS invoices,
       ROUND(SUM(s.amount) / COUNT(DISTINCT s.document_no), 2) AS avg_invoice
FROM sales s JOIN customer c ON c.customer_id = s.customer_id
WHERE s.document_no LIKE 'FV%' GROUP BY c.segment ORDER BY avg_invoice DESC;
