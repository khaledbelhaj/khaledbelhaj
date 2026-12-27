# Marketing · Corrigé

[Fiche du domaine](README.md) · [Tous les domaines](../README.md)

Résultats calculés en SQL sur `dataset.csv`. Tolérance : arrondi à deux décimales.

### 1. Calculer sans piège
Total sur total : **11,32 %**. Moyenne simple des taux : 11,313 %. La moyenne donne le même poids à une petite et à une grande ligne. Ici les deux valeurs sont proches, mais la méthode reste fausse.

### 2. Classer

| Canal | Clients | Prospects | Taux de transformation |
|---|---:|---:|---:|
| Social | 1 298 | 12 283 | 10,57 % |
| Email | 1 427 | 13 062 | 10,92 % |
| Salon | 838 | 7 294 | 11,49 % |
| Recherche | 1 774 | 14 499 | 12,24 % |

Le volume compte autant que le taux : une petite activité très dégradée pèse parfois moins qu'une grande légèrement en retrait.

### 3. Trouver la rupture
**PME / Social**, à partir de **juillet 2025**. Le taux passe de 11,71 % au premier semestre à **5,90 %** au second, soit -5,81 points. Au total, l'effet se dilue : une matrice Cible × Canal est nécessaire pour le voir.

### 4. Mesurer l'effet
Second semestre, tout compris : 11,02 %. Sans PME / Social : **11,52 %**. Par rapport à son propre premier semestre, le couple représente environ **123** unités de Clients en moins.

### 5. Répondre au directeur
Réponse : **188**. Ne pas confondre avec le coût par prospect : seuls les clients rapportent.

> **Constat.** Le taux de transformation de PME / Social s'est dégradé depuis juillet.
> **Limite.** Le fichier montre où et quand, pas pourquoi. Hypothèses à vérifier : un ciblage élargi, un formulaire simplifié qui attire des contacts moins qualifiés ou un suivi commercial plus lent.
> **Action.** Geler la hausse de budget Social sur les PME et tester deux ciblages pendant un mois.

**Barème sur 10** : calcul juste 2, classement avec volumes 2, rupture localisée et datée 3, effet quantifié 1, limite énoncée 2.
