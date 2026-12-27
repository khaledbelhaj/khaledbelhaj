// fxTopNOthers | Advanced | Keep the N largest rows and group the rest.
// Example: fxTopNOthers(sales, "Customer", "Amount", 10)
// Expected: 11 rows: ten customers and Others
// Watch out: The result is static: slicers do not recompute it.
(source as table, labelColumn as text, valueColumn as text, n as number) as table =>
    let
        Sorted = Table.Sort(source, {{valueColumn, Order.Descending}}),
        Top = Table.SelectColumns(Table.FirstN(Sorted, n), {labelColumn, valueColumn}),
        Rest = List.Sum(Table.Column(Table.Skip(Sorted, n), valueColumn)),
        Others = Table.FromRows({{"Others", Rest}}, {labelColumn, valueColumn})
    in
        if Rest = null then Top else Table.Combine({Top, Others})
