// Vente | Charge dataset.csv, contrôle le schéma et le grain. Nommer la requête : Faits
// Prérequis : créer un paramètre texte DossierDonnees, terminé par une barre oblique inverse.
// Résultat attendu : 288 lignes (24 mois x 3 x 4), aucune erreur.
let
    Source = Csv.Document(File.Contents(DossierDonnees & "dataset.csv"), [Delimiter = ",", Encoding = 65001, QuoteStyle = QuoteStyle.Csv]),
    EnTetes = Table.PromoteHeaders(Source, [PromoteAllScalars = true]),
    Types = Table.TransformColumnTypes(EnTetes, {{"Mois", type date}, {"Region", type text}, {"Gamme", type text}, {"CANet", type number}, {"MargeBrute", type number}, {"Remises", type number}, {"Quantite", type number}}, "en-US"),
    Doublons = Table.RowCount(Types) - Table.RowCount(Table.Distinct(Types, {"Mois", "Region", "Gamme"})),
    Incoherences = Table.RowCount(Table.SelectRows(Types, each [CANet] <= 0 or [MargeBrute] < 0 or [MargeBrute] > [CANet])),
    Controle = if Doublons > 0 then error "Grain non respecté : doublons Mois / Region / Gamme"
        else if Incoherences > 0 then error "Valeurs incohérentes entre MargeBrute et CANet"
        else Types
in
    Controle
