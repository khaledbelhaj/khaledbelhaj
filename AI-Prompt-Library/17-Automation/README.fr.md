![Automatisation Excel](../images/covers/17-Automation.svg)

[English](README.md) · **Français** · [Bibliothèque](../README.fr.md) · [Ouvrir dans AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/library?cat=17-Automation)

# Automatisation Excel

Supprimer les tâches répétitives avec Power Query, macros ou Office Scripts, sans perdre le contrôle.

**Sommaire** · [Intermédiaire (10)](#intermédiaire) · [Expert (2)](#expert) · [Exemple d'utilisation](#exemple-dutilisation) · [Résultats attendus](#résultats-attendus) · [Erreurs fréquentes](#erreurs-fréquentes) · [Conseil de Khaled Belhaj](#conseil-de-khaled-belhaj) · [Catégories complémentaires](#catégories-complémentaires)

## Intermédiaire

| ID | Prompt | Outils | Durée |
|---|---|---|---|
| [GR-AUT-001](prompts/GR-AUT-001.md) | **Écrire une macro VBA sûre et commentée**<br>Automatiser une tâche Excel avec une macro qui prévient, contrôle et s'arrête proprement. | ChatGPT, Claude, Gemini, Microsoft Copilot | 8 min |
| [GR-AUT-002](prompts/GR-AUT-002.md) | **Déboguer une macro VBA**<br>Trouver la cause d'une erreur VBA et la corriger sans tout réécrire. | ChatGPT, Claude, Gemini, Microsoft Copilot | 6 min |
| [GR-AUT-004](prompts/GR-AUT-004.md) | **Écrire un Office Script pour Excel sur le web**<br>Automatiser une tâche dans Excel sur le web, prête à être lancée par Power Automate. | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel | 8 min |
| [GR-AUT-005](prompts/GR-AUT-005.md) | **Choisir entre VBA, Power Query, Office Scripts et Power Automate**<br>Retenir l'outil le plus simple à maintenir pour une tâche donnée. | ChatGPT, Claude, Gemini, Microsoft Copilot | 7 min |
| [GR-AUT-007](prompts/GR-AUT-007.md) | **Automatiser la génération de rapports par client**<br>Produire un fichier par client à partir d'un modèle, sans mélange de données. | ChatGPT, Claude, Gemini, Microsoft Copilot | 6 min |
| [GR-AUT-008](prompts/GR-AUT-008.md) | **Documenter et sécuriser des macros existantes**<br>Recenser les macros d'un classeur, leur rôle et leurs dangers. | ChatGPT, Claude, Gemini, Microsoft Copilot | 6 min |
| [GR-AUT-009](prompts/GR-AUT-009.md) | **Cartographier un processus de reporting à automatiser**<br>Décider quoi automatiser, simplifier ou supprimer dans un reporting récurrent. | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 | 8 min |
| [GR-AUT-010](prompts/GR-AUT-010.md) | **Écrire un script Python pour traiter des fichiers**<br>Obtenir un script court et sûr qui traite un lot de fichiers. | ChatGPT, Claude, Gemini, Microsoft Copilot | 7 min |
| [GR-AUT-011](prompts/GR-AUT-011.md) | **Planifier une clôture mensuelle automatisée**<br>Organiser tâches, dépendances et contrôles d'une clôture partiellement automatisée. | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 | 6 min |
| [GR-AUT-012](prompts/GR-AUT-012.md) | **Calculer le gain réel d'une automatisation**<br>Décider si une automatisation vaut son coût, entretien compris. | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 | 6 min |

## Expert

| ID | Prompt | Outils | Durée |
|---|---|---|---|
| [GR-AUT-003](prompts/GR-AUT-003.md) | **Moderniser une macro lente**<br>Accélérer une macro en traitant les données en mémoire. | ChatGPT, Claude, Gemini, Microsoft Copilot | 9 min |
| [GR-AUT-006](prompts/GR-AUT-006.md) | **Convertir une macro en Office Script**<br>Faire passer une macro du poste au web, en signalant ce qui ne passe pas. | ChatGPT, Claude, Gemini, Microsoft Copilot | 9 min |

## Exemple d'utilisation

Ouvrez [GR-AUT-001](prompts/GR-AUT-001.md), copiez le prompt français, puis remplacez les variables.

**Écrire une macro VBA sûre et commentée**

- Objectif : Automatiser une tâche Excel avec une macro qui prévient, contrôle et s'arrête proprement.
- Résultat obtenu avec des données fictives : `If MsgBox("Archiver " & n & " lignes ?", vbYesNo) <> vbYes Then Exit Sub` avant toute écriture.
- Contrôle : Exécutez en pas à pas (F8) sur trois lignes.

## Résultats attendus

Un script commenté ou un processus simplifié, avec test et retour en arrière.

## Erreurs fréquentes

- Automatiser un processus inutile.
- Exécuter une macro non lue.
- Oublier la personne qui la maintiendra.

## Conseil de Khaled Belhaj

> Simplifiez d'abord, automatisez ensuite.

## Catégories complémentaires

- [Excel](../04-Excel/README.fr.md) · Écrire, corriger et sécuriser des classeurs, avec une solution pour Excel 2016 quand une fonction récente est utilisée.
- [Power Automate](../18-Power-Automate/README.fr.md) · Concevoir des flux fiables : approbations, fichiers, alertes, erreurs et maintenance.
- [Agents IA](../16-AI-Agents/README.fr.md) · Quinze agents entièrement spécifiés, puis les prompts pour concevoir, tester et surveiller les vôtres.
