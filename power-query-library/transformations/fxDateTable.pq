// fxDateTable | Intermediate | Generate a complete date table.
// Example: Table.RowCount(fxDateTable(2023, 2026))
// Expected: 1461
// Watch out: Sort Month Name by Month, and mark the table as a date table.
(firstYear as number, lastYear as number) as table =>
    let
        Start = #date(firstYear, 1, 1),
        End = #date(lastYear, 12, 31),
        Days = List.Dates(Start, Duration.Days(End - Start) + 1, #duration(1, 0, 0, 0)),
        Base = Table.FromList(Days, Splitter.SplitByNothing(), type table [Date = date]),
        Year = Table.AddColumn(Base, "Year", each Date.Year([Date]), Int64.Type),
        Month = Table.AddColumn(Year, "Month", each Date.Month([Date]), Int64.Type),
        Name = Table.AddColumn(Month, "Month Name", each Date.ToText([Date], [Format = "MMMM", Culture = "en-US"]), type text),
        Quarter = Table.AddColumn(Name, "Quarter", each "Q" & Text.From(Date.QuarterOfYear([Date])), type text),
        YearMonth = Table.AddColumn(Quarter, "Year Month", each Date.ToText([Date], [Format = "yyyy-MM"]), type text)
    in
        YearMonth
