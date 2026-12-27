-- SQL Server | Read-only workshop. Compare the last row to the DAX cards.
WITH Expenses AS (
    SELECT * FROM (VALUES
        ('2026-01','East',10000,9600), ('2026-01','West',8000,8800),
        ('2026-02','East',12000,13800), ('2026-02','West',9000,8700),
        ('2026-03','East',11000,9900), ('2026-03','West',0,500)
    ) AS v(PeriodKey, Team, Budget, Actual)
)
SELECT COALESCE(PeriodKey,'TOTAL') AS PeriodKey,
       SUM(Budget) AS BudgetTotal, SUM(Actual) AS Spend,
       SUM(Actual-Budget) AS NetVariance,
       SUM(CASE WHEN Actual>Budget THEN Actual-Budget ELSE 0 END) AS GrossOverrun,
       SUM(CASE WHEN Actual<Budget THEN Budget-Actual ELSE 0 END) AS Savings,
       CAST(100.0*SUM(Actual-Budget)/NULLIF(SUM(Budget),0) AS decimal(12,2)) AS VariancePct
FROM Expenses
-- Try WHERE Team = 'West' and inspect March. The percentage should be NULL.
GROUP BY ROLLUP(PeriodKey)
ORDER BY GROUPING(PeriodKey), PeriodKey;
-- TOTAL | 50000 | 51300 | 1300 | 3100 | 1800 | 2.60
