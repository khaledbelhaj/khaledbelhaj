// fxSplitToRows | Beginner | Split a multi-value cell into rows.
// Example: fxSplitToRows(#table({"Id", "Tags"}, {{1, "A; B"}}), "Tags", ";")
// Expected: 2 rows for Id 1
// Watch out: Amounts on the same row are duplicated. Split into a bridge table instead.
(source as table, column as text, delimiter as text) as table =>
    let
        AsLists = Table.TransformColumns(source, {{column, each if _ = null then {null} else List.Transform(Text.Split(_, delimiter), Text.Trim)}}),
        Expanded = Table.ExpandListColumn(AsLists, column)
    in
        Expanded
