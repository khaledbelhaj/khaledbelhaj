# Inventaire · Étude de cas Power BI

Trois dépôts pratiquent des comptages tournants. Une référence est conforme si la quantité comptée égale la quantité du système.

![Maquette du tableau de bord Inventaire](dashboard-design.svg)

*Maquette réalisée hors Power BI à partir du jeu de données fictif. Ce n'est pas une capture de rapport.*

## Le cas en bref

| | |
|---|---|
| **Question** | Où agir en premier pour améliorer le exactitude du stock ? |
| **Résultat 2025** | 96,10 %, contre 96,64 % en 2024. Cible : 96 % |
| **Ce que le total cache** | Sud / Outillage décroche depuis juillet : 97,13 % puis 87,33 % |
| **Décision proposée** | Doubler la fréquence de comptage de l'outillage au Sud pendant trois mois. |
| **Ce que les données ne disent pas** | La cause. À vérifier : des sorties non enregistrées, des unités de mesure mal converties ou des emplacements partagés |

## Parcours

1. [ATELIER.md](ATELIER.md) · découverte en 25 minutes sur 6 lignes intégrées au code.
2. [dataset.csv](dataset.csv) et [transformations.pq](transformations.pq) · 288 lignes, chargement contrôlé.
3. [data-model.md](data-model.md) · grain, calendrier et relation.
4. [measures.dax](measures.dax) et [kpi-catalogue.md](kpi-catalogue.md) · dix mesures et leurs définitions.
5. [exercices.md](exercices.md), puis [solutions.md](solutions.md) · cinq exercices corrigés.
6. [analysis.sql](analysis.sql) · contrôle indépendant des résultats.

## Rapports possibles dans ce domaine

- Tableau de bord des niveaux de stocks
- Analyse des rotations de produits
- Alertes de rupture de stock
- Valorisation des stocks
- Indicateurs de gestion d'inventaire

[Tous les domaines](../README.md) · [Bibliothèque DAX](../../dax-library/README.md) · [Profil](../../README.md)
