# Logistique · Corrigé

[Fiche du domaine](README.md) · [Tous les domaines](../README.md)

Résultats calculés en SQL sur `dataset.csv`. Tolérance : arrondi à deux décimales.

### 1. Calculer sans piège
Total sur total : **91,35 %**. Moyenne simple des taux : 91,663 %. La moyenne donne le même poids à une petite et à une grande ligne. Seul le premier calcul est juste.

### 2. Classer

| Transporteur | CompletesATemps | CommandesDues | OTIF |
|---|---:|---:|---:|
| Sahara | 11 784 | 13 208 | 89,22 % |
| Express | 9 939 | 10 831 | 91,76 % |
| TransMed | 6 249 | 6 768 | 92,33 % |
| Rapid | 7 522 | 8 047 | 93,48 % |

Le volume compte autant que le taux : une petite activité très dégradée pèse parfois moins qu'une grande légèrement en retrait.

### 3. Trouver la rupture
**Intérieur / Sahara**, à partir de **juillet 2025**. Le taux passe de 92,40 % au premier semestre à **73,85 %** au second, soit -18,54 points. Au total, l'effet se dilue : une matrice Zone × Transporteur est nécessaire pour le voir.

### 4. Mesurer l'effet
Second semestre, tout compris : 90,27 %. Sans Intérieur / Sahara : **92,23 %**. Par rapport à son propre premier semestre, le couple représente environ **384** unités de CompletesATemps en moins.

### 5. Répondre au directeur
Réponse : **3 360**. Ce volume parle davantage aux équipes que le pourcentage.

> **Constat.** Le taux OTIF de Intérieur / Sahara s'est dégradé depuis juillet.
> **Limite.** Le fichier montre où et quand, pas pourquoi. Hypothèses à vérifier : une tournée supprimée, des commandes préparées en retard ou une promesse client irréaliste.
> **Action.** Séparer retard de préparation et retard de transport avant de sanctionner Sahara.

**Barème sur 10** : calcul juste 2, classement avec volumes 2, rupture localisée et datée 3, effet quantifié 1, limite énoncée 2.
