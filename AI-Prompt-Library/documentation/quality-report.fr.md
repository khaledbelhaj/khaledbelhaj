# Rapport qualité · 27 décembre 2026

[Bibliothèque](../README.fr.md) · [English](quality-report.md)

Deux audits séparés ont précédé la publication. Ils ont été menés par l'assistant d'IA qui a aidé à construire la bibliothèque, avec des scripts et des valeurs recalculées. **Aucun expert extérieur ne l'a encore relue.**

## Audit 1 : technique

| Contrôle | Méthode | Résultat |
|---|---|---|
| Structure des prompts | `scripts/validate.mjs` | 514 prompts, identifiants uniques, aucun champ manquant dans les deux langues |
| Variables | Même script | Toutes définies, toutes utilisées, identiques en français et en anglais |
| Quasi-doublons | Ressemblance des titres, objectifs, étapes et résultats | Paire la plus proche à 0,50 pour une limite de 0,72. Dix prompts remplacés par de nouveaux cas d'usage |
| Liens | `scripts/check-links.mjs` | Aucun lien local ni ancre cassé |
| Fonctions du site | `scripts/test-site.mjs`, Chromium | Recherche, six filtres, copie, exports, Playground, Builder, 16 sections, favoris, historique, raccourcis : conformes |
| Mise en page | 1360, 820 et 390 px, deux thèmes | Aucun débordement horizontal |
| Accessibilité | Automatique : contraste, noms, taille des cibles, titres, identifiants | Conforme au contraste WCAG AA |
| Confidentialité | Toutes les requêtes relevées pendant les tests | Aucun appel externe |
| Sécurité | Texte contenant du HTML saisi dans le Playground | Affiché comme du texte, jamais exécuté |

## Audit 2 : contenu

| Contrôle | Méthode | Résultat |
|---|---|---|
| Formules Excel | 51 paires français et anglais comparées fonction par fonction | Même formule dans les deux langues |
| Fonctions Excel récentes | Table des fonctions avec première version | Toute fonction postérieure à Excel 2016 a une solution pour 2016 |
| Exemples SQL | Exécutés avec DuckDB sur les jeux de données | Conformes |
| Code M | `powerquery-parser` de Microsoft | 11 extraits, aucune erreur de syntaxe |
| Exemples DAX | Relus ligne par ligne | Deux ambiguïtés corrigées. **Non exécutés** |
| Chiffres dans les deux langues | Comparaison automatique | Mêmes valeurs |
| Chiffres tirés des fichiers | Recalculés avec Python | Quatre exemples corrigés |
| Limites des outils d'IA | Pages officielles ouvertes le 27 décembre 2026 | Source donnée pour chaque outil |
| Promesses | Recherche des formules de certitude | Un titre reformulé |
| Domaines métier | Lecture des catégories sensibles | Données anonymisées, aucun jugement sur une personne nommée, décision humaine |

## Non testé

| Élément | Pourquoi | Que faire |
|---|---|---|
| Prompts lancés dans ChatGPT, Claude, Gemini et Copilot | Pas d'accès à ces comptes, et les réponses changent d'un jour à l'autre | Faire le contrôle de chaque fiche. Commencer par les [trois exemples déroulés](../examples/README.md) |
| DAX dans Power BI Desktop | Pas d'ordinateur Windows dans l'environnement de travail | Essayer la mesure sur [Sales.xlsx](../datasets/Sales.xlsx) |
| Formules dans chaque version d'Excel | Même raison | Tester dans la version du lecteur |
| Agents dans Copilot Studio | Il faut un tenant sous licence | Lancer les scénarios de test de chaque fiche |
| Lecteur d'écran, Safari et Firefox | Contrôles automatiques dans Chromium seulement | Tester à la main |
| Style français et anglais | Lu par échantillon, pas par un traducteur professionnel | Signaler une erreur dans une issue |

## Sujets voisins

Quelques sujets figurent volontairement dans deux catégories : consolider des budgets dans Excel et dans Power BI, comparer des offres dans une feuille Excel et dans un dossier d'achat. La tâche, la méthode et le résultat diffèrent. Ils comptent pour deux prompts.
