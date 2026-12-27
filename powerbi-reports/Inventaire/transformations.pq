// Inventaire | Charge dataset.csv, contrôle le schéma et le grain. Nommer la requête : Faits
// Prérequis : créer un paramètre texte DossierDonnees, terminé par une barre oblique inverse.
// Résultat attendu : 288 lignes (24 mois x 3 x 4), aucune erreur.
let
    Source = Csv.Document(File.Contents(DossierDonnees & "dataset.csv"), [Delimiter = ",", Encoding = 65001, QuoteStyle = QuoteStyle.Csv]),
    EnTetes = Table.PromoteHeaders(Source, [PromoteAllScalars = true]),
    Types = Table.TransformColumnTypes(EnTetes, {{"Mois", type date}, {"Depot", type text}, {"Famille", type text}, {"ReferencesComptees", type number}, {"ReferencesConformes", type number}, {"ValeurStock", type number}, {"EcartAbsolu", type number}}, "en-US"),
    Doublons = Table.RowCount(Types) - Table.RowCount(Table.Distinct(Types, {"Mois", "Depot", "Famille"})),
    Incoherences = Table.RowCount(Table.SelectRows(Types, each [ReferencesComptees] <= 0 or [ReferencesConformes] < 0 or [ReferencesConformes] > [ReferencesComptees])),
    Controle = if Doublons > 0 then error "Grain non respecté : doublons Mois / Depot / Famille"
        else if Incoherences > 0 then error "Valeurs incohérentes entre ReferencesConformes et ReferencesComptees"
        else Types
in
    Controle
