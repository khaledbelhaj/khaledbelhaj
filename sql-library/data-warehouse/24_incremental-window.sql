-- Incremental load window
-- Objective: Reload only the recent period, idempotently.
-- Level: Intermediate | Prerequisite: ../00_setup.sql
-- Common mistake: Appending without deleting the window first creates duplicates on rerun.
-- Good practice: Delete then insert the same window inside one transaction.
WITH w AS (SELECT MAX(posting_date) - INTERVAL 30 DAY AS from_date FROM sales)
SELECT COUNT(*) AS rows_to_reload, ROUND(100.0 * COUNT(*) / (SELECT COUNT(*) FROM sales), 2) AS pct_of_table
FROM sales, w WHERE posting_date > w.from_date;
