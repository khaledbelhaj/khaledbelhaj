![Power Automate](../images/covers/18-Power-Automate.svg)

[English](README.md) · **Français** · [Bibliothèque](../README.fr.md) · [Ouvrir dans AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/library?cat=18-Power-Automate)

# Power Automate

Concevoir des flux fiables : approbations, fichiers, alertes, erreurs et maintenance.

**Sommaire** · [Débutant (1)](#débutant) · [Intermédiaire (6)](#intermédiaire) · [Expert (3)](#expert) · [Exemple d'utilisation](#exemple-dutilisation) · [Résultats attendus](#résultats-attendus) · [Erreurs fréquentes](#erreurs-fréquentes) · [Conseil de Khaled Belhaj](#conseil-de-khaled-belhaj) · [Catégories complémentaires](#catégories-complémentaires)

## Débutant

| ID | Prompt | Outils | Durée |
|---|---|---|---|
| [GR-PAU-001](prompts/GR-PAU-001.md) | **Décrire un flux Power Automate avant de le créer**<br>Transformer une tâche en flux clair : déclencheur, étapes, erreurs. | ChatGPT, Claude, Microsoft Copilot, Copilot Studio | 6 min |

## Intermédiaire

| ID | Prompt | Outils | Durée |
|---|---|---|---|
| [GR-PAU-002](prompts/GR-PAU-002.md) | **Construire un circuit d'approbation**<br>Concevoir une approbation avec seuils, relances et absence du valideur. | ChatGPT, Claude, Microsoft Copilot, Copilot Studio | 8 min |
| [GR-PAU-003](prompts/GR-PAU-003.md) | **Traiter les fichiers déposés dans un dossier**<br>Contrôler, renommer et classer des fichiers sans en perdre. | ChatGPT, Claude, Microsoft Copilot, Copilot Studio | 8 min |
| [GR-PAU-004](prompts/GR-PAU-004.md) | **Écrire des expressions Power Automate**<br>Obtenir une expression exacte avec gestion du vide et du fuseau horaire. | ChatGPT, Claude, Microsoft Copilot, Copilot Studio | 7 min |
| [GR-PAU-005](prompts/GR-PAU-005.md) | **Envoyer des alertes utiles depuis des données**<br>Prévenir la bonne personne une seule fois, avec l'action à faire. | ChatGPT, Claude, Microsoft Copilot, Copilot Studio | 7 min |
| [GR-PAU-008](prompts/GR-PAU-008.md) | **Auditer les flux d'une équipe**<br>Repérer flux orphelins, risqués ou en échec. | ChatGPT, Claude, Microsoft Copilot, Copilot Studio | 7 min |
| [GR-PAU-010](prompts/GR-PAU-010.md) | **Documenter un flux pour sa maintenance**<br>Permettre à une autre personne de reprendre un flux sans son auteur. | ChatGPT, Claude, Microsoft Copilot, Copilot Studio | 7 min |

## Expert

| ID | Prompt | Outils | Durée |
|---|---|---|---|
| [GR-PAU-006](prompts/GR-PAU-006.md) | **Gérer les erreurs et reprises d'un flux**<br>Éviter les échecs silencieux et les doublons après reprise. | ChatGPT, Claude, Microsoft Copilot, Copilot Studio | 9 min |
| [GR-PAU-007](prompts/GR-PAU-007.md) | **Accélérer un flux trop lent**<br>Réduire la durée d'un flux sans changer son résultat. | ChatGPT, Claude, Microsoft Copilot, Copilot Studio | 9 min |
| [GR-PAU-009](prompts/GR-PAU-009.md) | **Ajouter l'IA dans un flux avec contrôle**<br>Utiliser l'IA pour extraire ou classer, avec contrôle avant écriture. | ChatGPT, Claude, Microsoft Copilot, Copilot Studio | 10 min |

## Exemple d'utilisation

Ouvrez [GR-PAU-005](prompts/GR-PAU-005.md), copiez le prompt français, puis remplacez les variables.

**Envoyer des alertes utiles depuis des données**

- Objectif : Prévenir la bonne personne une seule fois, avec l'action à faire.
- Résultat obtenu avec des données fictives : « Stock I042 à 0 depuis hier. Délai du fournisseur : voir fiche. Commander aujourd'hui ? »
- Contrôle : Une situation qui dure dix jours produit une alerte, pas dix.

## Résultats attendus

Un flux décrit étape par étape, avec ses cas d'erreur et ses tests.

## Erreurs fréquentes

- Oublier l'absence du valideur.
- Créer des doublons à la reprise.
- Alerter tout le monde.

## Conseil de Khaled Belhaj

> Écrivez d'abord ce qui arrête le flux.

## Catégories complémentaires

- [Automatisation Excel](../17-Automation/README.fr.md) · Supprimer les tâches répétitives avec Power Query, macros ou Office Scripts, sans perdre le contrôle.
- [Agents IA](../16-AI-Agents/README.fr.md) · Quinze agents entièrement spécifiés, puis les prompts pour concevoir, tester et surveiller les vôtres.
- [Microsoft Copilot](../15-Microsoft-Copilot/README.fr.md) · Demandes adaptées à Copilot dans Word, Outlook, Teams, Excel, Power BI et Copilot Studio.
