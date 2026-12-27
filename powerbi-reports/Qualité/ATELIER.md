# Qualité · Quel atelier produit le plus de défauts ?

**Atelier Power BI · 25 min · Niveau intermédiaire**  
Khaled Belhaj · Microsoft Certified Trainer · GOLD REPORT Consulting

> Simulation pédagogique · Janvier à mars 2026 · Données fictives

## 1. Définir le KPI

**Taux de non-conformité** = PiecesNC ÷ Controlees. Chaque pièce contrôlée est comptée une fois, même si elle présente plusieurs défauts.

Une ligne représente un segment sur un mois. Avant de calculer, formulez une hypothèse sur le segment à examiner en priorité.

## 2. Charger les données · 5 min

Dans Power BI Desktop, créez une requête vide. Ouvrez l’éditeur avancé, remplacez le contenu par le code M ci-dessous et nommez la requête **Pilotage**. Fermez et appliquez.

```powerquery
let
    Source = #table(
        type table [Mois = date, Segment = text, PiecesNC = Int64.Type, Controlees = Int64.Type],
        {
            {#date(2026, 1, 1), "Ligne A", 8, 400},
            {#date(2026, 1, 1), "Ligne B", 6, 100},
            {#date(2026, 2, 1), "Ligne A", 12, 600},
            {#date(2026, 2, 1), "Ligne B", 4, 100},
            {#date(2026, 3, 1), "Ligne A", 10, 500},
            {#date(2026, 3, 1), "Ligne B", 3, 100}
        }
    )
in
    Source
```

## 3. Construire le tableau de bord · 10 min

Créez les mesures séparément. Adaptez les séparateurs à votre configuration DAX.

```dax
Total PiecesNC = SUM ( Pilotage[PiecesNC] )

Total Controlees = SUM ( Pilotage[Controlees] )

Indicateur = DIVIDE ( [Total PiecesNC], [Total Controlees] )

Reference segments = CALCULATE ( [Indicateur], REMOVEFILTERS ( Pilotage[Segment] ) )
```

1. Formatez les deux dernières mesures en pourcentage à deux décimales.
2. Créez une matrice avec Segment en lignes, Mois en colonnes et les deux totaux ainsi que l’indicateur en valeurs. Utilisez la date sans hiérarchie.
3. Ajoutez une courbe mensuelle avec Indicateur et Reference segments. Filtrez sur **Ligne A**. La référence doit conserver les deux segments et suivre le mois sélectionné.

## 4. Défendre une décision · 10 min

**Le volume de rebuts et le taux conduisent-ils à la même priorité ?** Appuyez votre réponse sur un volume et un ratio. Expliquez pourquoi une moyenne simple des ratios mensuels peut être trompeuse.

<details>
<summary>Corrigé et points de contrôle</summary>

| Segment | PiecesNC | Controlees | Taux de non-conformité |
|---|---:|---:|---:|
| Ligne A | 30 | 1500 | 2,00 % |
| Ligne B | 13 | 300 | 4,33 % |
| Ensemble | 43 | 1800 | 2,39 % |

A concentre 30 pièces non conformes contre 13 pour B. B présente pourtant le risque unitaire le plus élevé. Examiner son procédé avant de modifier les seuils de contrôle.

En janvier, le premier segment affiche **2,00 %** et la référence **2,80 %**. Le total est recalculé à partir des sommes pour respecter les différences de volume.

**Pour approfondir** — enrichir la source avec les informations suivantes avant de tester une explication causale — lot et motif du défaut.

</details>

**Barème sur 4** — un point par résultat démontré (six lignes, total correct, référence stable sous filtre Segment, décision argumentée).

[Catalogue des ateliers](../README.md) · [Profil du formateur](../../README.md)
