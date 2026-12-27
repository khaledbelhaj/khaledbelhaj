# Achats · Corrigé

[Fiche du domaine](README.md) · [Tous les domaines](../README.md)

Résultats calculés en SQL sur `dataset.csv`. Tolérance : arrondi à deux décimales.

### 1. Calculer sans piège
Total sur total : **9,22 %**. Moyenne simple des taux : 9,093 %. La moyenne donne le même poids à une petite et à une grande ligne. Seul le premier calcul est juste.

### 2. Classer

| Fournisseur | Retards | Livraisons | Taux de livraisons en retard |
|---|---:|---:|---:|
| Oasis | 388 | 3 804 | 10,20 % |
| Cap Bon | 165 | 1 777 | 9,29 % |
| Atlas | 235 | 2 588 | 9,08 % |
| Méridien | 201 | 2 562 | 7,85 % |

Le volume compte autant que le taux : une petite activité très dégradée pèse parfois moins qu'une grande légèrement en retrait.

### 3. Trouver la rupture
**Matières / Cap Bon**, à partir de **juillet 2025**. Le taux passe de 7,59 % au premier semestre à **18,83 %** au second, soit 11,24 points. Au total, l'effet se dilue : une matrice Categorie × Fournisseur est nécessaire pour le voir.

### 4. Mesurer l'effet
Second semestre, tout compris : 9,56 %. Sans Matières / Cap Bon : **8,99 %**. Par rapport à son propre premier semestre, le couple représente environ **35** unités de Retards en trop.

### 5. Répondre au directeur
Réponse : **704 223**. Une économie se mesure contre un prix de référence. Demandez toujours lequel.

> **Constat.** Le taux de livraisons en retard de Matières / Cap Bon s'est dégradé depuis juillet.
> **Limite.** Le fichier montre où et quand, pas pourquoi. Hypothèses à vérifier : une rupture chez le sous-traitant de rang 2, des commandes passées trop tard ou un changement de transporteur.
> **Action.** Convoquer Cap Bon sur les matières, avec les dates de commande en main, et préparer une source alternative.

**Barème sur 10** : calcul juste 2, classement avec volumes 2, rupture localisée et datée 3, effet quantifié 1, limite énoncée 2.
