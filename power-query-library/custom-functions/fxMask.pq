// fxMask | Intermediate | Mask an identifier but keep the last characters.
// Example: fxMask("20123456", 2)
// Expected: "******56"
// Watch out: Masking is not anonymisation: the source still holds the value.
(value as nullable text, keep as number) as nullable text =>
    if value = null then null
    else if Text.Length(value) <= keep then Text.Repeat("*", Text.Length(value))
    else Text.Repeat("*", Text.Length(value) - keep) & Text.End(value, keep)
