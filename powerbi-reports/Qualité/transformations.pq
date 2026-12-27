// Qualité | Charge dataset.csv, contrôle le schéma et le grain. Nommer la requête : Faits
// Prérequis : créer un paramètre texte DossierDonnees, terminé par une barre oblique inverse.
// Résultat attendu : 288 lignes (24 mois x 3 x 4), aucune erreur.
let
    Source = Csv.Document(File.Contents(DossierDonnees & "dataset.csv"), [Delimiter = ",", Encoding = 65001, QuoteStyle = QuoteStyle.Csv]),
    EnTetes = Table.PromoteHeaders(Source, [PromoteAllScalars = true]),
    Types = Table.TransformColumnTypes(EnTetes, {{"Mois", type date}, {"Usine", type text}, {"Ligne", type text}, {"PiecesControlees", type number}, {"PiecesNC", type number}, {"CoutNC", type number}, {"PiecesRetouchees", type number}}, "en-US"),
    Doublons = Table.RowCount(Types) - Table.RowCount(Table.Distinct(Types, {"Mois", "Usine", "Ligne"})),
    Incoherences = Table.RowCount(Table.SelectRows(Types, each [PiecesControlees] <= 0 or [PiecesNC] < 0 or [PiecesNC] > [PiecesControlees])),
    Controle = if Doublons > 0 then error "Grain non respecté : doublons Mois / Usine / Ligne"
        else if Incoherences > 0 then error "Valeurs incohérentes entre PiecesNC et PiecesControlees"
        else Types
in
    Controle
