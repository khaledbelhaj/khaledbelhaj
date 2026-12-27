// fxErrorReport | Advanced | List the rows in error with their message.
// Example: fxErrorReport(typedSales, "Amount")
// Expected: One row per cell in error
// Watch out: Load it as a separate query and show the count in the report.
(source as table, column as text) as table =>
    let
        Tried = Table.AddColumn(source, "Check", each try Record.Field(_, column)),
        Bad = Table.SelectRows(Tried, each [Check][HasError]),
        Message = Table.AddColumn(Bad, "Message", each [Check][Error][Message], type text)
    in
        Table.RemoveColumns(Message, {"Check", column})
