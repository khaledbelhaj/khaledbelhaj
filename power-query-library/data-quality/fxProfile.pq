// fxProfile | Intermediate | Compact profile of every column.
// Example: fxProfile(#table({"A"}, {{1}, {null}}))
// Expected: A, 2 rows, 1 empty, 2 distinct
// Watch out: Disable the load on production models: it reads every column.
(source as table) as table =>
    let
        Rows = Table.RowCount(source),
        Names = Table.ColumnNames(source),
        Lines = List.Transform(Names, (n) =>
            let
                Values = Table.Column(source, n)
            in
                {n, Rows, List.Count(List.Select(Values, each _ = null or _ = "")), List.Count(List.Distinct(Values))})
    in
        Table.FromRows(Lines, type table [Column = text, Rows = Int64.Type, Empty = Int64.Type, Distinct = Int64.Type])
