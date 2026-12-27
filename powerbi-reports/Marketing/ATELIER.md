# Marketing · Quel canal acquiert des prospects au moindre coût ?

**Atelier Power BI · 25 min · Niveau intermédiaire**  
Khaled Belhaj · Microsoft Certified Trainer · GOLD REPORT Consulting

> Simulation pédagogique · Janvier à mars 2026 · Données fictives

## 1. Définir le KPI

**Coût par prospect en TND** = Cout ÷ Prospects. Le coût correspond aux dépenses média du mois. Chaque prospect est attribué à un seul canal selon une règle commune.

Une ligne représente un segment sur un mois. Avant de calculer, formulez une hypothèse sur le segment à examiner en priorité.

## 2. Charger les données · 5 min

Dans Power BI Desktop, créez une requête vide. Ouvrez l’éditeur avancé, remplacez le contenu par le code M ci-dessous et nommez la requête **Pilotage**. Fermez et appliquez.

```powerquery
let
    Source = #table(
        type table [Mois = date, Segment = text, Cout = Int64.Type, Prospects = Int64.Type],
        {
            {#date(2026, 1, 1), "Recherche", 1200, 60},
            {#date(2026, 1, 1), "Social", 600, 20},
            {#date(2026, 2, 1), "Recherche", 1800, 100},
            {#date(2026, 2, 1), "Social", 900, 30},
            {#date(2026, 3, 1), "Recherche", 1000, 40},
            {#date(2026, 3, 1), "Social", 500, 10}
        }
    )
in
    Source
```

## 3. Construire le tableau de bord · 10 min

Créez les mesures séparément. Adaptez les séparateurs à votre configuration DAX.

```dax
Total Cout = SUM ( Pilotage[Cout] )

Total Prospects = SUM ( Pilotage[Prospects] )

Indicateur = DIVIDE ( [Total Cout], [Total Prospects] )

Reference segments = CALCULATE ( [Indicateur], REMOVEFILTERS ( Pilotage[Segment] ) )
```

1. Formatez les deux dernières mesures en nombre décimal avec le suffixe TND à deux décimales.
2. Créez une matrice avec Segment en lignes, Mois en colonnes et les deux totaux ainsi que l’indicateur en valeurs. Utilisez la date sans hiérarchie.
3. Ajoutez une courbe mensuelle avec Indicateur et Reference segments. Filtrez sur **Recherche**. La référence doit conserver les deux segments et suivre le mois sélectionné.

## 4. Défendre une décision · 10 min

**Doubler le budget du canal le moins cher est-il justifié ?** Appuyez votre réponse sur un volume et un ratio. Expliquez pourquoi une moyenne simple des ratios mensuels peut être trompeuse.

<details>
<summary>Corrigé et points de contrôle</summary>

| Segment | Cout | Prospects | Coût par prospect en TND |
|---|---:|---:|---:|
| Recherche | 4000 | 200 | 20,00 TND |
| Social | 2000 | 60 | 33,33 TND |
| Ensemble | 6000 | 260 | 23,08 TND |

Recherche coûte 20 TND par prospect. Social dépasse 33 TND. Comparer ensuite le taux de signature et la marge avant de déplacer le budget.

En janvier, le premier segment affiche **20,00 TND** et la référence **22,50 TND**. Le total est recalculé à partir des sommes pour respecter les différences de volume.

**Pour approfondir** — enrichir la source avec les informations suivantes avant de tester une explication causale — clients signés et marge par canal.

</details>

**Barème sur 4** — un point par résultat démontré (six lignes, total correct, référence stable sous filtre Segment, décision argumentée).

[Catalogue des ateliers](../README.md) · [Profil du formateur](../../README.md)
