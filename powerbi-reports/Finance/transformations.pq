// Finance | Charge dataset.csv, contrôle le schéma et le grain. Nommer la requête : Faits
// Prérequis : créer un paramètre texte DossierDonnees, terminé par une barre oblique inverse.
// Résultat attendu : 288 lignes (24 mois x 3 x 4), aucune erreur.
let
    Source = Csv.Document(File.Contents(DossierDonnees & "dataset.csv"), [Delimiter = ",", Encoding = 65001, QuoteStyle = QuoteStyle.Csv]),
    EnTetes = Table.PromoteHeaders(Source, [PromoteAllScalars = true]),
    Types = Table.TransformColumnTypes(EnTetes, {{"Mois", type date}, {"Direction", type text}, {"Nature", type text}, {"Budget", type number}, {"Depenses", type number}, {"Engagements", type number}, {"NbEcritures", type number}}, "en-US"),
    Doublons = Table.RowCount(Types) - Table.RowCount(Table.Distinct(Types, {"Mois", "Direction", "Nature"})),
    Incoherences = Table.RowCount(Table.SelectRows(Types, each [Budget] <= 0 or [Depenses] < 0)),
    Controle = if Doublons > 0 then error "Grain non respecté : doublons Mois / Direction / Nature"
        else if Incoherences > 0 then error "Valeurs incohérentes entre Depenses et Budget"
        else Types
in
    Controle
