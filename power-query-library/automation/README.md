# Power Query · Automation

[Power Query library](../README.md)

## fxLoadCsv

**Beginner** · [`fxLoadCsv.pq`](fxLoadCsv.pq)

Load a CSV with explicit encoding, separator and types.

```powerquery
(folder as text, file as text, types as list) as table =>
    let
        Source = Csv.Document(File.Contents(folder & file), [Delimiter = ",", Encoding = 65001, QuoteStyle = QuoteStyle.Csv]),
        Promoted = Table.PromoteHeaders(Source, [PromoteAllScalars = true]),
        Typed = Table.TransformColumnTypes(Promoted, types, "en-US")
    in
        Typed
```

- **Example:** `fxLoadCsv(DataFolder, "dim_grande_famille.csv", {{"Code GF", type text}})`
- **Expected:** 5 rows
- **Watch out:** Automatic type detection reads 200 rows only.

## fxCombineFolder

**Intermediate** · [`fxCombineFolder.pq`](fxCombineFolder.pq)

Combine every CSV of a folder and keep the file name.

```powerquery
(folder as text) as table =>
    let
        Files = Table.SelectRows(Folder.Files(folder), each Text.Lower([Extension]) = ".csv" and not Text.StartsWith([Name], "~")),
        Read = Table.AddColumn(Files, "Data", each Table.PromoteHeaders(Csv.Document([Content], [Delimiter = ",", Encoding = 65001]), [PromoteAllScalars = true])),
        Tagged = Table.AddColumn(Read, "Tagged", each Table.AddColumn([Data], "Source File", (r) => [Name], type text))
    in
        Table.Combine(Tagged[Tagged])
```

- **Example:** `fxCombineFolder("C:\\Data\\Monthly\\")`
- **Expected:** One table, one extra column
- **Watch out:** A new column in one file adds nulls to all the others. Combine with fxRequireColumns.

## fxGetPaged

**Advanced** · [`fxGetPaged.pq`](fxGetPaged.pq)

Read every page of a JSON API.

```powerquery
(getPage as function, maxPages as number) as list =>
    let
        Pages = List.Generate(
            () => [n = 1, rows = getPage(1)],
            each [n] <= maxPages and not List.IsEmpty([rows]),
            each [n = [n] + 1, rows = getPage([n] + 1)],
            each [rows]
        )
    in
        List.Combine(Pages)
```

- **Example:** `fxGetPaged((p) => if p <= 2 then {p} else {}, 10)`
- **Expected:** {1, 2}
- **Watch out:** Always set a page limit. In getPage, use RelativePath and Query so the service can refresh.

## fxRetry

**Advanced** · [`fxRetry.pq`](fxRetry.pq)

Retry a call with a growing delay.

```powerquery
(action as function, attempts as number) as any =>
    let
        Try = (n as number) =>
            let
                Outcome = try Function.InvokeAfter(action, #duration(0, 0, 0, if n = 1 then 0 else Number.Power(2, n)))
            in
                if not Outcome[HasError] then Outcome[Value]
                else if n >= attempts then error Outcome[Error]
                else @Try(n + 1)
    in
        Try(1)
```

- **Example:** `fxRetry(() => 42, 3)`
- **Expected:** 42
- **Watch out:** Do not retry authentication errors: the account may lock.

## fxIncrementalFilter

**Intermediate** · [`fxIncrementalFilter.pq`](fxIncrementalFilter.pq)

Filter that folds for incremental refresh.

```powerquery
(source as table, column as text, rangeStart as datetime, rangeEnd as datetime) as table =>
    Table.SelectRows(source, each Record.Field(_, column) >= rangeStart and Record.Field(_, column) < rangeEnd)
```

- **Example:** `fxIncrementalFilter(Orders, "OrderDate", RangeStart, RangeEnd)`
- **Expected:** Only the rows of the partition
- **Watch out:** Using <= on both ends loads boundary rows twice. Check that the step folds to the source.

## fxRefreshStamp

**Beginner** · [`fxRefreshStamp.pq`](fxRefreshStamp.pq)

One-row table with the refresh time in Tunis.

```powerquery
() as table =>
    let
        Tunis = DateTimeZone.SwitchZone(DateTimeZone.FixedUtcNow(), 1),
        Stamp = #table(type table [#"Last Refresh" = datetime], {{DateTimeZone.RemoveZone(Tunis)}})
    in
        Stamp
```

- **Example:** `fxRefreshStamp()`
- **Expected:** One row, UTC+1
- **Watch out:** DateTime.LocalNow returns UTC in the Power BI service.

## fxEnvironment

**Intermediate** · [`fxEnvironment.pq`](fxEnvironment.pq)

Switch between development and production sources.

```powerquery
(environment as text, settings as record) as record =>
    if Record.HasFields(settings, environment) then Record.Field(settings, environment)
    else error Error.Record("Unknown environment", environment & ". Expected: " & Text.Combine(Record.FieldNames(settings), ", "))
```

- **Example:** `fxEnvironment("dev", [dev = [Server = "localhost"], prod = [Server = "sql.example"]])[Server]`
- **Expected:** "localhost"
- **Watch out:** Never store a password in the settings record.
