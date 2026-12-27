# Power Query · Data quality

[Power Query library](../README.md)

## fxAssertUnique

**Intermediate** · [`fxAssertUnique.pq`](fxAssertUnique.pq)

Stop the refresh when the declared key is duplicated.

```powerquery
(source as table, keyColumns as list) as table =>
    let
        Total = Table.RowCount(source),
        Unique = Table.RowCount(Table.Distinct(Table.SelectColumns(source, keyColumns)))
    in
        if Total = Unique then source
        else error Error.Record("Duplicate key", Text.From(Total - Unique) & " duplicate rows on " & Text.Combine(keyColumns, ", "))
```

- **Example:** `fxAssertUnique(#table({"K"}, {{1}, {1}}), {"K"})`
- **Expected:** Error: 1 duplicate rows on K
- **Watch out:** Failing loudly is a choice. Use it on dimensions, where a duplicate breaks relationships.

## fxErrorReport

**Advanced** · [`fxErrorReport.pq`](fxErrorReport.pq)

List the rows in error with their message.

```powerquery
(source as table, column as text) as table =>
    let
        Tried = Table.AddColumn(source, "Check", each try Record.Field(_, column)),
        Bad = Table.SelectRows(Tried, each [Check][HasError]),
        Message = Table.AddColumn(Bad, "Message", each [Check][Error][Message], type text)
    in
        Table.RemoveColumns(Message, {"Check", column})
```

- **Example:** `fxErrorReport(typedSales, "Amount")`
- **Expected:** One row per cell in error
- **Watch out:** Load it as a separate query and show the count in the report.

## fxProfile

**Intermediate** · [`fxProfile.pq`](fxProfile.pq)

Compact profile of every column.

```powerquery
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
```

- **Example:** `fxProfile(#table({"A"}, {{1}, {null}}))`
- **Expected:** A, 2 rows, 1 empty, 2 distinct
- **Watch out:** Disable the load on production models: it reads every column.

## fxCheckTotal

**Intermediate** · [`fxCheckTotal.pq`](fxCheckTotal.pq)

Compare the loaded total with a control total.

```powerquery
(source as table, column as text, expected as number, tolerance as number) as record =>
    let
        Actual = List.Sum(Table.Column(source, column)),
        Gap = Actual - expected
    in
        [Actual = Actual, Expected = expected, Gap = Gap, IsValid = Number.Abs(Gap) <= tolerance]
```

- **Example:** `fxCheckTotal(sales, "Amount", 15200001.94, 0.01)`
- **Expected:** IsValid = true on Medivia 2025
- **Watch out:** Get the control total from Finance, not from the same file.

## fxMissingKeys

**Intermediate** · [`fxMissingKeys.pq`](fxMissingKeys.pq)

Return fact keys that do not exist in the dimension.

```powerquery
(fact as table, factKey as text, dimension as table, dimensionKey as text) as table =>
    let
        Keys = Table.Distinct(Table.SelectColumns(fact, {factKey})),
        Orphans = Table.NestedJoin(Keys, {factKey}, dimension, {dimensionKey}, "Match", JoinKind.LeftAnti)
    in
        Table.SelectColumns(Orphans, {factKey})
```

- **Example:** `fxMissingKeys(sales, "Item", articles, "Code")`
- **Expected:** 0 rows on Medivia
- **Watch out:** Clean both keys first: a trailing space creates false orphans.

## fxRequireColumns

**Beginner** · [`fxRequireColumns.pq`](fxRequireColumns.pq)

Check that the expected columns are present.

```powerquery
(source as table, required as list) as table =>
    let
        Missing = List.Difference(required, Table.ColumnNames(source))
    in
        if List.IsEmpty(Missing) then source
        else error Error.Record("Schema change", "Missing columns: " & Text.Combine(Missing, ", "))
```

- **Example:** `fxRequireColumns(#table({"A"}, {}), {"A", "B"})`
- **Expected:** Error: Missing columns: B
- **Watch out:** Column names are case-sensitive in M.

## fxOutlierFlag

**Advanced** · [`fxOutlierFlag.pq`](fxOutlierFlag.pq)

Flag values outside the interquartile range.

```powerquery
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
```

- **Example:** `fxOutlierFlag(#table({"V"}, {{1}, {2}, {3}, {100}}), "V")`
- **Expected:** Only 100 is flagged
- **Watch out:** An outlier is a question, not an error. Never delete it automatically.
