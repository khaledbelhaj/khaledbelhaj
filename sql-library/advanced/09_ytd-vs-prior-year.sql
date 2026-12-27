-- Like-for-like year to date
-- Objective: Compare 2026 to date with the same days in previous years.
-- Level: Intermediate | Prerequisite: ../00_setup.sql
-- Common mistake: Comparing a partial year with a full one: 2026 would look 18 % down instead of 6 % up.
-- Good practice: Derive the cut-off from the data, never from the system date, in a static demo.
WITH cutoff AS (SELECT MAX(posting_date) AS d FROM sales),
ytd AS (
  SELECT EXTRACT(YEAR FROM s.posting_date) AS y, SUM(s.amount) AS revenue, SUM(s.qty) AS units
  FROM sales s CROSS JOIN cutoff
  WHERE EXTRACT(MONTH FROM s.posting_date) * 100 + EXTRACT(DAY FROM s.posting_date)
     <= EXTRACT(MONTH FROM cutoff.d) * 100 + EXTRACT(DAY FROM cutoff.d)
  GROUP BY EXTRACT(YEAR FROM s.posting_date))
SELECT y, ROUND(revenue, 2) AS revenue_ytd, units AS units_ytd,
       ROUND(100.0 * (revenue / LAG(revenue) OVER (ORDER BY y) - 1), 2) AS revenue_growth_pct,
       ROUND(100.0 * (units * 1.0 / LAG(units) OVER (ORDER BY y) - 1), 2) AS volume_growth_pct
FROM ytd ORDER BY y;
