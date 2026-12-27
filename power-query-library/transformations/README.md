# Power Query · Transformations

[Power Query library](../README.md)

## fxDateTable

**Intermediate** · [`fxDateTable.pq`](fxDateTable.pq)

Generate a complete date table.

```powerquery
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
```

- **Example:** `Table.RowCount(fxDateTable(2023, 2026))`
- **Expected:** 1461
- **Watch out:** Sort Month Name by Month, and mark the table as a date table.

## fxUnpivotMonths

**Intermediate** · [`fxUnpivotMonths.pq`](fxUnpivotMonths.pq)

Turn month columns into rows.

```powerquery
(source as table, keyColumns as list) as table =>
    let
        Unpivoted = Table.UnpivotOtherColumns(source, keyColumns, "Period", "Amount"),
        Typed = Table.TransformColumnTypes(Unpivoted, {{"Period", type text}, {"Amount", type number}}, "en-US")
    in
        Typed
```

- **Example:** `fxUnpivotMonths(#table({"Team", "Jan", "Feb"}, {{"East", 10, 20}}), {"Team"})`
- **Expected:** 2 rows: East-Jan-10 and East-Feb-20
- **Watch out:** Unpivot drops null cells. Replace them with 0 first if zero is meaningful.

## fxFillDownGroups

**Beginner** · [`fxFillDownGroups.pq`](fxFillDownGroups.pq)

Repeat a group label exported only once.

```powerquery
(source as table, columns as list) as table =>
    let
        Blanked = Table.ReplaceValue(source, "", null, Replacer.ReplaceValue, columns),
        Filled = Table.FillDown(Blanked, columns)
    in
        Filled
```

- **Example:** `fxFillDownGroups(#table({"Region", "City"}, {{"Nord", "Bizerte"}, {"", "Béja"}}), {"Region"})`
- **Expected:** Both rows carry "Nord"
- **Watch out:** FillDown ignores empty strings. They must become null first.

## fxPromoteAfterMarker

**Intermediate** · [`fxPromoteAfterMarker.pq`](fxPromoteAfterMarker.pq)

Skip a variable number of title rows above the headers.

```powerquery
(source as table, marker as text) as table =>
    let
        FirstColumn = Table.ColumnNames(source){0},
        Skipped = Table.Skip(source, each Record.Field(_, FirstColumn) <> marker),
        Promoted = Table.PromoteHeaders(Skipped, [PromoteAllScalars = true])
    in
        Promoted
```

- **Example:** `fxPromoteAfterMarker(sheet, "Date")`
- **Expected:** Headers start on the row whose first cell is "Date"
- **Watch out:** Table.Skip with a fixed number breaks when a title row is added.

## fxRunningTotal

**Advanced** · [`fxRunningTotal.pq`](fxRunningTotal.pq)

Add a running total without a quadratic loop.

```powerquery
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
```

- **Example:** `fxRunningTotal(#table({"V"}, {{1}, {2}, {3}}), "V", "Total")`
- **Expected:** 1, 3, 6
- **Watch out:** In a model, a DAX running total is better: it reacts to filters.

## fxTopNOthers

**Advanced** · [`fxTopNOthers.pq`](fxTopNOthers.pq)

Keep the N largest rows and group the rest.

```powerquery
(source as table, labelColumn as text, valueColumn as text, n as number) as table =>
    let
        Sorted = Table.Sort(source, {{valueColumn, Order.Descending}}),
        Top = Table.SelectColumns(Table.FirstN(Sorted, n), {labelColumn, valueColumn}),
        Rest = List.Sum(Table.Column(Table.Skip(Sorted, n), valueColumn)),
        Others = Table.FromRows({{"Others", Rest}}, {labelColumn, valueColumn})
    in
        if Rest = null then Top else Table.Combine({Top, Others})
```

- **Example:** `fxTopNOthers(sales, "Customer", "Amount", 10)`
- **Expected:** 11 rows: ten customers and Others
- **Watch out:** The result is static: slicers do not recompute it.

## fxSplitToRows

**Beginner** · [`fxSplitToRows.pq`](fxSplitToRows.pq)

Split a multi-value cell into rows.

```powerquery
(source as table, column as text, delimiter as text) as table =>
    let
        AsLists = Table.TransformColumns(source, {{column, each if _ = null then {null} else List.Transform(Text.Split(_, delimiter), Text.Trim)}}),
        Expanded = Table.ExpandListColumn(AsLists, column)
    in
        Expanded
```

- **Example:** `fxSplitToRows(#table({"Id", "Tags"}, {{1, "A; B"}}), "Tags", ";")`
- **Expected:** 2 rows for Id 1
- **Watch out:** Amounts on the same row are duplicated. Split into a bridge table instead.

## fxPivotSafe

**Intermediate** · [`fxPivotSafe.pq`](fxPivotSafe.pq)

Pivot attributes and sum duplicates instead of failing.

```powerquery
(source as table, attributeColumn as text, valueColumn as text) as table =>
    Table.Pivot(source, List.Distinct(List.RemoveNulls(Table.Column(source, attributeColumn))), attributeColumn, valueColumn, List.Sum)
```

- **Example:** `fxPivotSafe(#table({"K", "A", "V"}, {{1, "x", 2}, {1, "x", 3}}), "A", "V")`
- **Expected:** K = 1, x = 5
- **Watch out:** Without an aggregation, duplicates raise an error at refresh.
