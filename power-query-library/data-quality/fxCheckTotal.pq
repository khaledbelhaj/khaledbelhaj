// fxCheckTotal | Intermediate | Compare the loaded total with a control total.
// Example: fxCheckTotal(sales, "Amount", 15200001.94, 0.01)
// Expected: IsValid = true on Medivia 2025
// Watch out: Get the control total from Finance, not from the same file.
(source as table, column as text, expected as number, tolerance as number) as record =>
    let
        Actual = List.Sum(Table.Column(source, column)),
        Gap = Actual - expected
    in
        [Actual = Actual, Expected = expected, Gap = Gap, IsValid = Number.Abs(Gap) <= tolerance]
