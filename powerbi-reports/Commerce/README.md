# Commerce · Étude de cas Power BI

Une enseigne compte les visiteurs à l'entrée et rapproche ce flux des tickets de caisse.

![Maquette du tableau de bord Commerce](dashboard-design.svg)

*Maquette réalisée hors Power BI à partir du jeu de données fictif. Ce n'est pas une capture de rapport.*

## Le cas en bref

| | |
|---|---|
| **Question** | Où agir en premier pour améliorer le taux de conversion ? |
| **Résultat 2025** | 18,65 %, contre 19,04 % en 2024. Cible : 16 % |
| **Ce que le total cache** | Sahel / Galerie décroche depuis juillet : 19,33 % puis 10,62 % |
| **Décision proposée** | Vérifier d'abord le compteur de la galerie du Sahel, puis le planning des vendeurs. |
| **Ce que les données ne disent pas** | La cause. À vérifier : des ruptures de stock, un manque de vendeurs aux heures de pointe ou un compteur de passage déréglé |

## Parcours

1. [ATELIER.md](ATELIER.md) · découverte en 25 minutes sur 6 lignes intégrées au code.
2. [dataset.csv](dataset.csv) et [transformations.pq](transformations.pq) · 288 lignes, chargement contrôlé.
3. [data-model.md](data-model.md) · grain, calendrier et relation.
4. [measures.dax](measures.dax) et [kpi-catalogue.md](kpi-catalogue.md) · dix mesures et leurs définitions.
5. [exercices.md](exercices.md), puis [solutions.md](solutions.md) · cinq exercices corrigés.
6. [analysis.sql](analysis.sql) · contrôle indépendant des résultats.

## Rapports possibles dans ce domaine

- Tableau de bord des ventes globales
- Analyse par catégorie de produits
- Suivi des marges commerciales
- Performance par canal de distribution
- Indicateurs commerciaux clés

## Fichiers complémentaires

[`Calendrier.xlsx`](Calendrier.xlsx), [`Produits.xlsx`](Produits.xlsx) et [`Clients.xlsx`](Clients.xlsx) servent à s'exercer aux jointures Power Query. Les numéros de téléphone ont été retirés de `Clients.xlsx`.

[Tous les domaines](../README.md) · [Bibliothèque DAX](../../dax-library/README.md) · [Profil](../../README.md)
