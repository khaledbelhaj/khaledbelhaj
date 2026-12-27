// RH | Charge dataset.csv, contrôle le schéma et le grain. Nommer la requête : Faits
// Prérequis : créer un paramètre texte DossierDonnees, terminé par une barre oblique inverse.
// Résultat attendu : 288 lignes (24 mois x 3 x 4), aucune erreur.
let
    Source = Csv.Document(File.Contents(DossierDonnees & "dataset.csv"), [Delimiter = ",", Encoding = 65001, QuoteStyle = QuoteStyle.Csv]),
    EnTetes = Table.PromoteHeaders(Source, [PromoteAllScalars = true]),
    Types = Table.TransformColumnTypes(EnTetes, {{"Mois", type date}, {"Site", type text}, {"Metier", type text}, {"HeuresPrevues", type number}, {"HeuresAbsence", type number}, {"Effectif", type number}, {"Departs", type number}}, "en-US"),
    Doublons = Table.RowCount(Types) - Table.RowCount(Table.Distinct(Types, {"Mois", "Site", "Metier"})),
    Incoherences = Table.RowCount(Table.SelectRows(Types, each [HeuresPrevues] <= 0 or [HeuresAbsence] < 0 or [HeuresAbsence] > [HeuresPrevues])),
    Controle = if Doublons > 0 then error "Grain non respecté : doublons Mois / Site / Metier"
        else if Incoherences > 0 then error "Valeurs incohérentes entre HeuresAbsence et HeuresPrevues"
        else Types
in
    Controle
