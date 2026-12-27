# Vente · Étude de cas Power BI

La direction commerciale suit le chiffre d'affaires net, la marge brute et les remises par gamme.

![Maquette du tableau de bord Vente](dashboard-design.svg)

*Maquette réalisée hors Power BI à partir du jeu de données fictif. Ce n'est pas une capture de rapport.*

## Le cas en bref

| | |
|---|---|
| **Question** | Où agir en premier pour améliorer le taux de marge ? |
| **Résultat 2025** | 28,23 %, contre 29,04 % en 2024. Cible : 25 % |
| **Ce que le total cache** | Centre / Pro décroche depuis juillet : 32,74 % puis 19,60 % |
| **Décision proposée** | Soumettre les remises Pro du Centre à validation et revoir le coût d'achat. |
| **Ce que les données ne disent pas** | La cause. À vérifier : une guerre de prix locale, un coût d'achat en hausse ou un mix de produits moins rentable |

## Parcours

1. [ATELIER.md](ATELIER.md) · découverte en 25 minutes sur 6 lignes intégrées au code.
2. [dataset.csv](dataset.csv) et [transformations.pq](transformations.pq) · 288 lignes, chargement contrôlé.
3. [data-model.md](data-model.md) · grain, calendrier et relation.
4. [measures.dax](measures.dax) et [kpi-catalogue.md](kpi-catalogue.md) · dix mesures et leurs définitions.
5. [exercices.md](exercices.md), puis [solutions.md](solutions.md) · cinq exercices corrigés.
6. [analysis.sql](analysis.sql) · contrôle indépendant des résultats.

## Rapports possibles dans ce domaine

- Tableau de bord des ventes par période
- Analyse des performances commerciales
- Suivi des clients et commandes
- Prévisions de ventes
- Indicateurs de rentabilité

[Tous les domaines](../README.md) · [Bibliothèque DAX](../../dax-library/README.md) · [Profil](../../README.md)
