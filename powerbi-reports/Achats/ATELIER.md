# Achats · Faut-il renégocier les délais du fournisseur Atlas ?

**Atelier Power BI · 25 min · Niveau intermédiaire**  
Khaled Belhaj · Microsoft Certified Trainer · GOLD REPORT Consulting

> Simulation pédagogique · Janvier à mars 2026 · Données fictives

## 1. Définir le KPI

**Livraisons en retard** = Retards ÷ Livraisons. Une livraison est en retard si sa réception dépasse la date contractuelle. Les commandes ouvertes sont exclues.

Une ligne représente un segment sur un mois. Avant de calculer, formulez une hypothèse sur le segment à examiner en priorité.

## 2. Charger les données · 5 min

Dans Power BI Desktop, créez une requête vide. Ouvrez l’éditeur avancé, remplacez le contenu par le code M ci-dessous et nommez la requête **Pilotage**. Fermez et appliquez.

```powerquery
let
    Source = #table(
        type table [Mois = date, Segment = text, Retards = Int64.Type, Livraisons = Int64.Type],
        {
            {#date(2026, 1, 1), "Atlas", 6, 60},
            {#date(2026, 1, 1), "Cap Bon", 3, 10},
            {#date(2026, 2, 1), "Atlas", 4, 80},
            {#date(2026, 2, 1), "Cap Bon", 2, 10},
            {#date(2026, 3, 1), "Atlas", 5, 100},
            {#date(2026, 3, 1), "Cap Bon", 1, 10}
        }
    )
in
    Source
```

## 3. Construire le tableau de bord · 10 min

Créez les mesures séparément. Adaptez les séparateurs à votre configuration DAX.

```dax
Total Retards = SUM ( Pilotage[Retards] )

Total Livraisons = SUM ( Pilotage[Livraisons] )

Indicateur = DIVIDE ( [Total Retards], [Total Livraisons] )

Reference segments = CALCULATE ( [Indicateur], REMOVEFILTERS ( Pilotage[Segment] ) )
```

1. Formatez les deux dernières mesures en pourcentage à deux décimales.
2. Créez une matrice avec Segment en lignes, Mois en colonnes et les deux totaux ainsi que l’indicateur en valeurs. Utilisez la date sans hiérarchie.
3. Ajoutez une courbe mensuelle avec Indicateur et Reference segments. Filtrez sur **Atlas**. La référence doit conserver les deux segments et suivre le mois sélectionné.

## 4. Défendre une décision · 10 min

**Quel fournisseur convoquer pour un plan de progrès ?** Appuyez votre réponse sur un volume et un ratio. Expliquez pourquoi une moyenne simple des ratios mensuels peut être trompeuse.

<details>
<summary>Corrigé et points de contrôle</summary>

| Segment | Retards | Livraisons | Livraisons en retard |
|---|---:|---:|---:|
| Atlas | 15 | 240 | 6,25 % |
| Cap Bon | 6 | 30 | 20,00 % |
| Ensemble | 21 | 270 | 7,78 % |

Atlas cumule 15 retards mais Cap Bon enregistre 6 retards sur 30. Distinguer impact en volume et fiabilité contractuelle avant de négocier.

En janvier, le premier segment affiche **10,00 %** et la référence **12,86 %**. Le total est recalculé à partir des sommes pour respecter les différences de volume.

**Pour approfondir** — enrichir la source avec les informations suivantes avant de tester une explication causale — jours de retard et criticité des articles.

</details>

**Barème sur 4** — un point par résultat démontré (six lignes, total correct, référence stable sous filtre Segment, décision argumentée).

[Catalogue des ateliers](../README.md) · [Profil du formateur](../../README.md)
