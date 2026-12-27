// fxParseDateSafe | Intermediate | Parse day-first dates and return null instead of an error.
// Example: fxParseDateSafe("31/01/2026")
// Expected: #date(2026, 1, 31)
// Watch out: Silent nulls hide bad input. Count them with fxErrorReport.
(value as any) as nullable date =>
    if value = null then null
    else if Value.Is(value, type date) then value
    else if Value.Is(value, type datetime) then DateTime.Date(value)
    else try Date.FromText(Text.From(value), [Format = "dd/MM/yyyy", Culture = "fr-FR"]) otherwise null
