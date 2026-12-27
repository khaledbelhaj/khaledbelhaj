# RH · Comment comparer les absences de deux sites ?

**Atelier Power BI · 25 min · Niveau intermédiaire**  
Khaled Belhaj · Microsoft Certified Trainer · GOLD REPORT Consulting

> Simulation pédagogique · Janvier à mars 2026 · Données fictives

## 1. Définir le KPI

**Absentéisme horaire** = HeuresAbsence ÷ HeuresPrevues. Heures agrégées par site. Les congés planifiés sont exclus des heures prévues et des absences. Aucune donnée individuelle.

Une ligne représente un segment sur un mois. Avant de calculer, formulez une hypothèse sur le segment à examiner en priorité.

## 2. Charger les données · 5 min

Dans Power BI Desktop, créez une requête vide. Ouvrez l’éditeur avancé, remplacez le contenu par le code M ci-dessous et nommez la requête **Pilotage**. Fermez et appliquez.

```powerquery
let
    Source = #table(
        type table [Mois = date, Segment = text, HeuresAbsence = Int64.Type, HeuresPrevues = Int64.Type],
        {
            {#date(2026, 1, 1), "Site A", 80, 2000},
            {#date(2026, 1, 1), "Site B", 30, 500},
            {#date(2026, 2, 1), "Site A", 60, 2000},
            {#date(2026, 2, 1), "Site B", 25, 500},
            {#date(2026, 3, 1), "Site A", 100, 2000},
            {#date(2026, 3, 1), "Site B", 20, 500}
        }
    )
in
    Source
```

## 3. Construire le tableau de bord · 10 min

Créez les mesures séparément. Adaptez les séparateurs à votre configuration DAX.

```dax
Total HeuresAbsence = SUM ( Pilotage[HeuresAbsence] )

Total HeuresPrevues = SUM ( Pilotage[HeuresPrevues] )

Indicateur = DIVIDE ( [Total HeuresAbsence], [Total HeuresPrevues] )

Reference segments = CALCULATE ( [Indicateur], REMOVEFILTERS ( Pilotage[Segment] ) )
```

1. Formatez les deux dernières mesures en pourcentage à deux décimales.
2. Créez une matrice avec Segment en lignes, Mois en colonnes et les deux totaux ainsi que l’indicateur en valeurs. Utilisez la date sans hiérarchie.
3. Ajoutez une courbe mensuelle avec Indicateur et Reference segments. Filtrez sur **Site A**. La référence doit conserver les deux segments et suivre le mois sélectionné.

## 4. Défendre une décision · 10 min

**Quel site progresse sur les trois mois ?** Appuyez votre réponse sur un volume et un ratio. Expliquez pourquoi une moyenne simple des ratios mensuels peut être trompeuse.

<details>
<summary>Corrigé et points de contrôle</summary>

| Segment | HeuresAbsence | HeuresPrevues | Absentéisme horaire |
|---|---:|---:|---:|
| Site A | 240 | 6000 | 4,00 % |
| Site B | 75 | 1500 | 5,00 % |
| Ensemble | 315 | 7500 | 4,20 % |

Le taux de B passe de 6 % à 4 %. A atteint 5 % en mars. Examiner les conditions de planification au niveau collectif sans inférer de causes individuelles.

En janvier, le premier segment affiche **4,00 %** et la référence **4,40 %**. Le total est recalculé à partir des sommes pour respecter les différences de volume.

**Pour approfondir** — enrichir la source avec les informations suivantes avant de tester une explication causale — charge prévue et calendrier des équipes.

</details>

**Barème sur 4** — un point par résultat démontré (six lignes, total correct, référence stable sous filtre Segment, décision argumentée).

[Catalogue des ateliers](../README.md) · [Profil du formateur](../../README.md)
