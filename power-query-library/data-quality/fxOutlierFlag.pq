// fxOutlierFlag | Advanced | Flag values outside the interquartile range.
// Example: fxOutlierFlag(#table({"V"}, {{1}, {2}, {3}, {100}}), "V")
// Expected: Only 100 is flagged
// Watch out: An outlier is a question, not an error. Never delete it automatically.
(source as table, column as text) as table =>
    let
        Values = List.Buffer(List.RemoveNulls(Table.Column(source, column))),
        Q1 = List.Percentile(Values, 0.25),
        Q3 = List.Percentile(Values, 0.75),
        Spread = 1.5 * (Q3 - Q1),
        Flagged = Table.AddColumn(source, "Is Outlier", each
            let
                v = Record.Field(_, column)
            in
                v <> null and (v < Q1 - Spread or v > Q3 + Spread), type logical)
    in
        Flagged
