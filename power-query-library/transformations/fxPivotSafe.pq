// fxPivotSafe | Intermediate | Pivot attributes and sum duplicates instead of failing.
// Example: fxPivotSafe(#table({"K", "A", "V"}, {{1, "x", 2}, {1, "x", 3}}), "A", "V")
// Expected: K = 1, x = 5
// Watch out: Without an aggregation, duplicates raise an error at refresh.
(source as table, attributeColumn as text, valueColumn as text) as table =>
    Table.Pivot(source, List.Distinct(List.RemoveNulls(Table.Column(source, attributeColumn))), attributeColumn, valueColumn, List.Sum)
