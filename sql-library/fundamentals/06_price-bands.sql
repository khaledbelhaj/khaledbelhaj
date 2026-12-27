-- Articles by average selling price band
-- Objective: Bucket a measure with CASE.
-- Level: Beginner | Prerequisite: ../00_setup.sql
-- Common mistake: Overlapping CASE conditions: the first match wins.
-- Good practice: Prefix labels with a sort key, or keep a sort column.
WITH p AS (SELECT item_no, SUM(amount) / NULLIF(SUM(qty), 0) AS avg_price FROM sales GROUP BY item_no)
SELECT CASE WHEN avg_price < 5 THEN '1. under 5' WHEN avg_price < 10 THEN '2. 5 to 10'
            WHEN avg_price < 20 THEN '3. 10 to 20' ELSE '4. 20 and over' END AS price_band, COUNT(*) AS articles
FROM p GROUP BY 1 ORDER BY 1;
