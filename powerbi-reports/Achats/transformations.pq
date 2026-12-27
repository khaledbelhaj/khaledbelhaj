// Achats | Charge dataset.csv, contrôle le schéma et le grain. Nommer la requête : Faits
// Prérequis : créer un paramètre texte DossierDonnees, terminé par une barre oblique inverse.
// Résultat attendu : 288 lignes (24 mois x 3 x 4), aucune erreur.
let
    Source = Csv.Document(File.Contents(DossierDonnees & "dataset.csv"), [Delimiter = ",", Encoding = 65001, QuoteStyle = QuoteStyle.Csv]),
    EnTetes = Table.PromoteHeaders(Source, [PromoteAllScalars = true]),
    Types = Table.TransformColumnTypes(EnTetes, {{"Mois", type date}, {"Categorie", type text}, {"Fournisseur", type text}, {"Livraisons", type number}, {"Retards", type number}, {"MontantCommande", type number}, {"Economies", type number}}, "en-US"),
    Doublons = Table.RowCount(Types) - Table.RowCount(Table.Distinct(Types, {"Mois", "Categorie", "Fournisseur"})),
    Incoherences = Table.RowCount(Table.SelectRows(Types, each [Livraisons] <= 0 or [Retards] < 0 or [Retards] > [Livraisons])),
    Controle = if Doublons > 0 then error "Grain non respecté : doublons Mois / Categorie / Fournisseur"
        else if Incoherences > 0 then error "Valeurs incohérentes entre Retards et Livraisons"
        else Types
in
    Controle
