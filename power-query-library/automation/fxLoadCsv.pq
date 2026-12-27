// fxLoadCsv | Beginner | Load a CSV with explicit encoding, separator and types.
// Example: fxLoadCsv(DataFolder, "dim_grande_famille.csv", {{"Code GF", type text}})
// Expected: 5 rows
// Watch out: Automatic type detection reads 200 rows only.
(folder as text, file as text, types as list) as table =>
    let
        Source = Csv.Document(File.Contents(folder & file), [Delimiter = ",", Encoding = 65001, QuoteStyle = QuoteStyle.Csv]),
        Promoted = Table.PromoteHeaders(Source, [PromoteAllScalars = true]),
        Typed = Table.TransformColumnTypes(Promoted, types, "en-US")
    in
        Typed
