// Power Query > Blank Query > Advanced Editor. Name this query expenses.
// Standalone alternative to importing expenses.csv. Do not load both.
let
    Source = #table(
        type table [Month = date, Team = text, Budget = Int64.Type, Actual = Int64.Type],
        {
            {#date(2026,1,1), "East", 10000, 9600},
            {#date(2026,1,1), "West", 8000, 8800},
            {#date(2026,2,1), "East", 12000, 13800},
            {#date(2026,2,1), "West", 9000, 8700},
            {#date(2026,3,1), "East", 11000, 9900},
            {#date(2026,3,1), "West", 0, 500}
        }
    ),
    UniqueKeys = Table.Distinct(Source, {"Month", "Team"}),
    Checked = if Table.RowCount(UniqueKeys) <> Table.RowCount(Source)
        then error "Duplicate month and team. Check the reporting grain."
        else Source,
    Flagged = Table.AddColumn(Checked, "OffBudget", each [Budget] = 0 and [Actual] > 0, type logical)
in
    Flagged
