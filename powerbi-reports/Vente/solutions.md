# Vente · Corrigé

[Fiche du domaine](README.md) · [Tous les domaines](../README.md)

Résultats calculés en SQL sur `dataset.csv`. Tolérance : arrondi à deux décimales.

### 1. Calculer sans piège
Total sur total : **28,23 %**. Moyenne simple des taux : 27,463 %. La moyenne donne le même poids à une petite et à une grande ligne. Seul le premier calcul est juste.

### 2. Classer

| Gamme | MargeBrute | CANet | Taux de marge |
|---|---:|---:|---:|
| Premium | 311 114 | 1 378 858 | 22,56 % |
| Standard | 814 893 | 2 926 554 | 27,84 % |
| Éco | 565 089 | 1 903 842 | 29,68 % |
| Pro | 1 149 759 | 3 854 927 | 29,83 % |

Le volume compte autant que le taux : une petite activité très dégradée pèse parfois moins qu'une grande légèrement en retrait.

### 3. Trouver la rupture
**Centre / Pro**, à partir de **juillet 2025**. Le taux passe de 32,74 % au premier semestre à **19,60 %** au second, soit -13,14 points. Au total, l'effet se dilue : une matrice Region × Gamme est nécessaire pour le voir.

### 4. Mesurer l'effet
Second semestre, tout compris : 27,41 %. Sans Centre / Pro : **28,49 %**. Par rapport à son propre premier semestre, le couple représente environ **80 705** unités de MargeBrute en moins.

### 5. Répondre au directeur
Réponse : **565 365**. Un point de remise en moins va presque entièrement à la marge.

> **Constat.** Le taux de marge de Centre / Pro s'est dégradé depuis juillet.
> **Limite.** Le fichier montre où et quand, pas pourquoi. Hypothèses à vérifier : une guerre de prix locale, un coût d'achat en hausse ou un mix de produits moins rentable.
> **Action.** Soumettre les remises Pro du Centre à validation et revoir le coût d'achat.

**Barème sur 10** : calcul juste 2, classement avec volumes 2, rupture localisée et datée 3, effet quantifié 1, limite énoncée 2.
