# RH · Corrigé

[Fiche du domaine](README.md) · [Tous les domaines](../README.md)

Résultats calculés en SQL sur `dataset.csv`. Tolérance : arrondi à deux décimales.

### 1. Calculer sans piège
Total sur total : **4,76 %**. Moyenne simple des taux : 4,873 %. La moyenne donne le même poids à une petite et à une grande ligne. Seul le premier calcul est juste.

### 2. Classer

| Metier | HeuresAbsence | HeuresPrevues | Taux d'absentéisme |
|---|---:|---:|---:|
| Administratif | 5 122 | 97 068 | 5,28 % |
| Maintenance | 10 304 | 200 652 | 5,14 % |
| Production | 12 253 | 268 268 | 4,57 % |
| Logistique | 13 347 | 295 617 | 4,51 % |

Le volume compte autant que le taux : une petite activité très dégradée pèse parfois moins qu'une grande légèrement en retrait.

### 3. Trouver la rupture
**Gabès / Logistique**, à partir de **juillet 2025**. Le taux passe de 3,73 % au premier semestre à **7,90 %** au second, soit 4,18 points. Au total, l'effet se dilue : une matrice Site × Metier est nécessaire pour le voir.

### 4. Mesurer l'effet
Second semestre, tout compris : 5,01 %. Sans Gabès / Logistique : **4,63 %**. Par rapport à son propre premier semestre, le couple représente environ **2 099** unités de HeuresAbsence en trop.

### 5. Répondre au directeur
Réponse : **67,00**. Sur de petits effectifs, un départ de plus change beaucoup le taux. Regardez aussi le nombre.

> **Constat.** Le taux d'absentéisme de Gabès / Logistique s'est dégradé depuis juillet.
> **Limite.** Le fichier montre où et quand, pas pourquoi. Hypothèses à vérifier : des horaires modifiés, une épidémie saisonnière ou un changement de saisie.
> **Action.** Recevoir l'encadrement de Gabès et vérifier le planning, sans demander de motif médical.

**Barème sur 10** : calcul juste 2, classement avec volumes 2, rupture localisée et datée 3, effet quantifié 1, limite énoncée 2.
