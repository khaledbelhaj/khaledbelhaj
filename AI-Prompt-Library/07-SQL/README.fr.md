![SQL](../images/covers/07-SQL.svg)

[English](README.md) · **Français** · [Bibliothèque](../README.fr.md) · [Ouvrir dans AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/library?cat=07-SQL)

# SQL

Interroger, contrôler et documenter une base de données avec des requêtes vérifiables.

**Sommaire** · [Débutant (2)](#débutant) · [Intermédiaire (8)](#intermédiaire) · [Expert (4)](#expert) · [Exemple d'utilisation](#exemple-dutilisation) · [Résultats attendus](#résultats-attendus) · [Erreurs fréquentes](#erreurs-fréquentes) · [Conseil de Khaled Belhaj](#conseil-de-khaled-belhaj) · [Catégories complémentaires](#catégories-complémentaires)

## Débutant

| ID | Prompt | Outils | Durée |
|---|---|---|---|
| [GR-SQL-001](prompts/GR-SQL-001.md) | **Traduire une question métier en requête SQL**<br>Obtenir une requête exacte pour un dialecte donné, avec sa logique expliquée. | ChatGPT, Claude, Gemini, Microsoft Copilot | 5 min |
| [GR-SQL-006](prompts/GR-SQL-006.md) | **Expliquer une requête SQL complexe**<br>Comprendre une requête existante et repérer ses pièges. | ChatGPT, Claude, Gemini, Microsoft Copilot | 5 min |

## Intermédiaire

| ID | Prompt | Outils | Durée |
|---|---|---|---|
| [GR-SQL-002](prompts/GR-SQL-002.md) | **Dédoublonner une table avec une règle claire**<br>Garder une seule ligne par clé, selon une priorité expliquée. | ChatGPT, Claude, Gemini, Microsoft Copilot | 6 min |
| [GR-SQL-003](prompts/GR-SQL-003.md) | **Calculer cumuls et rangs avec les fonctions de fenêtre**<br>Produire cumul, part et rang sans sous-requêtes répétées. | ChatGPT, Claude, Gemini, Microsoft Copilot | 7 min |
| [GR-SQL-004](prompts/GR-SQL-004.md) | **Comparer deux périodes dans une même requête**<br>Afficher période, référence, écart et évolution, mois manquants compris. | ChatGPT, Claude, Gemini, Microsoft Copilot | 6 min |
| [GR-SQL-007](prompts/GR-SQL-007.md) | **Écrire des tests de qualité de données en SQL**<br>Construire une série de tests qui signalent les défauts d'une table. | ChatGPT, Claude, Gemini, Microsoft Copilot | 7 min |
| [GR-SQL-008](prompts/GR-SQL-008.md) | **Convertir une requête d'un dialecte à un autre**<br>Migrer une requête sans changer son résultat. | ChatGPT, Claude, Gemini, Microsoft Copilot | 7 min |
| [GR-SQL-010](prompts/GR-SQL-010.md) | **Trouver les enregistrements manquants entre deux tables**<br>Lister les écarts entre deux systèmes censés contenir les mêmes données. | ChatGPT, Claude, Gemini, Microsoft Copilot | 6 min |
| [GR-SQL-012](prompts/GR-SQL-012.md) | **Sécuriser une requête de modification**<br>Préparer un UPDATE ou un DELETE contrôlé et réversible. | ChatGPT, Claude, Gemini, Microsoft Copilot | 6 min |
| [GR-SQL-014](prompts/GR-SQL-014.md) | **Générer un jeu de données SQL de test**<br>Créer des tables fictives cohérentes pour essayer des requêtes. | ChatGPT, Claude, Gemini, Microsoft Copilot | 7 min |

## Expert

| ID | Prompt | Outils | Durée |
|---|---|---|---|
| [GR-SQL-005](prompts/GR-SQL-005.md) | **Optimiser une requête à partir de son plan**<br>Réduire le temps d'une requête en s'appuyant sur le plan d'exécution. | ChatGPT, Claude, Gemini, Microsoft Copilot | 9 min |
| [GR-SQL-009](prompts/GR-SQL-009.md) | **Construire une vue de reporting pour Power BI**<br>Fournir à Power BI une source propre, stable et documentée. | ChatGPT, Claude, Gemini, Microsoft Copilot | 9 min |
| [GR-SQL-011](prompts/GR-SQL-011.md) | **Parcourir une hiérarchie avec une requête récursive**<br>Dérouler un organigramme, une nomenclature ou un plan de comptes. | ChatGPT, Claude, Gemini, Microsoft Copilot | 8 min |
| [GR-SQL-013](prompts/GR-SQL-013.md) | **Analyser un entonnoir ou une séquence d'événements**<br>Mesurer combien d'éléments passent d'une étape à la suivante et en combien de temps. | ChatGPT, Claude, Gemini, Microsoft Copilot | 9 min |

## Exemple d'utilisation

Ouvrez [GR-SQL-001](prompts/GR-SQL-001.md), copiez le prompt français, puis remplacez les variables.

**Traduire une question métier en requête SQL**

- Objectif : Obtenir une requête exacte pour un dialecte donné, avec sa logique expliquée.
- Résultat obtenu avec des données fictives : `SELECT c.region, SUM(s.net_amount) AS sales FROM sales s JOIN customers c ON c.customer_id = s.customer_id GROUP BY c.region ORDER BY sales DESC;`
- Contrôle : Le total des régions égale la somme de la table sans jointure.

## Résultats attendus

Une requête commentée, son contrôle et l'effet de chaque jointure.

## Erreurs fréquentes

- Ne pas donner le dialecte.
- Masquer un doublon avec DISTINCT.
- Tester en production.

## Conseil de Khaled Belhaj

> Comptez les lignes avant et après chaque jointure.

## Catégories complémentaires

- [Power Query](../05-Power-Query/README.fr.md) · Importer, nettoyer et fiabiliser des données avec le langage M, dans Excel comme dans Power BI.
- [Analyse de données](../08-Data-Analysis/README.fr.md) · Explorer, expliquer et conclure avec méthode, sans surinterpréter.
- [Power BI](../03-Power-BI/README.fr.md) · Concevoir, auditer et exploiter des rapports Power BI fiables, du premier cadrage à la gouvernance de l'espace de travail.
