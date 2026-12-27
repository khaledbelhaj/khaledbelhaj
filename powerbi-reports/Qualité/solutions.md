# Qualité · Corrigé

[Fiche du domaine](README.md) · [Tous les domaines](../README.md)

Résultats calculés en SQL sur `dataset.csv`. Tolérance : arrondi à deux décimales.

### 1. Calculer sans piège
Total sur total : **2,21 %**. Moyenne simple des taux : 2,174 %. La moyenne donne le même poids à une petite et à une grande ligne. Ici les deux valeurs sont proches, mais la méthode reste fausse.

### 2. Classer

| Ligne | PiecesNC | PiecesControlees | Taux de non-conformité |
|---|---:|---:|---:|
| Presse | 2 964 | 117 832 | 2,52 % |
| Peinture | 1 601 | 69 830 | 2,29 % |
| Emballage | 793 | 40 082 | 1,98 % |
| Assemblage | 1 789 | 95 786 | 1,87 % |

Le volume compte autant que le taux : une petite activité très dégradée pèse parfois moins qu'une grande légèrement en retrait.

### 3. Trouver la rupture
**Sfax / Peinture**, à partir de **juillet 2025**. Le taux passe de 1,91 % au premier semestre à **4,44 %** au second, soit 2,53 points. Au total, l'effet se dilue : une matrice Usine × Ligne est nécessaire pour le voir.

### 4. Mesurer l'effet
Second semestre, tout compris : 2,28 %. Sans Sfax / Peinture : **2,14 %**. Par rapport à son propre premier semestre, le couple représente environ **264** unités de PiecesNC en trop.

### 5. Répondre au directeur
Réponse : **93 044**. Le coût ne suit pas exactement le nombre de défauts : toutes les pièces n'ont pas la même valeur.

> **Constat.** Le taux de non-conformité de Sfax / Peinture s'est dégradé depuis juillet.
> **Limite.** Le fichier montre où et quand, pas pourquoi. Hypothèses à vérifier : un changement de fournisseur de peinture, une dérive de température du four ou un contrôle plus strict.
> **Action.** Lancer un plan d'action sur la peinture de Sfax, après vérification de la méthode de contrôle.

**Barème sur 10** : calcul juste 2, classement avec volumes 2, rupture localisée et datée 3, effet quantifié 1, limite énoncée 2.
