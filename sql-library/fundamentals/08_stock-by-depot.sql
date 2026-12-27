-- Remaining stock by warehouse
-- Objective: Aggregate a second fact table without mixing it with sales.
-- Level: Beginner | Prerequisite: ../00_setup.sql
-- Common mistake: Joining stock to sales on item_no multiplies rows (fan-out).
-- Good practice: Aggregate each fact first, then join the results.
SELECT location_code, SUM(qty) AS units, COUNT(DISTINCT item_no) AS articles
FROM stock WHERE qty > 0 GROUP BY location_code ORDER BY units DESC;
