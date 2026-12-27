# Inventaire · Corrigé

[Fiche du domaine](README.md) · [Tous les domaines](../README.md)

Résultats calculés en SQL sur `dataset.csv`. Tolérance : arrondi à deux décimales.

### 1. Calculer sans piège
Total sur total : **96,10 %**. Moyenne simple des taux : 96,250 %. La moyenne donne le même poids à une petite et à une grande ligne. Seul le premier calcul est juste.

### 2. Classer

| Famille | ReferencesConformes | ReferencesComptees | Exactitude du stock |
|---|---:|---:|---:|
| Outillage | 22 798 | 23 914 | 95,33 % |
| Pièces | 12 643 | 13 160 | 96,07 % |
| Chimie | 12 970 | 13 482 | 96,20 % |
| Consommables | 14 274 | 14 670 | 97,30 % |

Le volume compte autant que le taux : une petite activité très dégradée pèse parfois moins qu'une grande légèrement en retrait.

### 3. Trouver la rupture
**Sud / Outillage**, à partir de **juillet 2025**. Le taux passe de 97,13 % au premier semestre à **87,33 %** au second, soit -9,80 points. Au total, l'effet se dilue : une matrice Depot × Famille est nécessaire pour le voir.

### 4. Mesurer l'effet
Second semestre, tout compris : 95,50 %. Sans Sud / Outillage : **96,71 %**. Par rapport à son propre premier semestre, le couple représente environ **412** unités de ReferencesConformes en moins.

### 5. Répondre au directeur
Réponse : **526 618**. En écart net, les plus compensent les moins et le problème disparaît du rapport.

> **Constat.** Le exactitude du stock de Sud / Outillage s'est dégradé depuis juillet.
> **Limite.** Le fichier montre où et quand, pas pourquoi. Hypothèses à vérifier : des sorties non enregistrées, des unités de mesure mal converties ou des emplacements partagés.
> **Action.** Doubler la fréquence de comptage de l'outillage au Sud pendant trois mois.

**Barème sur 10** : calcul juste 2, classement avec volumes 2, rupture localisée et datée 3, effet quantifié 1, limite énoncée 2.
