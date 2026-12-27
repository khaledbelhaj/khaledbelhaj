-- Prove the grain of the fact table
-- Objective: Check that the declared key is unique.
-- Level: Intermediate | Prerequisite: ../00_setup.sql
-- Common mistake: Assuming document number + article is unique.
-- Good practice: Declare the grain in one sentence, then test it.
SELECT COUNT(*) AS row_count, COUNT(DISTINCT entry_no) AS distinct_keys,
       COUNT(*) - COUNT(DISTINCT entry_no) AS duplicates FROM sales;
