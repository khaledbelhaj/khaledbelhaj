# GR-PAU-007 · Speed up a slow flow

### Accélérer un flux trop lent

[Power Automate](../README.md) · [Power Automate](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PAU-007)

| Field | Value |
|---|---|
| **ID** | GR-PAU-007 |
| **CATEGORY** | Power Automate · Make reliable and maintain |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Microsoft Copilot, Copilot Studio |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Digital transformation, Microsoft 365 user, Developer |

## OBJECTIVE · OBJECTIF

**EN.** Cut a flow's duration without changing its result.

**FR.** Réduire la durée d'un flux sans changer son résultat.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{PROCESS_STEPS}}` | Process steps | Étapes du processus | Request, check, approval, payment · Demande, contrôle, accord, paiement |
| `{{REFRESH_HISTORY}}` | Run history | Historique d'exécution | 10 runs, 2 failures, 14 minutes on average · 10 exécutions, 2 échecs, 14 minutes en moyenne |
| `{{DATA_VOLUME}}` | Data volume | Volume de données | 2 million rows, 300 a month · 2 millions de lignes, 300 par mois |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a Power Automate flow designer who plans for failure.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Cut a flow's duration without changing its result.

# Data supplied
- Process steps: {{PROCESS_STEPS}}
- Run history: {{REFRESH_HISTORY}}
- Data volume: {{DATA_VOLUME}}

# Method
1. Locate the long step using history.
2. Filter at source instead of looping.
3. Replace loops with select and filter array.
4. Turn on concurrency only if order does not matter.

# Rules
- Official reminders: 500 actions per flow, loop concurrency from 1 to 50, 1 by default.
- Describe trigger, conditions, errors and recovery.
- Put no secret or personal account in a flow.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Guilty step, change, effect to measure, risk.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es concepteur de flux Power Automate qui prévoit la panne.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Réduire la durée d'un flux sans changer son résultat.

# Données fournies
- Étapes du processus : {{PROCESS_STEPS}}
- Historique d'exécution : {{REFRESH_HISTORY}}
- Volume de données : {{DATA_VOLUME}}

# Méthode
1. Localise l'étape longue avec l'historique.
2. Filtre à la source au lieu de boucler.
3. Remplace les boucles par sélection et filtre de tableau.
4. Active la concurrence seulement si l'ordre n'importe pas.

# Règles
- Rappels officiels : 500 actions par flux, concurrence d'une boucle de 1 à 50, 1 par défaut.
- Décris déclencheur, conditions, erreurs et reprise.
- N'inscris aucun secret ni compte personnel dans un flux.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Étape fautive, changement, effet à mesurer, risque.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Guilty step, change, effect to measure, risk.

**FR.** Étape fautive, changement, effet à mesurer, risque.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Looping over 3,000 rows to keep 40: filter in the query, the loop handles only 40.

**FR.** Boucle sur 3 000 lignes pour en garder 40 : filtrer dans la requête, la boucle n'en traite plus que 40.

## VALIDATION · VALIDATION

**EN.** Same result, same row count, duration compared over three runs.

**FR.** Même résultat, même nombre de lignes, durée comparée sur trois exécutions.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Setting concurrency to 50 with a shared variable.
- Optimising a two-second step.

**FR**

- Mettre la concurrence à 50 avec une variable partagée.
- Optimiser une étape de deux secondes.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** A variable changed in a parallel loop gives a wrong result without an error.
>
> **FR.** Une variable modifiée dans une boucle parallèle donne un résultat faux, sans erreur.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-072](../../04-Excel/prompts/GR-XLS-072.md) · Speed up a slow workbook · Accélérer un classeur lent
- [GR-DAX-004](../../06-DAX/prompts/GR-DAX-004.md) · Speed up a slow DAX measure · Optimiser une mesure DAX lente
- [GR-XLS-012](../../04-Excel/prompts/GR-XLS-012.md) · Replace legacy array formulas · Remplacer des formules matricielles héritées

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
