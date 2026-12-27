-- Several KPIs in one pass
-- Objective: Replace four scans with conditional aggregation.
-- Level: Intermediate | Prerequisite: ../00_setup.sql
-- Common mistake: Omitting ELSE inside COUNT is intended; adding ELSE 0 there would count an extra value.
-- Good practice: Useful for card visuals in DirectQuery.
SELECT ROUND(SUM(CASE WHEN posting_date >= DATE '2026-10-01' THEN amount ELSE 0 END), 2) AS revenue_mtd,
       ROUND(SUM(CASE WHEN posting_date >= DATE '2026-01-01' THEN amount ELSE 0 END), 2) AS revenue_ytd,
       COUNT(DISTINCT CASE WHEN posting_date >= DATE '2026-01-01' THEN customer_id END) AS customers_ytd,
       ROUND(SUM(amount), 2) AS revenue_all FROM sales;
