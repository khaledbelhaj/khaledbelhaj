-- Receivables aging
-- Objective: Bucket open invoices by days overdue at 21 October 2026.
-- Level: Intermediate | Prerequisite: ../00_setup.sql
-- Common mistake: Using the posting date instead of the due date.
-- Good practice: Agree the reference date with Finance and print it on the report.
SELECT CASE WHEN due_date >= DATE '2026-10-21' THEN '0. not due'
            WHEN DATE '2026-10-21' - due_date <= 30 THEN '1. 1-30 days'
            WHEN DATE '2026-10-21' - due_date <= 90 THEN '2. 31-90 days' ELSE '3. over 90 days' END AS bucket,
       COUNT(*) AS invoices, ROUND(SUM(amount), 2) AS amount
FROM receivable GROUP BY 1 ORDER BY 1;
