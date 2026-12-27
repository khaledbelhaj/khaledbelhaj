# Commerce · Quelle boutique transforme le mieux son trafic ?

**Atelier Power BI · 25 min · Niveau intermédiaire**  
Khaled Belhaj · Microsoft Certified Trainer · GOLD REPORT Consulting

> Simulation pédagogique · Janvier à mars 2026 · Données fictives

## 1. Définir le KPI

**Conversion en magasin** = Acheteurs ÷ Visiteurs. Une visite convertie compte une fois, même si elle génère plusieurs tickets. Les visites sont dédupliquées au sein de chaque passage.

Une ligne représente un segment sur un mois. Avant de calculer, formulez une hypothèse sur le segment à examiner en priorité.

## 2. Charger les données · 5 min

Dans Power BI Desktop, créez une requête vide. Ouvrez l’éditeur avancé, remplacez le contenu par le code M ci-dessous et nommez la requête **Pilotage**. Fermez et appliquez.

```powerquery
let
    Source = #table(
        type table [Mois = date, Segment = text, Acheteurs = Int64.Type, Visiteurs = Int64.Type],
        {
            {#date(2026, 1, 1), "Tunis", 90, 900},
            {#date(2026, 1, 1), "Sousse", 40, 200},
            {#date(2026, 2, 1), "Tunis", 120, 1000},
            {#date(2026, 2, 1), "Sousse", 42, 200},
            {#date(2026, 3, 1), "Tunis", 110, 1100},
            {#date(2026, 3, 1), "Sousse", 38, 200}
        }
    )
in
    Source
```

## 3. Construire le tableau de bord · 10 min

Créez les mesures séparément. Adaptez les séparateurs à votre configuration DAX.

```dax
Total Acheteurs = SUM ( Pilotage[Acheteurs] )

Total Visiteurs = SUM ( Pilotage[Visiteurs] )

Indicateur = DIVIDE ( [Total Acheteurs], [Total Visiteurs] )

Reference segments = CALCULATE ( [Indicateur], REMOVEFILTERS ( Pilotage[Segment] ) )
```

1. Formatez les deux dernières mesures en pourcentage à deux décimales.
2. Créez une matrice avec Segment en lignes, Mois en colonnes et les deux totaux ainsi que l’indicateur en valeurs. Utilisez la date sans hiérarchie.
3. Ajoutez une courbe mensuelle avec Indicateur et Reference segments. Filtrez sur **Tunis**. La référence doit conserver les deux segments et suivre le mois sélectionné.

## 4. Défendre une décision · 10 min

**Une affluence supérieure garantit-elle une meilleure conversion ?** Appuyez votre réponse sur un volume et un ratio. Expliquez pourquoi une moyenne simple des ratios mensuels peut être trompeuse.

<details>
<summary>Corrigé et points de contrôle</summary>

| Segment | Acheteurs | Visiteurs | Conversion en magasin |
|---|---:|---:|---:|
| Tunis | 320 | 3000 | 10,67 % |
| Sousse | 120 | 600 | 20,00 % |
| Ensemble | 440 | 3600 | 12,22 % |

Tunis attire davantage de visiteurs. Sousse transforme une visite sur cinq. Observer le parcours en boutique avant de généraliser sa méthode.

En janvier, le premier segment affiche **10,00 %** et la référence **11,82 %**. Le total est recalculé à partir des sommes pour respecter les différences de volume.

**Pour approfondir** — enrichir la source avec les informations suivantes avant de tester une explication causale — créneau horaire et présence des vendeurs.

</details>

**Barème sur 4** — un point par résultat démontré (six lignes, total correct, référence stable sous filtre Segment, décision argumentée).

[Catalogue des ateliers](../README.md) · [Profil du formateur](../../README.md)
