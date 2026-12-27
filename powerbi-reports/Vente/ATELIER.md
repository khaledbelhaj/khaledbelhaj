# Vente · Quelle gamme dégage la meilleure marge ?

**Atelier Power BI · 25 min · Niveau intermédiaire**  
Khaled Belhaj · Microsoft Certified Trainer · GOLD REPORT Consulting

> Simulation pédagogique · Janvier à mars 2026 · Données fictives

## 1. Définir le KPI

**Taux de marge sur CA** = MargeBrute ÷ CANet. Montants en TND hors taxes. La marge brute égale le CA net de remises moins le coût des produits vendus. Le ratio sur CA est aussi appelé taux de marque.

Une ligne représente un segment sur un mois. Avant de calculer, formulez une hypothèse sur le segment à examiner en priorité.

## 2. Charger les données · 5 min

Dans Power BI Desktop, créez une requête vide. Ouvrez l’éditeur avancé, remplacez le contenu par le code M ci-dessous et nommez la requête **Pilotage**. Fermez et appliquez.

```powerquery
let
    Source = #table(
        type table [Mois = date, Segment = text, MargeBrute = Int64.Type, CANet = Int64.Type],
        {
            {#date(2026, 1, 1), "Pro", 2000, 10000},
            {#date(2026, 1, 1), "Standard", 900, 3000},
            {#date(2026, 2, 1), "Pro", 2400, 12000},
            {#date(2026, 2, 1), "Standard", 1400, 4000},
            {#date(2026, 3, 1), "Pro", 1800, 9000},
            {#date(2026, 3, 1), "Standard", 900, 3000}
        }
    )
in
    Source
```

## 3. Construire le tableau de bord · 10 min

Créez les mesures séparément. Adaptez les séparateurs à votre configuration DAX.

```dax
Total MargeBrute = SUM ( Pilotage[MargeBrute] )

Total CANet = SUM ( Pilotage[CANet] )

Indicateur = DIVIDE ( [Total MargeBrute], [Total CANet] )

Reference segments = CALCULATE ( [Indicateur], REMOVEFILTERS ( Pilotage[Segment] ) )
```

1. Formatez les deux dernières mesures en pourcentage à deux décimales.
2. Créez une matrice avec Segment en lignes, Mois en colonnes et les deux totaux ainsi que l’indicateur en valeurs. Utilisez la date sans hiérarchie.
3. Ajoutez une courbe mensuelle avec Indicateur et Reference segments. Filtrez sur **Pro**. La référence doit conserver les deux segments et suivre le mois sélectionné.

## 4. Défendre une décision · 10 min

**Faut-il privilégier la gamme au taux le plus élevé ?** Appuyez votre réponse sur un volume et un ratio. Expliquez pourquoi une moyenne simple des ratios mensuels peut être trompeuse.

<details>
<summary>Corrigé et points de contrôle</summary>

| Segment | MargeBrute | CANet | Taux de marge sur CA |
|---|---:|---:|---:|
| Pro | 6200 | 31000 | 20,00 % |
| Standard | 3200 | 10000 | 32,00 % |
| Ensemble | 9400 | 41000 | 22,93 % |

Standard atteint 32 % du CA. Pro dégage 6 200 TND de marge contre 3 200 TND pour Standard. Examiner les capacités et volumes avant de modifier le mix.

En janvier, le premier segment affiche **20,00 %** et la référence **22,31 %**. Le total est recalculé à partir des sommes pour respecter les différences de volume.

**Pour approfondir** — enrichir la source avec les informations suivantes avant de tester une explication causale — unités vendues et remise moyenne.

</details>

**Barème sur 4** — un point par résultat démontré (six lignes, total correct, référence stable sous filtre Segment, décision argumentée).

[Catalogue des ateliers](../README.md) · [Profil du formateur](../../README.md)
