# Tunisia Market Intelligence

**Power BI · Analyse trimestrielle · Prévisions 2027**  
Khaled Belhaj · Microsoft Certified Trainer · GOLD REPORT Consulting

> Démonstration pédagogique sur données fictives. Les chiffres affichés ne représentent pas les résultats réels des entreprises citées et ne constituent pas un conseil en investissement.

## Quelle entreprise progresse le plus vite dans le panel ?

Le classement par chiffre d’affaires donne le poids de chaque entreprise. Pour comparer les trajectoires de sociétés de tailles différentes, le rapport propose aussi une lecture en base 100.

| Vue documentée | Question métier | Point de vigilance |
|---|---|---|
| 01 · Vue d’ensemble | Comment se répartit le chiffre d’affaires des cinq sociétés entre T1 2021 et T2 2026 ? | La part dans le panel dépend des filtres et des trimestres disponibles. |
| 02 · Tendances | Les entreprises suivent-elles le même rythme de croissance ? | Comparer à période de départ commune et distinguer saisonnalité et tendance. |
| 03 · Prévisions 2027 | Comment juger les projections par société ? | Lire ensemble la projection Holt-Winters et l’erreur de prévision sur les quatre derniers trimestres. |

## Atelier de lecture · 15 minutes

1. Relever les filtres Entreprise, Secteur et Année avant de comparer les cartes. Expliquer pourquoi le chiffre d’affaires 2025 peut changer entre deux pages.
2. Pour deux sociétés, ramener le chiffre d’affaires du premier trimestre commun à 100. Une série passant de 80 à 100 atteint un indice de 125, soit une hausse de 25 %.
3. Repérer une valeur absente dans la vue Tendances. Quelles conclusions changerait son remplacement par zéro ?
4. Expliquer la MAPE à un décideur. Cette moyenne des erreurs absolues en pourcentage mesure la qualité des prévisions passées. Elle devient indéfinie lorsque la valeur réelle utilisée comme dénominateur vaut zéro.

## Périmètre de la documentation

Cette fiche décrit les trois vues visibles dans l’export PDF. Les captures présentent des filtres différents. Le modèle sémantique, les mesures DAX et le calcul des prévisions restent à vérifier dans le projet source.

[Retour au profil](../../README.md) · [Atelier Budget vs Réalisé](../../WORKSHOP.md)
