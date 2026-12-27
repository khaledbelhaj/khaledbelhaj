-- Generate a date dimension
-- Objective: Build a complete calendar without gaps.
-- Level: Beginner | Prerequisite: ../00_setup.sql
-- Common mistake: Taking dates from the fact table leaves holes on days without sales.
-- Good practice: Cover full years. T-SQL needs OPTION (MAXRECURSION 0).
WITH RECURSIVE d AS (SELECT DATE '2023-01-01' AS dt UNION ALL SELECT CAST(dt + INTERVAL 1 DAY AS DATE) FROM d WHERE dt < DATE '2026-12-31')
SELECT COUNT(*) AS days, MIN(dt) AS first_day, MAX(dt) AS last_day, COUNT(DISTINCT EXTRACT(YEAR FROM dt)) AS years FROM d;
