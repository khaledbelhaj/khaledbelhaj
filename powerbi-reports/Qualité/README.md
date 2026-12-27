# Qualité · Étude de cas Power BI

Un industriel tunisien contrôle ses pièces en fin de ligne. La direction qualité veut savoir où agir en premier.

![Maquette du tableau de bord Qualité](dashboard-design.svg)

*Maquette réalisée hors Power BI à partir du jeu de données fictif. Ce n'est pas une capture de rapport.*

## Le cas en bref

| | |
|---|---|
| **Question** | Où agir en premier pour améliorer le taux de non-conformité ? |
| **Résultat 2025** | 2,21 %, contre 2,12 % en 2024. Cible : 2 % |
| **Ce que le total cache** | Sfax / Peinture décroche depuis juillet : 1,91 % puis 4,44 % |
| **Décision proposée** | Lancer un plan d'action sur la peinture de Sfax, après vérification de la méthode de contrôle. |
| **Ce que les données ne disent pas** | La cause. À vérifier : un changement de fournisseur de peinture, une dérive de température du four ou un contrôle plus strict |

## Parcours

1. [ATELIER.md](ATELIER.md) · découverte en 25 minutes sur 6 lignes intégrées au code.
2. [dataset.csv](dataset.csv) et [transformations.pq](transformations.pq) · 288 lignes, chargement contrôlé.
3. [data-model.md](data-model.md) · grain, calendrier et relation.
4. [measures.dax](measures.dax) et [kpi-catalogue.md](kpi-catalogue.md) · dix mesures et leurs définitions.
5. [exercices.md](exercices.md), puis [solutions.md](solutions.md) · cinq exercices corrigés.
6. [analysis.sql](analysis.sql) · contrôle indépendant des résultats.

## Rapports possibles dans ce domaine

- Tableau de bord des défauts et non-conformités
- Suivi des audits qualité
- Analyse des retours produits
- Indicateurs de conformité
- Gestion des réclamations clients liées à la qualité
- Six Sigma et amélioration continue

[Tous les domaines](../README.md) · [Bibliothèque DAX](../../dax-library/README.md) · [Profil](../../README.md)
