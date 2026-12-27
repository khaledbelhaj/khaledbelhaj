// fxFiscalYear | Beginner | Label the fiscal year of a date for any starting month.
// Example: fxFiscalYear(#date(2026, 3, 15), 7)
// Expected: "FY2025-26"
// Watch out: Agree whether the label uses the starting or the closing year.
(d as date, startMonth as number) as text =>
    let
        StartYear = if Date.Month(d) >= startMonth then Date.Year(d) else Date.Year(d) - 1
    in
        if startMonth = 1 then "FY" & Text.From(StartYear) else "FY" & Text.From(StartYear) & "-" & Text.End(Text.From(StartYear + 1), 2)
