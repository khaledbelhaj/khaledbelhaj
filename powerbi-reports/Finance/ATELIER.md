# Finance · Quels centres dépassent leur enveloppe ?

**Atelier Power BI · 25 min · Niveau intermédiaire**  
Khaled Belhaj · Microsoft Certified Trainer · GOLD REPORT Consulting

> Simulation pédagogique · Janvier à mars 2026 · Données fictives

## 1. Définir le KPI

**Consommation budgétaire** = Depenses ÷ Budget. Montants en TND. Le budget est attribué une fois par centre et par mois. Un taux supérieur à 100 % signale un dépassement.

Une ligne représente un segment sur un mois. Avant de calculer, formulez une hypothèse sur le segment à examiner en priorité.

## 2. Charger les données · 5 min

Dans Power BI Desktop, créez une requête vide. Ouvrez l’éditeur avancé, remplacez le contenu par le code M ci-dessous et nommez la requête **Pilotage**. Fermez et appliquez.

```powerquery
let
    Source = #table(
        type table [Mois = date, Segment = text, Depenses = Int64.Type, Budget = Int64.Type],
        {
            {#date(2026, 1, 1), "East", 9600, 10000},
            {#date(2026, 1, 1), "West", 8800, 8000},
            {#date(2026, 2, 1), "East", 13800, 12000},
            {#date(2026, 2, 1), "West", 8700, 9000},
            {#date(2026, 3, 1), "East", 9900, 11000},
            {#date(2026, 3, 1), "West", 500, 0}
        }
    )
in
    Source
```

## 3. Construire le tableau de bord · 10 min

Créez les mesures séparément. Adaptez les séparateurs à votre configuration DAX.

```dax
Total Depenses = SUM ( Pilotage[Depenses] )

Total Budget = SUM ( Pilotage[Budget] )

Indicateur = DIVIDE ( [Total Depenses], [Total Budget] )

Reference segments = CALCULATE ( [Indicateur], REMOVEFILTERS ( Pilotage[Segment] ) )
```

1. Formatez les deux dernières mesures en pourcentage à deux décimales.
2. Créez une matrice avec Segment en lignes, Mois en colonnes et les deux totaux ainsi que l’indicateur en valeurs. Utilisez la date sans hiérarchie.
3. Ajoutez une courbe mensuelle avec Indicateur et Reference segments. Filtrez sur **East**. La référence doit conserver les deux segments et suivre le mois sélectionné.

## 4. Défendre une décision · 10 min

**Pourquoi le taux de West en mars doit-il rester vide ?** Appuyez votre réponse sur un volume et un ratio. Expliquez pourquoi une moyenne simple des ratios mensuels peut être trompeuse.

<details>
<summary>Corrigé et points de contrôle</summary>

| Segment | Depenses | Budget | Consommation budgétaire |
|---|---:|---:|---:|
| East | 33300 | 33000 | 100,91 % |
| West | 18000 | 17000 | 105,88 % |
| Ensemble | 51300 | 50000 | 102,60 % |

West dépense 500 TND sans budget en mars. Le taux est indéfini. Afficher en parallèle les dépenses hors budget. Le trimestre dépasse le budget de 1 300 TND.

En janvier, le premier segment affiche **96,00 %** et la référence **102,22 %**. Le total est recalculé à partir des sommes pour respecter les différences de volume.

**Pour approfondir** — enrichir la source avec les informations suivantes avant de tester une explication causale — autorisation de dépense et centre de coût.

</details>

**Barème sur 4** — un point par résultat démontré (six lignes, total correct, référence stable sous filtre Segment, décision argumentée).

[Catalogue des ateliers](../README.md) · [Profil du formateur](../../README.md)
