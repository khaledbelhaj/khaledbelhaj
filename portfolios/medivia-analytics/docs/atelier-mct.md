# Atelier MCT · Lire le chiffre derrière le chiffre

**3 heures · Intermédiaire · 4 à 12 participants · Power BI Desktop**  
Données fictives. Khaled Belhaj · GOLD REPORT Consulting

## Objectifs observables

À la fin, chaque participant sait :

1. comparer deux années à date identique et expliquer pourquoi ;
2. distinguer effet prix et effet volume ;
3. repérer une mesure trompeuse dans un rapport existant ;
4. présenter une décision en deux minutes.

## Déroulé

| Durée | Activité | Preuve |
|---|---|---|
| 20 min | Installation et tour du modèle | Le rapport s'actualise |
| 40 min | Exercices 1 et 2 | Résultats au TND près |
| 40 min | Exercices 3 et 4 | Mesure écrite et testée |
| 15 min | Pause | |
| 30 min | Exercice 5 : trouver la mesure trompeuse | Argument écrit |
| 25 min | Exercice 6 : présentation à la direction | Deux minutes par groupe |
| 10 min | Évaluation et débriefing | Grille ci-dessous |

## Exercices

**1. À date comparable.** Sans utiliser les mesures existantes, calculez le chiffre d'affaires du 1er janvier au 21 octobre pour 2025 et 2026.

**2. Concentration.** Quelle part du chiffre d'affaires 2026 vient des dix premiers clients ? Est-ce un risque ?

**3. Prix ou volume.** Le chiffre d'affaires progresse. Les quantités aussi ?

**4. Créances.** Écrivez une mesure du retard moyen pondéré par le montant.

**5. L'intrus.** Une carte de la page Stock affiche une hausse de 2 196,8 %. Expliquez ce que compare réellement cette mesure et proposez mieux.

**6. Décider.** Le directeur a deux minutes. Que lui dites-vous ?

<details><summary>Corrigé</summary>

**1.** 11 712 268 TND en 2025, 12 416 576 TND en 2026, soit +704 309 TND et **+6,0 %**. Comparer 2026 à l'année 2025 entière donnerait −18,3 %.

**2.** Environ **58 %**. Deux clients pèsent à eux seuls 26,8 %. Le risque dépend des contrats et de la marge, absents de cette page.

**3.** Non. Les quantités reculent de **4,0 %**. La hausse vient donc des prix et du mix. Voir la [requête 15](../../../sql-library/advanced/15_price-volume-effect.sql).

**4.** Voir `Average Days Overdue` dans la [bibliothèque DAX](../../../dax-library/financial-analysis/README.md). Résultat : **26,1 jours**.

**5.** La mesure compare les quantités restantes des mouvements enregistrés dans la période avec celles de la période précédente. Un vieux lot est presque épuisé, un lot récent est presque plein : la hausse est mécanique. Il faut comparer deux photos du stock à date, ce qui exige un historique de fin de mois. À défaut, afficher la couverture en mois.

**6.** Exemple : « Nous faisons 6 % de mieux qu'à la même date, grâce aux prix. Nous vendons 4 % d'unités en moins. Un quart des créances est échu. Je propose de revoir les cinq clients en plus forte baisse avant toute nouvelle hausse de prix. »

</details>

## Évaluation sur 10

| Critère | Points |
|---|---:|
| Périodes comparables, justifiées | 2 |
| Prix et volume distingués | 2 |
| Mesure DAX testée au total et par client | 2 |
| Mesure trompeuse expliquée | 2 |
| Décision, limite et prochaine donnée énoncées | 2 |

[Page du projet](../README.fr.md)
