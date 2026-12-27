# Atelier 2 · Interroger un modèle Power BI sans DAX libre

**Avancé · 3 h** · groupes de deux ou trois · données fictives

## Objectif

Comprendre comment un agent peut répondre avec des chiffres exacts, à partir du code de Tunisia Market Intelligence.

## Déroulé

1. Lire `backend/dax_tools.py` : six outils fixes, paramètres validés, aucun DAX écrit par l'IA.
2. Lancer `python evals/run.py`. Les quinze questions de routage passent sans appel à l'IA.
3. Ajouter trois questions au fichier d'évaluation, dont une en arabe. Prédire la route avant d'exécuter.
4. Lire `backend/guard.py` : une réponse est bloquée si un nombre ne vient pas des données renvoyées. Chercher une phrase fausse que ce contrôle laisse passer.
5. Proposer un septième outil : nom, paramètres, validation, test.

## Point de vigilance

Le contrôle vérifie les nombres, pas le sens. « A dépasse B » peut être faux avec deux nombres exacts.

## Critère de réussite

18 questions sur 18 bien routées, une limite du garde-fou décrite avec un exemple.

## Débriefing

- Quelle erreur aurait coûté le plus cher en situation réelle ?
- Qu'est-ce qui l'a arrêtée : une règle, un droit d'accès ou une personne ?
- Que faudrait-il mesurer pendant le premier mois ?

[Les cinq ateliers](README.md)
