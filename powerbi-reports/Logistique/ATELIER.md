# Logistique · Les expéditions respectent-elles la promesse client ?

**Atelier Power BI · 25 min · Niveau intermédiaire**  
Khaled Belhaj · Microsoft Certified Trainer · GOLD REPORT Consulting

> Simulation pédagogique · Janvier à mars 2026 · Données fictives

## 1. Définir le KPI

**OTIF** = CompletesATemps ÷ CommandesDues. Une commande due compte une fois. Elle est OTIF si elle est livrée à la fois intégralement et à temps. Les commandes échues non livrées restent au dénominateur.

Une ligne représente un segment sur un mois. Avant de calculer, formulez une hypothèse sur le segment à examiner en priorité.

## 2. Charger les données · 5 min

Dans Power BI Desktop, créez une requête vide. Ouvrez l’éditeur avancé, remplacez le contenu par le code M ci-dessous et nommez la requête **Pilotage**. Fermez et appliquez.

```powerquery
let
    Source = #table(
        type table [Mois = date, Segment = text, CompletesATemps = Int64.Type, CommandesDues = Int64.Type],
        {
            {#date(2026, 1, 1), "Zone Est", 90, 100},
            {#date(2026, 1, 1), "Zone Ouest", 17, 20},
            {#date(2026, 2, 1), "Zone Est", 184, 200},
            {#date(2026, 2, 1), "Zone Ouest", 18, 20},
            {#date(2026, 3, 1), "Zone Est", 141, 150},
            {#date(2026, 3, 1), "Zone Ouest", 19, 20}
        }
    )
in
    Source
```

## 3. Construire le tableau de bord · 10 min

Créez les mesures séparément. Adaptez les séparateurs à votre configuration DAX.

```dax
Total CompletesATemps = SUM ( Pilotage[CompletesATemps] )

Total CommandesDues = SUM ( Pilotage[CommandesDues] )

Indicateur = DIVIDE ( [Total CompletesATemps], [Total CommandesDues] )

Reference segments = CALCULATE ( [Indicateur], REMOVEFILTERS ( Pilotage[Segment] ) )
```

1. Formatez les deux dernières mesures en pourcentage à deux décimales.
2. Créez une matrice avec Segment en lignes, Mois en colonnes et les deux totaux ainsi que l’indicateur en valeurs. Utilisez la date sans hiérarchie.
3. Ajoutez une courbe mensuelle avec Indicateur et Reference segments. Filtrez sur **Zone Est**. La référence doit conserver les deux segments et suivre le mois sélectionné.

## 4. Défendre une décision · 10 min

**Peut-on déduire la cause des échecs du seul taux OTIF ?** Appuyez votre réponse sur un volume et un ratio. Expliquez pourquoi une moyenne simple des ratios mensuels peut être trompeuse.

<details>
<summary>Corrigé et points de contrôle</summary>

| Segment | CompletesATemps | CommandesDues | OTIF |
|---|---:|---:|---:|
| Zone Est | 415 | 450 | 92,22 % |
| Zone Ouest | 54 | 60 | 90,00 % |
| Ensemble | 469 | 510 | 91,96 % |

Est totalise 35 échecs contre 6 pour Ouest. Ouest termine mars à 95 %. Séparer les retards des livraisons incomplètes avant d’attribuer les écarts au transport.

En janvier, le premier segment affiche **90,00 %** et la référence **89,17 %**. Le total est recalculé à partir des sommes pour respecter les différences de volume.

**Pour approfondir** — enrichir la source avec les informations suivantes avant de tester une explication causale — date promise, date réelle et quantité livrée.

</details>

**Barème sur 4** — un point par résultat démontré (six lignes, total correct, référence stable sous filtre Segment, décision argumentée).

[Catalogue des ateliers](../README.md) · [Profil du formateur](../../README.md)
