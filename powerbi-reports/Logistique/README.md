# Logistique · Étude de cas Power BI

Un distributeur mesure la part des commandes livrées complètes et à temps.

![Maquette du tableau de bord Logistique](dashboard-design.svg)

*Maquette réalisée hors Power BI à partir du jeu de données fictif. Ce n'est pas une capture de rapport.*

## Le cas en bref

| | |
|---|---|
| **Question** | Où agir en premier pour améliorer le taux OTIF ? |
| **Résultat 2025** | 91,35 %, contre 92,56 % en 2024. Cible : 92 % |
| **Ce que le total cache** | Intérieur / Sahara décroche depuis juillet : 92,40 % puis 73,85 % |
| **Décision proposée** | Séparer retard de préparation et retard de transport avant de sanctionner Sahara. |
| **Ce que les données ne disent pas** | La cause. À vérifier : une tournée supprimée, des commandes préparées en retard ou une promesse client irréaliste |

## Parcours

1. [ATELIER.md](ATELIER.md) · découverte en 25 minutes sur 6 lignes intégrées au code.
2. [dataset.csv](dataset.csv) et [transformations.pq](transformations.pq) · 288 lignes, chargement contrôlé.
3. [data-model.md](data-model.md) · grain, calendrier et relation.
4. [measures.dax](measures.dax) et [kpi-catalogue.md](kpi-catalogue.md) · dix mesures et leurs définitions.
5. [exercices.md](exercices.md), puis [solutions.md](solutions.md) · cinq exercices corrigés.
6. [analysis.sql](analysis.sql) · contrôle indépendant des résultats.

## Rapports possibles dans ce domaine

- Tableau de bord des livraisons
- Suivi des transporteurs et coûts
- Analyse des délais de distribution
- Gestion des entrepôts
- Indicateurs de performance logistique
- Suivi des trajets et optimisation

[Tous les domaines](../README.md) · [Bibliothèque DAX](../../dax-library/README.md) · [Profil](../../README.md)
