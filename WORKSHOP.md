# Atelier formateur · Pourquoi le total masque-t-il le risque ?

**45 minutes · Niveau intermédiaire · Power BI Desktop**  
Objectif observable — expliquer à un responsable financier pourquoi 1 300 TND d’écart net peuvent cacher 3 100 TND de dépassements. Toutes les données sont fictives.

## 1. Préparer les données · 10 min

Téléchargez [expenses.csv](expenses.csv) avec le bouton de téléchargement du fichier brut. Dans Power BI Desktop, choisissez Obtenir les données → Texte/CSV → Transformer les données. Séparateur virgule. Nommez la requête **expenses**. Month est une date, Team du texte, Budget et Actual des nombres entiers en TND. Chaque couple mois-équipe doit apparaître une seule fois.

**Test** — Groupez par Month et Team et comptez les lignes dans une copie de la requête. Les six groupes doivent avoir un effectif de 1. Supprimez la copie de contrôle après vérification.

## 2. Construire le rapport · 15 min

1. Créez les mesures du [corrigé DAX](measures.dax) une par une. Formatez Variance % en pourcentage avec deux décimales.
2. Dans une matrice, placez Month sans hiérarchie puis Team en lignes. Affichez Budget Total, Spend, Variance et Variance %. Développez les équipes.
3. Ajoutez trois cartes pour Gross Overrun, Savings et Unbudgeted Spend. Ajoutez un segment Team.
4. Tracez Variance par Month dans un histogramme avec axe zéro visible. Pour une dépense, une valeur positive signale un dépassement.

## 3. Faire prédire avant de filtrer · 10 min

Demandez au groupe de voter avant chaque clic. Mars respecte-t-il le budget ? Toutes les équipes le respectent-elles ? Que devrait afficher le taux pour West en mars ?

<details>
<summary>Ouvrir le corrigé après le vote</summary>

| Filtre | Budget | Dépenses | Écart | Taux |
|---|---:|---:|---:|---:|
| Janvier | 18 000 | 18 400 | +400 | 2,22 % |
| Février | 21 000 | 22 500 | +1 500 | 7,14 % |
| Mars | 11 000 | 10 400 | −600 | −5,45 % |
| Mars / West | 0 | 500 | +500 | Indéfini |
| Trimestre | 50 000 | 51 300 | +1 300 | 2,60 % |

En mars, East économise 1 100 TND et West dépense 500 TND hors budget. DIVIDE laisse le taux vide. Afficher 0 % laisserait croire que la dépense respecte le budget.

Au trimestre, les dépassements individuels valent 800 + 1 800 + 500. Les économies valent 400 + 300 + 1 100. La différence vaut 1 300 TND. SUMX examine chaque ligne avant agrégation. Le taux trimestriel divise les totaux.

</details>

## 4. Évaluer · 10 min

Accordez un point par critère vérifié — grain unique, signe correct, taux trimestriel correct, cas West expliqué, contrôle Reconciliation égal à zéro avec et sans filtre. À moins de 4/5, refaites le calcul de mars avec le participant.

**Pour aller plus loin** — scindez une dépense en deux transactions. Expliquez pourquoi il faut alors regrouper les transactions par mois et équipe avant de calculer les dépassements et éviter de répéter le budget.
