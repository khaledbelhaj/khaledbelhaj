-- Aggregate before joining
-- Objective: Shrink the fact before it meets the dimension.
-- Level: Intermediate | Prerequisite: ../00_setup.sql
-- Common mistake: Joining wide text columns first makes the engine carry them on every fact row.
-- Good practice: Compare the two execution plans before and after.
WITH s AS (SELECT item_no, SUM(amount) AS revenue FROM sales GROUP BY item_no)
SELECT a.family, ROUND(SUM(s.revenue), 2) AS revenue
FROM s JOIN article a ON a.item_no = s.item_no GROUP BY a.family ORDER BY revenue DESC LIMIT 5;
