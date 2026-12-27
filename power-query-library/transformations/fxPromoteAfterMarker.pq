// fxPromoteAfterMarker | Intermediate | Skip a variable number of title rows above the headers.
// Example: fxPromoteAfterMarker(sheet, "Date")
// Expected: Headers start on the row whose first cell is "Date"
// Watch out: Table.Skip with a fixed number breaks when a title row is added.
(source as table, marker as text) as table =>
    let
        FirstColumn = Table.ColumnNames(source){0},
        Skipped = Table.Skip(source, each Record.Field(_, FirstColumn) <> marker),
        Promoted = Table.PromoteHeaders(Skipped, [PromoteAllScalars = true])
    in
        Promoted
