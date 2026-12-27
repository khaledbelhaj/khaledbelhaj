![Power Query](../images/covers/05-Power-Query.svg)

[English](README.md) · **Français** · [Bibliothèque](../README.fr.md) · [Ouvrir dans AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/library?cat=05-Power-Query)

# Power Query

Importer, nettoyer et fiabiliser des données avec le langage M, dans Excel comme dans Power BI.

**Sommaire** · [Débutant (3)](#débutant) · [Intermédiaire (9)](#intermédiaire) · [Expert (6)](#expert) · [Exemple d'utilisation](#exemple-dutilisation) · [Résultats attendus](#résultats-attendus) · [Erreurs fréquentes](#erreurs-fréquentes) · [Conseil de Khaled Belhaj](#conseil-de-khaled-belhaj) · [Catégories complémentaires](#catégories-complémentaires)

## Débutant

| ID | Prompt | Outils | Durée |
|---|---|---|---|
| [GR-PQ-001](prompts/GR-PQ-001.md) | **Nettoyer une table importée étape par étape**<br>Transformer un export brut en table typée, avec des étapes relisibles. | ChatGPT, Claude, Gemini, Microsoft Copilot | 6 min |
| [GR-PQ-007](prompts/GR-PQ-007.md) | **Décider du sort des valeurs nulles**<br>Choisir pour chaque colonne entre garder, remplacer, compléter ou rejeter les valeurs nulles. | ChatGPT, Claude, Gemini, Microsoft Copilot | 5 min |
| [GR-PQ-015](prompts/GR-PQ-015.md) | **Expliquer une requête M héritée**<br>Comprendre une requête écrite par quelqu'un d'autre avant d'y toucher. | ChatGPT, Claude, Gemini, Microsoft Copilot | 5 min |

## Intermédiaire

| ID | Prompt | Outils | Durée |
|---|---|---|---|
| [GR-PQ-002](prompts/GR-PQ-002.md) | **Consolider un dossier de fichiers Excel hétérogènes**<br>Combiner des fichiers mensuels dont les colonnes ou les feuilles varient. | ChatGPT, Claude, Gemini, Microsoft Copilot | 10 min |
| [GR-PQ-003](prompts/GR-PQ-003.md) | **Isoler les erreurs de ligne sans bloquer l'actualisation**<br>Charger les lignes valides et garder les lignes en erreur visibles et expliquées. | ChatGPT, Claude, Gemini, Microsoft Copilot | 7 min |
| [GR-PQ-004](prompts/GR-PQ-004.md) | **Déplier un fichier JSON imbriqué en tables**<br>Convertir une réponse JSON en une ou plusieurs tables au bon grain. | ChatGPT, Claude, Gemini, Microsoft Copilot | 8 min |
| [GR-PQ-005](prompts/GR-PQ-005.md) | **Extraire des tableaux d'un PDF et vérifier la reprise**<br>Récupérer un tableau sur plusieurs pages et prouver qu'aucune ligne ne manque. | ChatGPT, Claude, Gemini, Microsoft Copilot | 9 min |
| [GR-PQ-008](prompts/GR-PQ-008.md) | **Détecter des anomalies dès le chargement**<br>Signaler les lignes suspectes avant qu'elles n'atteignent le modèle. | ChatGPT, Claude, Gemini, Microsoft Copilot | 8 min |
| [GR-PQ-010](prompts/GR-PQ-010.md) | **Générer un calendrier dynamique complet**<br>Produire une table de dates sans trou, avec exercice fiscal et libellés bilingues. | ChatGPT, Claude, Gemini, Microsoft Copilot | 7 min |
| [GR-PQ-011](prompts/GR-PQ-011.md) | **Dépivoter un tableau croisé à double en-tête**<br>Transformer un tableau destiné à la lecture en table exploitable. | ChatGPT, Claude, Gemini, Microsoft Copilot | 7 min |
| [GR-PQ-013](prompts/GR-PQ-013.md) | **Paramétrer les sources pour passer de test à production**<br>Changer d'environnement sans modifier chaque requête. | ChatGPT, Claude, Gemini, Microsoft Copilot | 6 min |
| [GR-PQ-017](prompts/GR-PQ-017.md) | **Fusionner des requêtes sans multiplier les lignes**<br>Choisir la bonne jointure et prouver que le grain est conservé. | ChatGPT, Claude, Gemini, Microsoft Copilot | 6 min |

## Expert

| ID | Prompt | Outils | Durée |
|---|---|---|---|
| [GR-PQ-006](prompts/GR-PQ-006.md) | **Écrire une fonction M personnalisée et documentée**<br>Créer une fonction réutilisable avec types, valeurs par défaut et message d'erreur clair. | ChatGPT, Claude, Gemini, Microsoft Copilot | 9 min |
| [GR-PQ-009](prompts/GR-PQ-009.md) | **Rétablir le Query Folding**<br>Faire exécuter les transformations par la source au lieu du poste ou de la passerelle. | ChatGPT, Claude, Gemini, Microsoft Copilot | 10 min |
| [GR-PQ-012](prompts/GR-PQ-012.md) | **Rapprocher deux listes par correspondance approximative**<br>Associer des noms écrits différemment, avec un niveau de confiance visible. | ChatGPT, Claude, Gemini, Microsoft Copilot | 9 min |
| [GR-PQ-014](prompts/GR-PQ-014.md) | **Lire une API paginée proprement**<br>Récupérer toutes les pages d'une API sans doublon ni boucle infinie. | ChatGPT, Claude, Gemini, Microsoft Copilot | 9 min |
| [GR-PQ-016](prompts/GR-PQ-016.md) | **Mettre en place une actualisation incrémentielle**<br>Ne recharger que les données récentes et garder l'historique stable. | ChatGPT, Claude, Gemini, Microsoft Copilot | 10 min |
| [GR-PQ-018](prompts/GR-PQ-018.md) | **Créer une dimension propre à partir d'une colonne sale**<br>Remplacer des centaines de variantes par une table de correspondance maintenable. | ChatGPT, Claude, Gemini, Microsoft Copilot | 9 min |

## Exemple d'utilisation

Ouvrez [GR-PQ-001](prompts/GR-PQ-001.md), copiez le prompt français, puis remplacez les variables.

**Nettoyer une table importée étape par étape**

- Objectif : Transformer un export brut en table typée, avec des étapes relisibles.
- Résultat obtenu avec des données fictives : `Table.TransformColumns(Source, {{"city", each Text.Proper(Text.Trim(_)), type text}})` ramène « TUNIS » et « tunis » à « Tunis ».
- Contrôle : Comparez le nombre de lignes et la somme d'une colonne avant et après.

## Résultats attendus

Une requête M commentée, prête à coller dans l'éditeur avancé.

## Erreurs fréquentes

- Dépendre de la position des colonnes.
- Ignorer les lignes en erreur.
- Taper les paramètres régionaux au hasard.

## Conseil de Khaled Belhaj

> Comptez les lignes à l'entrée et à la sortie. Une différence inexpliquée est un défaut.

## Catégories complémentaires

- [DAX](../06-DAX/README.fr.md) · Écrire et comprendre des mesures DAX justes, au détail comme au total.
- [Excel](../04-Excel/README.fr.md) · Écrire, corriger et sécuriser des classeurs, avec une solution pour Excel 2016 quand une fonction récente est utilisée.
- [SQL](../07-SQL/README.fr.md) · Interroger, contrôler et documenter une base de données avec des requêtes vérifiables.
