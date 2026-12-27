# Service-Client · Corrigé

[Fiche du domaine](README.md) · [Tous les domaines](../README.md)

Résultats calculés en SQL sur `dataset.csv`. Tolérance : arrondi à deux décimales.

### 1. Calculer sans piège
Total sur total : **86,04 %**. Moyenne simple des taux : 86,336 %. La moyenne donne le même poids à une petite et à une grande ligne. Seul le premier calcul est juste.

### 2. Classer

| Canal | DansDelai | TicketsEchus | Respect du SLA |
|---|---:|---:|---:|
| Email | 13 724 | 16 684 | 82,26 % |
| Chat | 9 822 | 11 325 | 86,73 % |
| Réseaux | 18 709 | 21 495 | 87,04 % |
| Téléphone | 11 054 | 12 456 | 88,74 % |

Le volume compte autant que le taux : une petite activité très dégradée pèse parfois moins qu'une grande légèrement en retrait.

### 3. Trouver la rupture
**Technique / Email**, à partir de **juillet 2025**. Le taux passe de 86,86 % au premier semestre à **60,78 %** au second, soit -26,07 points. Au total, l'effet se dilue : une matrice Motif × Canal est nécessaire pour le voir.

### 4. Mesurer l'effet
Second semestre, tout compris : 84,84 %. Sans Technique / Email : **87,54 %**. Par rapport à son propre premier semestre, le couple représente environ **815** unités de DansDelai en moins.

### 5. Répondre au directeur
Réponse : **10 819**. Ce total sert à dimensionner l'équipe. Le SLA, lui, mesure la promesse.

> **Constat.** Le respect du sla de Technique / Email s'est dégradé depuis juillet.
> **Limite.** Le fichier montre où et quand, pas pourquoi. Hypothèses à vérifier : une nouvelle version du produit, un poste vacant ou une file mal routée.
> **Action.** Réaffecter deux agents du chat vers les emails techniques et mesurer l'effet sur quatre semaines.

**Barème sur 10** : calcul juste 2, classement avec volumes 2, rupture localisée et datée 3, effet quantifié 1, limite énoncée 2.
