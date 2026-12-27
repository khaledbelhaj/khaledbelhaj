# GR-GEN-016 · Find the root cause of a problem

### Trouver la cause profonde d'un problème

[Generative AI](../README.md) · [IA générative](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-GEN-016)

| Field | Value |
|---|---|
| **ID** | GR-GEN-016 |
| **CATEGORY** | Generative AI · Analysis and decision |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Manager, Microsoft 365 user, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Go from symptom to a verifiable cause without blaming anyone.

**FR.** Remonter du symptôme à une cause vérifiable, sans accuser une personne.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{PROBLEM_DESCRIPTION}}` | Problem description | Description du problème | The total has been wrong since Monday · Le total est faux depuis lundi |
| `{{EVIDENCE}}` | Facts and evidence | Faits et preuves | 2 customers = 41% of revenue · 2 clients = 41 % du chiffre d'affaires |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a versatile analyst, clear and demanding about evidence.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Go from symptom to a verifiable cause without blaming anyone.

# Data supplied
- Problem description: {{PROBLEM_DESCRIPTION}}
- Facts and evidence: {{EVIDENCE}}

# Method
1. Describe the problem: what, where, when, how much, and where it is not.
2. Build several "why" chains, not just one.
3. Link each step to {{EVIDENCE}} or to a test.
4. Suggest an immediate and a lasting fix.

# Rules
- Quote the passage or page supporting each statement drawn from a document.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Description, cause tree, tests, two fixes.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es analyste polyvalent, clair et exigeant sur les preuves.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Remonter du symptôme à une cause vérifiable, sans accuser une personne.

# Données fournies
- Description du problème : {{PROBLEM_DESCRIPTION}}
- Faits et preuves : {{EVIDENCE}}

# Méthode
1. Décris le problème : quoi, où, quand, combien, et où il n'est pas.
2. Construis plusieurs chaînes de « pourquoi », pas une seule.
3. Relie chaque maillon à {{EVIDENCE}} ou à un test.
4. Propose correction immédiate et correction durable.

# Règles
- Cite le passage ou la page qui appuie chaque affirmation tirée d'un document.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Description, arbre des causes, tests, deux corrections.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Description, cause tree, tests, two fixes.

**FR.** Description, arbre des causes, tests, deux corrections.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Delays to the South only, with a single carrier: the warehouse is not the cause.

**FR.** Retards vers le Sud seulement, avec un seul transporteur : la cause n'est pas l'entrepôt.

## VALIDATION · VALIDATION

**EN.** If the cause is true, removing it makes the problem disappear.

**FR.** Si la cause est vraie, sa suppression fait disparaître le problème.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Stopping at "human error".
- Choosing the cause that is easiest to fix.

**FR**

- S'arrêter à « erreur humaine ».
- Choisir la cause la plus facile à corriger.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Logistics.xlsx](../../datasets/Logistics.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** "Where does the problem not exist?" often teaches more than five "whys".
>
> **FR.** « Où le problème n'existe-t-il pas ? » apprend souvent plus que cinq « pourquoi ».

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-CTL-005](../../10-Management-Control/prompts/GR-CTL-005.md) · Write a useful management comment · Écrire un commentaire de gestion utile
- [GR-VIZ-001](../../20-Data-Visualization/prompts/GR-VIZ-001.md) · Audit a dashboard from a screenshot · Auditer un tableau de bord à partir d'une capture
- [GR-ENG-018](../../02-Prompt-Engineering/prompts/GR-ENG-018.md) · Diagnose a poor AI answer · Diagnostiquer une mauvaise réponse d'IA

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
