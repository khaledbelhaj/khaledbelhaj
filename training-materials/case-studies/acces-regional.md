# Cas 1 · Un directeur régional voit les ventes des autres

**Sécurité au niveau des lignes** · 45 minutes · situation fictive

## Situation

Une société fictive partage un rapport avec six directeurs régionaux. L'un d'eux exporte un tableau et découvre toutes les régions. Le filtre de page était simplement masqué.

## Questions

1. Le filtre masqué n'est pas une sécurité. Quel contrôle manque ?
2. Les six directeurs sont membres de l'espace de travail. Pourquoi est-ce un problème, même avec la RLS ?
3. Que doit voir un utilisateur absent de la table d'affectation ?

<details><summary>Corrigé</summary>

Créer une table `Affectation (Email, Region)`, une règle basée sur `USERPRINCIPALNAME()`, puis distribuer le rapport par une application à des lecteurs. La RLS ne limite pas les personnes qui peuvent modifier le contenu. Un utilisateur sans affectation ne doit rien voir.

**Preuve attendue.** Tester avec un compte par région, un compte sans affectation, puis un export.

</details>

[Les cinq cas](README.md)
