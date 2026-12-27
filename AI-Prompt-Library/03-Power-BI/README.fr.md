![Power BI](../images/covers/03-Power-BI.svg)

[English](README.md) · **Français** · [Bibliothèque](../README.fr.md) · [Ouvrir dans AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/library?cat=03-Power-BI)

# Power BI

Concevoir, auditer et exploiter des rapports Power BI fiables, du premier cadrage à la gouvernance de l'espace de travail.

**Sommaire** · [Intermédiaire (15)](#intermédiaire) · [Expert (15)](#expert) · [Exemple d'utilisation](#exemple-dutilisation) · [Résultats attendus](#résultats-attendus) · [Erreurs fréquentes](#erreurs-fréquentes) · [Conseil de Khaled Belhaj](#conseil-de-khaled-belhaj) · [Catégories complémentaires](#catégories-complémentaires)

## Intermédiaire

| ID | Prompt | Outils | Durée |
|---|---|---|---|
| [GR-PBI-001](prompts/GR-PBI-001.md) | **Concevoir un modèle en étoile à partir de tables brutes**<br>Passer d'une liste de tables à un modèle clair : faits, dimensions, grain et relations. | ChatGPT, Claude, Gemini, Microsoft Copilot | 10 min |
| [GR-PBI-002](prompts/GR-PBI-002.md) | **Auditer les relations d'un modèle**<br>Trouver les relations fausses, inutiles ou dangereuses, classées par gravité. | ChatGPT, Claude, Gemini, Microsoft Copilot | 8 min |
| [GR-PBI-003](prompts/GR-PBI-003.md) | **Réduire les cardinalités coûteuses**<br>Identifier les colonnes qui alourdissent le modèle et décider de leur sort. | ChatGPT, Claude, Gemini, Microsoft Copilot | 7 min |
| [GR-PBI-007](prompts/GR-PBI-007.md) | **Créer des dimensions communes à plusieurs rapports**<br>Définir une dimension client, produit ou date unique, acceptée par tous les services. | ChatGPT, Claude, Gemini, Microsoft Copilot | 8 min |
| [GR-PBI-010](prompts/GR-PBI-010.md) | **Documenter automatiquement un modèle sémantique**<br>Produire un dictionnaire lisible par le métier à partir des métadonnées. | ChatGPT, Claude, Gemini, Microsoft Copilot | 9 min |
| [GR-PBI-011](prompts/GR-PBI-011.md) | **Rendre un modèle compréhensible par Copilot**<br>Préparer noms, descriptions et synonymes pour que l'IA interroge le bon champ. | ChatGPT, Claude, Gemini, Microsoft Copilot | 7 min |
| [GR-PBI-013](prompts/GR-PBI-013.md) | **Traiter les clés orphelines et la ligne vide**<br>Comprendre d'où vient la ligne « (Vide) » et la supprimer à la source. | ChatGPT, Claude, Gemini, Microsoft Copilot | 7 min |
| [GR-PBI-017](prompts/GR-PBI-017.md) | **Réduire la taille d'un modèle**<br>Alléger un modèle sans retirer d'information utile. | ChatGPT, Claude, Gemini, Microsoft Copilot | 8 min |
| [GR-PBI-019](prompts/GR-PBI-019.md) | **Interpréter un export de l'Analyseur de performances**<br>Savoir où part le temps d'une page : requête DAX, affichage ou attente. | ChatGPT, Claude, Gemini, Microsoft Copilot | 8 min |
| [GR-PBI-020](prompts/GR-PBI-020.md) | **Diagnostiquer un échec d'actualisation**<br>Trouver la cause d'une actualisation échouée et éviter qu'elle se reproduise. | ChatGPT, Claude, Gemini, Microsoft Copilot | 8 min |
| [GR-PBI-023](prompts/GR-PBI-023.md) | **Établir une gouvernance Power BI proportionnée**<br>Définir des règles simples d'espaces de travail, de rôles et de certification. | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 | 9 min |
| [GR-PBI-024](prompts/GR-PBI-024.md) | **Rédiger la documentation technique d'un rapport**<br>Permettre à un autre développeur de reprendre le rapport sans son auteur. | ChatGPT, Claude, Gemini, Microsoft Copilot | 8 min |
| [GR-PBI-025](prompts/GR-PBI-025.md) | **Vérifier un rapport avant la mise en production**<br>Décider « publier » ou « corriger » à partir de contrôles factuels. | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 | 9 min |
| [GR-PBI-027](prompts/GR-PBI-027.md) | **Expliquer un écart entre deux rapports**<br>Trouver pourquoi deux rapports donnent deux chiffres pour le même indicateur. | ChatGPT, Claude, Gemini, Microsoft Copilot | 7 min |
| [GR-PBI-029](prompts/GR-PBI-029.md) | **Préparer un ticket de support Power BI utile**<br>Décrire un problème de façon qu'il soit résolu au premier échange. | ChatGPT, Claude, Gemini, Microsoft Copilot | 6 min |

## Expert

| ID | Prompt | Outils | Durée |
|---|---|---|---|
| [GR-PBI-004](prompts/GR-PBI-004.md) | **Résoudre une relation ambiguë**<br>Supprimer les chemins multiples qui rendent un résultat imprévisible. | ChatGPT, Claude, Gemini, Microsoft Copilot | 9 min |
| [GR-PBI-005](prompts/GR-PBI-005.md) | **Gérer l'historique d'une dimension (SCD)**<br>Choisir entre écraser et historiser un attribut, puis le mettre en œuvre. | ChatGPT, Claude, Gemini, Microsoft Copilot | 10 min |
| [GR-PBI-006](prompts/GR-PBI-006.md) | **Relier deux tables de faits sans fausser les totaux**<br>Comparer des faits de grains différents, comme ventes et budget. | ChatGPT, Claude, Gemini, Microsoft Copilot | 9 min |
| [GR-PBI-008](prompts/GR-PBI-008.md) | **Mettre en place une table de pont**<br>Gérer une relation plusieurs à plusieurs sans double compte invisible. | ChatGPT, Claude, Gemini, Microsoft Copilot | 9 min |
| [GR-PBI-009](prompts/GR-PBI-009.md) | **Décider d'un modèle composite**<br>Choisir entre Import, DirectQuery, Dual et Direct Lake selon les besoins réels. | ChatGPT, Claude, Gemini, Microsoft Copilot | 10 min |
| [GR-PBI-012](prompts/GR-PBI-012.md) | **Modéliser une hiérarchie irrégulière**<br>Afficher un organigramme ou un plan de comptes à profondeur variable. | ChatGPT, Claude, Gemini, Microsoft Copilot | 9 min |
| [GR-PBI-014](prompts/GR-PBI-014.md) | **Fusionner plusieurs fichiers PBIX en un modèle partagé**<br>Remplacer des modèles copiés par un modèle sémantique unique et des rapports connectés. | ChatGPT, Claude, Gemini, Microsoft Copilot | 10 min |
| [GR-PBI-015](prompts/GR-PBI-015.md) | **Réaliser l'audit complet d'un modèle Power BI**<br>Obtenir un diagnostic hiérarchisé d'un modèle existant, avec un plan d'action réaliste. | ChatGPT, Claude, Gemini, Microsoft Copilot | 12 min |
| [GR-PBI-016](prompts/GR-PBI-016.md) | **Auditer une bibliothèque de mesures DAX**<br>Repérer mesures fausses, fragiles, dupliquées ou inutilisées. | ChatGPT, Claude, Gemini, Microsoft Copilot | 9 min |
| [GR-PBI-018](prompts/GR-PBI-018.md) | **Optimiser un rapport DirectQuery**<br>Rendre un rapport DirectQuery utilisable en réduisant le nombre et le coût des requêtes. | ChatGPT, Claude, Gemini, Microsoft Copilot | 10 min |
| [GR-PBI-021](prompts/GR-PBI-021.md) | **Concevoir et tester la sécurité au niveau des lignes**<br>Garantir que chacun voit ses données et rien d'autre, avec une preuve. | ChatGPT, Claude, Gemini, Microsoft Copilot | 11 min |
| [GR-PBI-022](prompts/GR-PBI-022.md) | **Masquer des colonnes sensibles avec l'OLS**<br>Protéger salaires ou marges tout en gardant un seul modèle. | ChatGPT, Claude, Gemini, Microsoft Copilot | 9 min |
| [GR-PBI-026](prompts/GR-PBI-026.md) | **Comparer deux versions d'un modèle**<br>Relire les changements entre deux versions TMDL avant de les accepter. | ChatGPT, Claude, Gemini, Microsoft Copilot | 9 min |
| [GR-PBI-028](prompts/GR-PBI-028.md) | **Planifier la migration vers PBIP et Git**<br>Passer d'un fichier PBIX partagé à un projet versionné et relisible. | ChatGPT, Claude, Gemini, Microsoft Copilot | 10 min |
| [GR-PBI-030](prompts/GR-PBI-030.md) | **Mesurer l'usage réel des rapports**<br>Décider quels rapports garder, améliorer ou retirer, à partir des consultations. | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 | 9 min |

## Exemple d'utilisation

Ouvrez [GR-PBI-001](prompts/GR-PBI-001.md), copiez le prompt français, puis remplacez les variables.

**Concevoir un modèle en étoile à partir de tables brutes**

- Objectif : Passer d'une liste de tables à un modèle clair : faits, dimensions, grain et relations.
- Résultat obtenu avec des données fictives : Sales : une ligne = un produit d'une commande. Dimensions : Date, Customer, Product. Question sans réponse : le stock, faute de source.
- Contrôle : Répondez à trois questions métier avec le modèle, sans créer de table.

## Résultats attendus

Un diagnostic du modèle, un plan de page ou une procédure à exécuter dans Power BI Desktop.

## Erreurs fréquentes

- Commencer par les visuels.
- Oublier de fournir les relations.
- Publier sans rapprocher un total.

## Conseil de Khaled Belhaj

> Rapprochez toujours un total avec une source connue avant de discuter d'un graphique.

## Catégories complémentaires

- [DAX](../06-DAX/README.fr.md) · Écrire et comprendre des mesures DAX justes, au détail comme au total.
- [Power Query](../05-Power-Query/README.fr.md) · Importer, nettoyer et fiabiliser des données avec le langage M, dans Excel comme dans Power BI.
- [Visualisation de données](../20-Data-Visualization/README.fr.md) · Choisir la bonne forme, guider la lecture et rendre les rapports accessibles.
