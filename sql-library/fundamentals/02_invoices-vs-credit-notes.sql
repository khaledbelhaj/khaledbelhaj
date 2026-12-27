-- Invoices versus credit notes
-- Objective: Separate commercial activity (FV) from corrections (AV).
-- Level: Beginner | Prerequisite: ../00_setup.sql
-- Common mistake: COUNT(*) counts invoice lines, not invoices.
-- Good practice: Decide and document whether credit notes reduce revenue. Here they do.
SELECT LEFT(document_no, 2) AS doc_type, COUNT(DISTINCT document_no) AS documents, ROUND(SUM(amount), 2) AS amount
FROM sales GROUP BY LEFT(document_no, 2) ORDER BY doc_type;
