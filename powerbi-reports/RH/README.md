# RH · Étude de cas Power BI

La DRH compare les absences de trois sites. Les données sont agrégées : aucune personne n'est identifiable.

![Maquette du tableau de bord RH](dashboard-design.svg)

*Maquette réalisée hors Power BI à partir du jeu de données fictif. Ce n'est pas une capture de rapport.*

## Le cas en bref

| | |
|---|---|
| **Question** | Où agir en premier pour améliorer le taux d'absentéisme ? |
| **Résultat 2025** | 4,76 %, contre 4,55 % en 2024. Cible : 5 % |
| **Ce que le total cache** | Gabès / Logistique décroche depuis juillet : 3,73 % puis 7,90 % |
| **Décision proposée** | Recevoir l'encadrement de Gabès et vérifier le planning, sans demander de motif médical. |
| **Ce que les données ne disent pas** | La cause. À vérifier : des horaires modifiés, une épidémie saisonnière ou un changement de saisie |

## Parcours

1. [ATELIER.md](ATELIER.md) · découverte en 25 minutes sur 6 lignes intégrées au code.
2. [dataset.csv](dataset.csv) et [transformations.pq](transformations.pq) · 288 lignes, chargement contrôlé.
3. [data-model.md](data-model.md) · grain, calendrier et relation.
4. [measures.dax](measures.dax) et [kpi-catalogue.md](kpi-catalogue.md) · dix mesures et leurs définitions.
5. [exercices.md](exercices.md), puis [solutions.md](solutions.md) · cinq exercices corrigés.
6. [analysis.sql](analysis.sql) · contrôle indépendant des résultats.

## Rapports possibles dans ce domaine

- Tableau de bord des effectifs
- Gestion des présences/absences
- Analyses de performances
- Gestion des paies et congés
- Indicateurs RH

[Tous les domaines](../README.md) · [Bibliothèque DAX](../../dax-library/README.md) · [Profil](../../README.md)
