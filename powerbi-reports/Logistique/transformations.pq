// Logistique | Charge dataset.csv, contrôle le schéma et le grain. Nommer la requête : Faits
// Prérequis : créer un paramètre texte DossierDonnees, terminé par une barre oblique inverse.
// Résultat attendu : 288 lignes (24 mois x 3 x 4), aucune erreur.
let
    Source = Csv.Document(File.Contents(DossierDonnees & "dataset.csv"), [Delimiter = ",", Encoding = 65001, QuoteStyle = QuoteStyle.Csv]),
    EnTetes = Table.PromoteHeaders(Source, [PromoteAllScalars = true]),
    Types = Table.TransformColumnTypes(EnTetes, {{"Mois", type date}, {"Zone", type text}, {"Transporteur", type text}, {"CommandesDues", type number}, {"CompletesATemps", type number}, {"CoutTransport", type number}, {"Colis", type number}}, "en-US"),
    Doublons = Table.RowCount(Types) - Table.RowCount(Table.Distinct(Types, {"Mois", "Zone", "Transporteur"})),
    Incoherences = Table.RowCount(Table.SelectRows(Types, each [CommandesDues] <= 0 or [CompletesATemps] < 0 or [CompletesATemps] > [CommandesDues])),
    Controle = if Doublons > 0 then error "Grain non respecté : doublons Mois / Zone / Transporteur"
        else if Incoherences > 0 then error "Valeurs incohérentes entre CompletesATemps et CommandesDues"
        else Types
in
    Controle
