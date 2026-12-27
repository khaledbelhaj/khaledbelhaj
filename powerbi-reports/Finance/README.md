# Finance · Étude de cas Power BI

Le contrôle de gestion suit budget, dépenses et engagements par direction et par nature.

![Maquette du tableau de bord Finance](dashboard-design.svg)

*Maquette réalisée hors Power BI à partir du jeu de données fictif. Ce n'est pas une capture de rapport.*

## Le cas en bref

| | |
|---|---|
| **Question** | Où agir en premier pour améliorer le consommation budgétaire ? |
| **Résultat 2025** | 98,56 %, contre 96,92 % en 2024. Cible : 100 % |
| **Ce que le total cache** | Industrielle / Énergie décroche depuis juillet : 97,41 % puis 125,75 % |
| **Décision proposée** | Demander à la direction industrielle un reste à dépenser sur l'énergie avant la révision budgétaire. |
| **Ce que les données ne disent pas** | La cause. À vérifier : une hausse du tarif, une hausse de production ou une facture rattachée au mauvais mois |

## Parcours

1. [ATELIER.md](ATELIER.md) · découverte en 25 minutes sur 6 lignes intégrées au code.
2. [dataset.csv](dataset.csv) et [transformations.pq](transformations.pq) · 288 lignes, chargement contrôlé.
3. [data-model.md](data-model.md) · grain, calendrier et relation.
4. [measures.dax](measures.dax) et [kpi-catalogue.md](kpi-catalogue.md) · dix mesures et leurs définitions.
5. [exercices.md](exercices.md), puis [solutions.md](solutions.md) · cinq exercices corrigés.
6. [analysis.sql](analysis.sql) · contrôle indépendant des résultats.

## Rapports possibles dans ce domaine

- Tableau de bord financier global
- Suivi des revenus et dépenses
- Analyse des flux de trésorerie
- Budget vs réalité
- Indicateurs financiers clés (ROI, marge, rentabilité)
- Bilan financier périodique

[Tous les domaines](../README.md) · [Bibliothèque DAX](../../dax-library/README.md) · [Profil](../../README.md)
