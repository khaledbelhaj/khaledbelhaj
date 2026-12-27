// Marketing | Charge dataset.csv, contrôle le schéma et le grain. Nommer la requête : Faits
// Prérequis : créer un paramètre texte DossierDonnees, terminé par une barre oblique inverse.
// Résultat attendu : 288 lignes (24 mois x 3 x 4), aucune erreur.
let
    Source = Csv.Document(File.Contents(DossierDonnees & "dataset.csv"), [Delimiter = ",", Encoding = 65001, QuoteStyle = QuoteStyle.Csv]),
    EnTetes = Table.PromoteHeaders(Source, [PromoteAllScalars = true]),
    Types = Table.TransformColumnTypes(EnTetes, {{"Mois", type date}, {"Cible", type text}, {"Canal", type text}, {"Prospects", type number}, {"Clients", type number}, {"Cout", type number}, {"CAAttribue", type number}}, "en-US"),
    Doublons = Table.RowCount(Types) - Table.RowCount(Table.Distinct(Types, {"Mois", "Cible", "Canal"})),
    Incoherences = Table.RowCount(Table.SelectRows(Types, each [Prospects] <= 0 or [Clients] < 0 or [Clients] > [Prospects])),
    Controle = if Doublons > 0 then error "Grain non respecté : doublons Mois / Cible / Canal"
        else if Incoherences > 0 then error "Valeurs incohérentes entre Clients et Prospects"
        else Types
in
    Controle
