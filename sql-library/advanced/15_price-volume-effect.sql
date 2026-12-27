-- Price and volume effects by product line
-- Objective: Split the YTD revenue change into volume and price/mix.
-- Level: Advanced | Prerequisite: ../00_setup.sql
-- Common mistake: Computing the effect on aggregated averages hides the mix inside the family.
-- Good practice: Compute at article level, then sum. The two effects must add up to the change.
WITH y AS (
  SELECT a.item_no, a.product_line,
         SUM(CASE WHEN s.posting_date BETWEEN DATE '2025-01-01' AND DATE '2025-10-21' THEN s.amount ELSE 0 END) AS r0,
         SUM(CASE WHEN s.posting_date BETWEEN DATE '2025-01-01' AND DATE '2025-10-21' THEN s.qty ELSE 0 END) AS q0,
         SUM(CASE WHEN s.posting_date BETWEEN DATE '2026-01-01' AND DATE '2026-10-21' THEN s.amount ELSE 0 END) AS r1,
         SUM(CASE WHEN s.posting_date BETWEEN DATE '2026-01-01' AND DATE '2026-10-21' THEN s.qty ELSE 0 END) AS q1
  FROM sales s JOIN article a ON a.item_no = s.item_no GROUP BY a.item_no, a.product_line)
SELECT product_line, ROUND(SUM(r1 - r0), 0) AS revenue_change,
       ROUND(SUM(CASE WHEN q0 > 0 THEN (q1 - q0) * r0 / q0 ELSE 0 END), 0) AS volume_effect,
       ROUND(SUM(CASE WHEN q0 > 0 THEN r1 - q1 * r0 / q0 ELSE r1 END), 0) AS price_mix_effect
FROM y GROUP BY product_line ORDER BY revenue_change DESC;
