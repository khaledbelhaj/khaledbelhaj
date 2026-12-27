// fxParseAmount | Intermediate | Convert amounts typed as 1 234,50 or 1,234.50 into numbers.
// Example: fxParseAmount("1 234,50 TND")
// Expected: 1234.5
// Watch out: Relying on the regional settings of the PC: the refresh breaks on the server.
(value as nullable text, optional decimalSeparator as text) as nullable number =>
    let
        Sep = if decimalSeparator = null then "," else decimalSeparator,
        Kept = if value = null then null else Text.Select(value, {"0".."9", "-", Sep}),
        Result = if Kept = null or Kept = "" then null else Number.FromText(Text.Replace(Kept, Sep, "."), "en-US")
    in
        Result
