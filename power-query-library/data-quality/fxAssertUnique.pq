// fxAssertUnique | Intermediate | Stop the refresh when the declared key is duplicated.
// Example: fxAssertUnique(#table({"K"}, {{1}, {1}}), {"K"})
// Expected: Error: 1 duplicate rows on K
// Watch out: Failing loudly is a choice. Use it on dimensions, where a duplicate breaks relationships.
(source as table, keyColumns as list) as table =>
    let
        Total = Table.RowCount(source),
        Unique = Table.RowCount(Table.Distinct(Table.SelectColumns(source, keyColumns)))
    in
        if Total = Unique then source
        else error Error.Record("Duplicate key", Text.From(Total - Unique) & " duplicate rows on " & Text.Combine(keyColumns, ", "))
