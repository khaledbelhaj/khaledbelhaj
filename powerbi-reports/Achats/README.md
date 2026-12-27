# Achats · Étude de cas Power BI

Le service achats prépare ses revues fournisseurs. Il dispose des livraisons échues, des retards et des montants commandés.

![Maquette du tableau de bord Achats](dashboard-design.svg)

*Maquette réalisée hors Power BI à partir du jeu de données fictif. Ce n'est pas une capture de rapport.*

## Le cas en bref

| | |
|---|---|
| **Question** | Où agir en premier pour améliorer le taux de livraisons en retard ? |
| **Résultat 2025** | 9,22 %, contre 9,01 % en 2024. Cible : 10 % |
| **Ce que le total cache** | Matières / Cap Bon décroche depuis juillet : 7,59 % puis 18,83 % |
| **Décision proposée** | Convoquer Cap Bon sur les matières, avec les dates de commande en main, et préparer une source alternative. |
| **Ce que les données ne disent pas** | La cause. À vérifier : une rupture chez le sous-traitant de rang 2, des commandes passées trop tard ou un changement de transporteur |

## Parcours

1. [ATELIER.md](ATELIER.md) · découverte en 25 minutes sur 6 lignes intégrées au code.
2. [dataset.csv](dataset.csv) et [transformations.pq](transformations.pq) · 288 lignes, chargement contrôlé.
3. [data-model.md](data-model.md) · grain, calendrier et relation.
4. [measures.dax](measures.dax) et [kpi-catalogue.md](kpi-catalogue.md) · dix mesures et leurs définitions.
5. [exercices.md](exercices.md), puis [solutions.md](solutions.md) · cinq exercices corrigés.
6. [analysis.sql](analysis.sql) · contrôle indépendant des résultats.

## Rapports possibles dans ce domaine

- Tableau de bord des commandes
- Suivi des fournisseurs et performances
- Analyse des prix d'achat
- Gestion des délais de livraison
- Indicateurs de réduction de coûts
- Conformité des fournisseurs

[Tous les domaines](../README.md) · [Bibliothèque DAX](../../dax-library/README.md) · [Profil](../../README.md)
