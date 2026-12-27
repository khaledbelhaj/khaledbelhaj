# Medivia · Power Query

Ten queries, one pattern. Each reads a CSV from the folder given by the `DataFolder` parameter.

```powerquery
let
    Source = Csv.Document(File.Contents(DataFolder & "fact_stock.csv"), [Delimiter=",", Encoding=65001, QuoteStyle=QuoteStyle.Csv]),
    Headers = Table.PromoteHeaders(Source, [PromoteAllScalars=true]),
    Typed = Table.TransformColumnTypes(Headers, {{"Item No_", type text}, {"Posting Date", type date}, {"Remaining Quantity", type number}, {"Location Code", type text}}, "en-US")
in
    Typed
```

| Choice | Reason |
|---|---|
| Encoding 65001 | Keeps accents in product names |
| Explicit `en-US` culture | A decimal point is read the same way on a French computer |
| Explicit types | No automatic detection based on the first rows |
| One parameter for the folder | One change when the project moves |
| Queries grouped by role | Facts and lookups are easy to find |

**What could be added:** a duplicate-key test and a control total. See [`fxAssertUnique`](../../../power-query-library/data-quality/fxAssertUnique.pq) and [`fxCheckTotal`](../../../power-query-library/data-quality/fxCheckTotal.pq).

[Project page](../README.md)
