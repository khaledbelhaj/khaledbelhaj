-- Stock without movement for six months or more
-- Objective: List articles that tie up cash.
-- Level: Intermediate | Prerequisite: ../00_setup.sql
-- Common mistake: Filtering old rows in WHERE keeps articles that also moved yesterday.
-- Good practice: Test the latest movement in HAVING, after aggregation.
SELECT a.item_no, a.item_name, MAX(t.posting_date) AS last_movement, SUM(t.qty) AS units
FROM stock t JOIN article a ON a.item_no = t.item_no
GROUP BY a.item_no, a.item_name HAVING MAX(t.posting_date) <= DATE '2026-04-30' ORDER BY last_movement;
