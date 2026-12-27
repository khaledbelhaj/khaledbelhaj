# GR-VIZ-017 · Simplify an overloaded page

### Réduire une page surchargée

[Data Visualization](../README.md) · [Visualisation de données](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-VIZ-017)

| Field | Value |
|---|---|
| **ID** | GR-VIZ-017 |
| **CATEGORY** | Data Visualization · Design and data storytelling |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Power BI consultant, Data analyst, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Remove items until the page answers a single question.

**FR.** Retirer des éléments jusqu'à ce que la page réponde à une seule question.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{VISUAL_LIST}}` | Visual list | Liste des visuels | 4 cards, 1 line chart, 1 matrix · 4 cartes, 1 courbe, 1 matrice |
| `{{BUSINESS_QUESTIONS}}` | Business questions | Questions métier | Which region is declining and why? · Quelle région recule et pourquoi ? |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a data designer who puts the reader's question before decoration.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Remove items until the page answers a single question.

# Data supplied
- Visual list: {{VISUAL_LIST}}
- Business questions: {{BUSINESS_QUESTIONS}}

# Method
1. Match each visual in {{VISUAL_LIST}} with one of {{BUSINESS_QUESTIONS}}.
2. Sort: keep, merge, move, delete.
3. Justify each deletion in one line.
4. Give the new layout and what is lost.

# Rules
- Justify each visual by the question it answers.
- Never use colour as the only way to convey information.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of visual, question, decision, reason; new grid.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es designer de données qui place la question du lecteur avant la décoration.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Retirer des éléments jusqu'à ce que la page réponde à une seule question.

# Données fournies
- Liste des visuels : {{VISUAL_LIST}}
- Questions métier : {{BUSINESS_QUESTIONS}}

# Méthode
1. Associe chaque visuel de {{VISUAL_LIST}} à une question de {{BUSINESS_QUESTIONS}}.
2. Classe : garder, fusionner, déplacer, supprimer.
3. Justifie chaque suppression en une ligne.
4. Donne la nouvelle disposition et ce que l'on perd.

# Règles
- Justifie chaque visuel par la question à laquelle il répond.
- N'utilise jamais la couleur comme seul moyen de transmettre une information.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau visuel, question, décision, raison ; nouvelle grille.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of visual, question, decision, reason; new grid.

**FR.** Tableau visuel, question, décision, raison ; nouvelle grille.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** 14 visuals: 5 kept, 3 merged, 4 moved, 2 deleted because no question matched.

**FR.** 14 visuels : 5 gardés, 3 fusionnés, 4 déplacés, 2 supprimés, car sans question associée.

## VALIDATION · VALIDATION

**EN.** Nobody asks for the deleted items for two weeks.

**FR.** Personne ne réclame les éléments supprimés pendant deux semaines.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Reducing size instead of number.
- Deleting without warning the main user.

**FR**

- Réduire la taille au lieu du nombre.
- Supprimer sans prévenir l'utilisateur principal.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Ask "who would miss it if it were gone?". Silence is an answer.
>
> **FR.** Demandez « qui serait gêné si on l'enlevait ? ». Le silence est une réponse.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-VIZ-002](GR-VIZ-002.md) · Design a dashboard for one specific meeting · Concevoir un tableau de bord pour une réunion précise
- [GR-VIZ-005](GR-VIZ-005.md) · Design an executive summary page · Dessiner une page de synthèse pour dirigeants
- [GR-DAX-025](../../06-DAX/prompts/GR-DAX-025.md) · Replace a heavy calculation with window functions · Remplacer un calcul lourd par les fonctions de fenêtre

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
