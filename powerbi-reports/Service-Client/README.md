# Service-Client · Étude de cas Power BI

Un centre de support suit la part des tickets traités dans le délai promis.

![Maquette du tableau de bord Service-Client](dashboard-design.svg)

*Maquette réalisée hors Power BI à partir du jeu de données fictif. Ce n'est pas une capture de rapport.*

## Le cas en bref

| | |
|---|---|
| **Question** | Où agir en premier pour améliorer le respect du sla ? |
| **Résultat 2025** | 86,04 %, contre 87,31 % en 2024. Cible : 85 % |
| **Ce que le total cache** | Technique / Email décroche depuis juillet : 86,86 % puis 60,78 % |
| **Décision proposée** | Réaffecter deux agents du chat vers les emails techniques et mesurer l'effet sur quatre semaines. |
| **Ce que les données ne disent pas** | La cause. À vérifier : une nouvelle version du produit, un poste vacant ou une file mal routée |

## Parcours

1. [ATELIER.md](ATELIER.md) · découverte en 25 minutes sur 6 lignes intégrées au code.
2. [dataset.csv](dataset.csv) et [transformations.pq](transformations.pq) · 288 lignes, chargement contrôlé.
3. [data-model.md](data-model.md) · grain, calendrier et relation.
4. [measures.dax](measures.dax) et [kpi-catalogue.md](kpi-catalogue.md) · dix mesures et leurs définitions.
5. [exercices.md](exercices.md), puis [solutions.md](solutions.md) · cinq exercices corrigés.
6. [analysis.sql](analysis.sql) · contrôle indépendant des résultats.

## Rapports possibles dans ce domaine

- Tableau de bord support client
- Suivi des tickets et réclamations
- Analyse de satisfaction client (NPS, CSAT)
- Temps de réponse et résolution
- Indicateurs de qualité de service
- Gestion des retours et réclamations

[Tous les domaines](../README.md) · [Bibliothèque DAX](../../dax-library/README.md) · [Profil](../../README.md)
