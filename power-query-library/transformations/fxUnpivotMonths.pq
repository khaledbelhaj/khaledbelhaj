// fxUnpivotMonths | Intermediate | Turn month columns into rows.
// Example: fxUnpivotMonths(#table({"Team", "Jan", "Feb"}, {{"East", 10, 20}}), {"Team"})
// Expected: 2 rows: East-Jan-10 and East-Feb-20
// Watch out: Unpivot drops null cells. Replace them with 0 first if zero is meaningful.
(source as table, keyColumns as list) as table =>
    let
        Unpivoted = Table.UnpivotOtherColumns(source, keyColumns, "Period", "Amount"),
        Typed = Table.TransformColumnTypes(Unpivoted, {{"Period", type text}, {"Amount", type number}}, "en-US")
    in
        Typed
