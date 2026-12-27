// fxRunningTotal | Advanced | Add a running total without a quadratic loop.
// Example: fxRunningTotal(#table({"V"}, {{1}, {2}, {3}}), "V", "Total")
// Expected: 1, 3, 6
// Watch out: In a model, a DAX running total is better: it reacts to filters.
(source as table, valueColumn as text, newColumn as text) as table =>
    let
        Values = List.Buffer(Table.Column(source, valueColumn)),
        Totals = List.Generate(
            () => [i = 0, t = Values{0}],
            each [i] < List.Count(Values),
            each [i = [i] + 1, t = [t] + (if [i] + 1 < List.Count(Values) then Values{[i] + 1} else 0)],
            each [t]
        ),
        Result = Table.FromColumns(Table.ToColumns(source) & {Totals}, Table.ColumnNames(source) & {newColumn})
    in
        if Table.IsEmpty(source) then Table.AddColumn(source, newColumn, each null) else Result
