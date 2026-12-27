// fxMissingKeys | Intermediate | Return fact keys that do not exist in the dimension.
// Example: fxMissingKeys(sales, "Item", articles, "Code")
// Expected: 0 rows on Medivia
// Watch out: Clean both keys first: a trailing space creates false orphans.
(fact as table, factKey as text, dimension as table, dimensionKey as text) as table =>
    let
        Keys = Table.Distinct(Table.SelectColumns(fact, {factKey})),
        Orphans = Table.NestedJoin(Keys, {factKey}, dimension, {dimensionKey}, "Match", JoinKind.LeftAnti)
    in
        Table.SelectColumns(Orphans, {factKey})
