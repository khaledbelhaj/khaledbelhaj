// fxCombineFolder | Intermediate | Combine every CSV of a folder and keep the file name.
// Example: fxCombineFolder("C:\\Data\\Monthly\\")
// Expected: One table, one extra column
// Watch out: A new column in one file adds nulls to all the others. Combine with fxRequireColumns.
(folder as text) as table =>
    let
        Files = Table.SelectRows(Folder.Files(folder), each Text.Lower([Extension]) = ".csv" and not Text.StartsWith([Name], "~")),
        Read = Table.AddColumn(Files, "Data", each Table.PromoteHeaders(Csv.Document([Content], [Delimiter = ",", Encoding = 65001]), [PromoteAllScalars = true])),
        Tagged = Table.AddColumn(Read, "Tagged", each Table.AddColumn([Data], "Source File", (r) => [Name], type text))
    in
        Table.Combine(Tagged[Tagged])
