// fxCleanText | Beginner | Trim, remove control characters and collapse repeated spaces.
// Example: fxCleanText("  Tunis   Nord ")
// Expected: "Tunis Nord"
// Watch out: Text.Trim alone keeps double spaces inside the text and non-breaking spaces from web pages.
(value as nullable text) as nullable text =>
    if value = null then null
    else Text.Combine(List.Select(Text.Split(Text.Trim(Text.Clean(Text.Replace(value, "#(00A0)", " "))), " "), each _ <> ""), " ")
