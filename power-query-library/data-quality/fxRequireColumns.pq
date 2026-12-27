// fxRequireColumns | Beginner | Check that the expected columns are present.
// Example: fxRequireColumns(#table({"A"}, {}), {"A", "B"})
// Expected: Error: Missing columns: B
// Watch out: Column names are case-sensitive in M.
(source as table, required as list) as table =>
    let
        Missing = List.Difference(required, Table.ColumnNames(source))
    in
        if List.IsEmpty(Missing) then source
        else error Error.Record("Schema change", "Missing columns: " & Text.Combine(Missing, ", "))
