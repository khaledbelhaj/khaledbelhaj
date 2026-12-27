# Finance · Corrigé

[Fiche du domaine](README.md) · [Tous les domaines](../README.md)

Résultats calculés en SQL sur `dataset.csv`. Tolérance : arrondi à deux décimales.

### 1. Calculer sans piège
Total sur total : **98,56 %**. Moyenne simple des taux : 98,127 %. La moyenne donne le même poids à une petite et à une grande ligne. Seul le premier calcul est juste.

### 2. Classer

| Nature | Depenses | Budget | Consommation budgétaire |
|---|---:|---:|---:|
| Énergie | 1 866 114 | 1 835 060 | 101,69 % |
| Personnel | 1 264 342 | 1 295 390 | 97,60 % |
| Prestations | 988 548 | 1 021 340 | 96,79 % |
| Déplacements | 924 426 | 965 424 | 95,75 % |

Le volume compte autant que le taux : une petite activité très dégradée pèse parfois moins qu'une grande légèrement en retrait.

### 3. Trouver la rupture
**Industrielle / Énergie**, à partir de **juillet 2025**. Le taux passe de 97,41 % au premier semestre à **125,75 %** au second, soit 28,34 points. Au total, l'effet se dilue : une matrice Direction × Nature est nécessaire pour le voir.

### 4. Mesurer l'effet
Second semestre, tout compris : 100,00 %. Sans Industrielle / Énergie : **97,07 %**. Par rapport à son propre premier semestre, le couple représente environ **74 361** unités de Depenses en trop.

### 5. Répondre au directeur
Réponse : **-73 784,00**. Un écart net faible peut cacher des dépassements compensés par des économies.

> **Constat.** Le consommation budgétaire de Industrielle / Énergie s'est dégradé depuis juillet.
> **Limite.** Le fichier montre où et quand, pas pourquoi. Hypothèses à vérifier : une hausse du tarif, une hausse de production ou une facture rattachée au mauvais mois.
> **Action.** Demander à la direction industrielle un reste à dépenser sur l'énergie avant la révision budgétaire.

**Barème sur 10** : calcul juste 2, classement avec volumes 2, rupture localisée et datée 3, effet quantifié 1, limite énoncée 2.
