# Commerce · Corrigé

[Fiche du domaine](README.md) · [Tous les domaines](../README.md)

Résultats calculés en SQL sur `dataset.csv`. Tolérance : arrondi à deux décimales.

### 1. Calculer sans piège
Total sur total : **18,65 %**. Moyenne simple des taux : 18,617 %. La moyenne donne le même poids à une petite et à une grande ligne. Ici les deux valeurs sont proches, mais la méthode reste fausse.

### 2. Classer

| Format | Acheteurs | Visiteurs | Taux de conversion |
|---|---:|---:|---:|
| Aéroport | 32 243 | 195 277 | 16,51 % |
| Galerie | 38 561 | 217 378 | 17,74 % |
| Outlet | 42 602 | 215 361 | 19,78 % |
| Centre-ville | 46 642 | 230 113 | 20,27 % |

Le volume compte autant que le taux : une petite activité très dégradée pèse parfois moins qu'une grande légèrement en retrait.

### 3. Trouver la rupture
**Sahel / Galerie**, à partir de **juillet 2025**. Le taux passe de 19,33 % au premier semestre à **10,62 %** au second, soit -8,70 points. Au total, l'effet se dilue : une matrice Region × Format est nécessaire pour le voir.

### 4. Mesurer l'effet
Second semestre, tout compris : 18,28 %. Sans Sahel / Galerie : **19,08 %**. Par rapport à son propre premier semestre, le couple représente environ **3 530** unités de Acheteurs en moins.

### 5. Répondre au directeur
Réponse : **13,14**. Cet indicateur combine conversion et panier. Il cache lequel des deux bouge.

> **Constat.** Le taux de conversion de Sahel / Galerie s'est dégradé depuis juillet.
> **Limite.** Le fichier montre où et quand, pas pourquoi. Hypothèses à vérifier : des ruptures de stock, un manque de vendeurs aux heures de pointe ou un compteur de passage déréglé.
> **Action.** Vérifier d'abord le compteur de la galerie du Sahel, puis le planning des vendeurs.

**Barème sur 10** : calcul juste 2, classement avec volumes 2, rupture localisée et datée 3, effet quantifié 1, limite énoncée 2.
