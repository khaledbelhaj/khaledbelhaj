# Marketing · Étude de cas Power BI

L'équipe marketing arbitre son budget entre quatre canaux. Chaque prospect est attribué à un seul canal.

![Maquette du tableau de bord Marketing](dashboard-design.svg)

*Maquette réalisée hors Power BI à partir du jeu de données fictif. Ce n'est pas une capture de rapport.*

## Le cas en bref

| | |
|---|---|
| **Question** | Où agir en premier pour améliorer le taux de transformation ? |
| **Résultat 2025** | 11,32 %, contre 11,65 % en 2024. Cible : 11 % |
| **Ce que le total cache** | PME / Social décroche depuis juillet : 11,71 % puis 5,90 % |
| **Décision proposée** | Geler la hausse de budget Social sur les PME et tester deux ciblages pendant un mois. |
| **Ce que les données ne disent pas** | La cause. À vérifier : un ciblage élargi, un formulaire simplifié qui attire des contacts moins qualifiés ou un suivi commercial plus lent |

## Parcours

1. [ATELIER.md](ATELIER.md) · découverte en 25 minutes sur 6 lignes intégrées au code.
2. [dataset.csv](dataset.csv) et [transformations.pq](transformations.pq) · 288 lignes, chargement contrôlé.
3. [data-model.md](data-model.md) · grain, calendrier et relation.
4. [measures.dax](measures.dax) et [kpi-catalogue.md](kpi-catalogue.md) · dix mesures et leurs définitions.
5. [exercices.md](exercices.md), puis [solutions.md](solutions.md) · cinq exercices corrigés.
6. [analysis.sql](analysis.sql) · contrôle indépendant des résultats.

## Rapports possibles dans ce domaine

- Tableau de bord des campagnes marketing
- Analyse des performances publicitaires
- Suivi des leads et conversions
- ROI marketing par canal
- Engagement réseaux sociaux
- Indicateurs de visibilité et notoriété

[Tous les domaines](../README.md) · [Bibliothèque DAX](../../dax-library/README.md) · [Profil](../../README.md)
