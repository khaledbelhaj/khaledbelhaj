// Commerce | Charge dataset.csv, contrôle le schéma et le grain. Nommer la requête : Faits
// Prérequis : créer un paramètre texte DossierDonnees, terminé par une barre oblique inverse.
// Résultat attendu : 288 lignes (24 mois x 3 x 4), aucune erreur.
let
    Source = Csv.Document(File.Contents(DossierDonnees & "dataset.csv"), [Delimiter = ",", Encoding = 65001, QuoteStyle = QuoteStyle.Csv]),
    EnTetes = Table.PromoteHeaders(Source, [PromoteAllScalars = true]),
    Types = Table.TransformColumnTypes(EnTetes, {{"Mois", type date}, {"Region", type text}, {"Format", type text}, {"Visiteurs", type number}, {"Acheteurs", type number}, {"CA", type number}, {"Articles", type number}}, "en-US"),
    Doublons = Table.RowCount(Types) - Table.RowCount(Table.Distinct(Types, {"Mois", "Region", "Format"})),
    Incoherences = Table.RowCount(Table.SelectRows(Types, each [Visiteurs] <= 0 or [Acheteurs] < 0 or [Acheteurs] > [Visiteurs])),
    Controle = if Doublons > 0 then error "Grain non respecté : doublons Mois / Region / Format"
        else if Incoherences > 0 then error "Valeurs incohérentes entre Acheteurs et Visiteurs"
        else Types
in
    Controle
