// fxSurrogateKey | Intermediate | Build a readable composite key.
// Example: fxSurrogateKey({"c-01", 2026, null})
// Expected: "C-01|2026|?"
// Watch out: Joining without a separator makes 1|11 and 11|1 identical.
(parts as list) as text =>
    Text.Combine(List.Transform(parts, each if _ = null then "?" else Text.Upper(Text.Trim(Text.From(_)))), "|")
