// fxFillDownGroups | Beginner | Repeat a group label exported only once.
// Example: fxFillDownGroups(#table({"Region", "City"}, {{"Nord", "Bizerte"}, {"", "Béja"}}), {"Region"})
// Expected: Both rows carry "Nord"
// Watch out: FillDown ignores empty strings. They must become null first.
(source as table, columns as list) as table =>
    let
        Blanked = Table.ReplaceValue(source, "", null, Replacer.ReplaceValue, columns),
        Filled = Table.FillDown(Blanked, columns)
    in
        Filled
