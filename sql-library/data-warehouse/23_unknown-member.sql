-- Replace missing attributes with an explicit member
-- Objective: Avoid blank rows in slicers.
-- Level: Intermediate | Prerequisite: ../00_setup.sql
-- Common mistake: Hiding NULLs in the report hides a data quality problem.
-- Good practice: Show the unknown member and give it an owner.
SELECT COALESCE(region, 'Unknown region') AS region, COUNT(*) AS customers
FROM customer GROUP BY 1 ORDER BY customers DESC, region;
