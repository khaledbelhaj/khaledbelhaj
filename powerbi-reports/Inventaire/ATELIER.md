# Inventaire · Où renforcer les comptages tournants ?

**Atelier Power BI · 25 min · Niveau intermédiaire**  
Khaled Belhaj · Microsoft Certified Trainer · GOLD REPORT Consulting

> Simulation pédagogique · Janvier à mars 2026 · Données fictives

## 1. Définir le KPI

**Exactitude du stock** = Conformes ÷ References. Une référence est conforme si la quantité physique égale la quantité système au moment du comptage. Une référence recomptée le mois suivant constitue une nouvelle observation.

Une ligne représente un segment sur un mois. Avant de calculer, formulez une hypothèse sur le segment à examiner en priorité.

## 2. Charger les données · 5 min

Dans Power BI Desktop, créez une requête vide. Ouvrez l’éditeur avancé, remplacez le contenu par le code M ci-dessous et nommez la requête **Pilotage**. Fermez et appliquez.

```powerquery
let
    Source = #table(
        type table [Mois = date, Segment = text, Conformes = Int64.Type, References = Int64.Type],
        {
            {#date(2026, 1, 1), "Depot Nord", 196, 200},
            {#date(2026, 1, 1), "Depot Sud", 44, 50},
            {#date(2026, 2, 1), "Depot Nord", 294, 300},
            {#date(2026, 2, 1), "Depot Sud", 48, 50},
            {#date(2026, 3, 1), "Depot Nord", 245, 250},
            {#date(2026, 3, 1), "Depot Sud", 46, 50}
        }
    )
in
    Source
```

## 3. Construire le tableau de bord · 10 min

Créez les mesures séparément. Adaptez les séparateurs à votre configuration DAX.

```dax
Total Conformes = SUM ( Pilotage[Conformes] )

Total References = SUM ( Pilotage[References] )

Indicateur = DIVIDE ( [Total Conformes], [Total References] )

Reference segments = CALCULATE ( [Indicateur], REMOVEFILTERS ( Pilotage[Segment] ) )
```

1. Formatez les deux dernières mesures en pourcentage à deux décimales.
2. Créez une matrice avec Segment en lignes, Mois en colonnes et les deux totaux ainsi que l’indicateur en valeurs. Utilisez la date sans hiérarchie.
3. Ajoutez une courbe mensuelle avec Indicateur et Reference segments. Filtrez sur **Depot Nord**. La référence doit conserver les deux segments et suivre le mois sélectionné.

## 4. Défendre une décision · 10 min

**Quel dépôt affiche le plus de différences en nombre de contrôles ?** Appuyez votre réponse sur un volume et un ratio. Expliquez pourquoi une moyenne simple des ratios mensuels peut être trompeuse.

<details>
<summary>Corrigé et points de contrôle</summary>

| Segment | Conformes | References | Exactitude du stock |
|---|---:|---:|---:|
| Depot Nord | 735 | 750 | 98,00 % |
| Depot Sud | 138 | 150 | 92,00 % |
| Ensemble | 873 | 900 | 97,00 % |

Nord a 15 écarts et Sud 12. Le taux de conformité inférieur de Sud justifie un contrôle ciblé. Mesurer ensuite la valeur des écarts.

En janvier, le premier segment affiche **98,00 %** et la référence **96,00 %**. Le total est recalculé à partir des sommes pour respecter les différences de volume.

**Pour approfondir** — enrichir la source avec les informations suivantes avant de tester une explication causale — coût unitaire et quantité manquante.

</details>

**Barème sur 4** — un point par résultat démontré (six lignes, total correct, référence stable sous filtre Segment, décision argumentée).

[Catalogue des ateliers](../README.md) · [Profil du formateur](../../README.md)
