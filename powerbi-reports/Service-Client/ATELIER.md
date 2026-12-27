# Service-Client · Quel canal respecte le délai de première réponse ?

**Atelier Power BI · 25 min · Niveau intermédiaire**  
Khaled Belhaj · Microsoft Certified Trainer · GOLD REPORT Consulting

> Simulation pédagogique · Janvier à mars 2026 · Données fictives

## 1. Définir le KPI

**Respect du SLA** = DansDelai ÷ TicketsEchus. Un ticket entre dans le mois où son délai de réponse expire. Les tickets échus sans réponse sont des échecs. Les délais cibles sont propres à chaque canal.

Une ligne représente un segment sur un mois. Avant de calculer, formulez une hypothèse sur le segment à examiner en priorité.

## 2. Charger les données · 5 min

Dans Power BI Desktop, créez une requête vide. Ouvrez l’éditeur avancé, remplacez le contenu par le code M ci-dessous et nommez la requête **Pilotage**. Fermez et appliquez.

```powerquery
let
    Source = #table(
        type table [Mois = date, Segment = text, DansDelai = Int64.Type, TicketsEchus = Int64.Type],
        {
            {#date(2026, 1, 1), "Email", 160, 200},
            {#date(2026, 1, 1), "Chat", 45, 50},
            {#date(2026, 2, 1), "Email", 255, 300},
            {#date(2026, 2, 1), "Chat", 46, 50},
            {#date(2026, 3, 1), "Email", 225, 250},
            {#date(2026, 3, 1), "Chat", 44, 50}
        }
    )
in
    Source
```

## 3. Construire le tableau de bord · 10 min

Créez les mesures séparément. Adaptez les séparateurs à votre configuration DAX.

```dax
Total DansDelai = SUM ( Pilotage[DansDelai] )

Total TicketsEchus = SUM ( Pilotage[TicketsEchus] )

Indicateur = DIVIDE ( [Total DansDelai], [Total TicketsEchus] )

Reference segments = CALCULATE ( [Indicateur], REMOVEFILTERS ( Pilotage[Segment] ) )
```

1. Formatez les deux dernières mesures en pourcentage à deux décimales.
2. Créez une matrice avec Segment en lignes, Mois en colonnes et les deux totaux ainsi que l’indicateur en valeurs. Utilisez la date sans hiérarchie.
3. Ajoutez une courbe mensuelle avec Indicateur et Reference segments. Filtrez sur **Email**. La référence doit conserver les deux segments et suivre le mois sélectionné.

## 4. Défendre une décision · 10 min

**Quel canal traiter d’abord pour réduire le nombre de violations ?** Appuyez votre réponse sur un volume et un ratio. Expliquez pourquoi une moyenne simple des ratios mensuels peut être trompeuse.

<details>
<summary>Corrigé et points de contrôle</summary>

| Segment | DansDelai | TicketsEchus | Respect du SLA |
|---|---:|---:|---:|
| Email | 640 | 750 | 85,33 % |
| Chat | 135 | 150 | 90,00 % |
| Ensemble | 775 | 900 | 86,11 % |

Email compte 110 violations contre 15 pour Chat. Étudier la file Email en priorité et contrôler la baisse de Chat en mars.

En janvier, le premier segment affiche **80,00 %** et la référence **82,00 %**. Le total est recalculé à partir des sommes pour respecter les différences de volume.

**Pour approfondir** — enrichir la source avec les informations suivantes avant de tester une explication causale — heure d’arrivée et niveau de priorité.

</details>

**Barème sur 4** — un point par résultat démontré (six lignes, total correct, référence stable sous filtre Segment, décision argumentée).

[Catalogue des ateliers](../README.md) · [Profil du formateur](../../README.md)
