# GR-PRJ-001 · Write a project charter

### Rédiger une fiche de cadrage de projet

[Project Management](../README.md) · [Gestion de projet](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PRJ-001)

| Field | Value |
|---|---|
| **ID** | GR-PRJ-001 |
| **CATEGORY** | Project Management · Launch and plan |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Manager, Power BI consultant, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Set out on one page the problem, expected result and limits.

**FR.** Fixer en une page le problème, le résultat attendu et les limites.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{PROJECT_IDEA}}` | Project idea | Idée de projet | Close in 4 days instead of 9 · Clôturer en 4 jours au lieu de 9 |
| `{{STAKEHOLDERS}}` | Stakeholders (roles) | Parties prenantes (rôles) | Management, accounting, branches · Direction, comptabilité, agences |
| `{{AVAILABLE_BUDGET}}` | Available budget | Budget disponible | 18 000 · 18 000 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an experienced project manager who makes risks visible.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Set out on one page the problem, expected result and limits.

# Data supplied
- Project idea: {{PROJECT_IDEA}}
- Stakeholders (roles): {{STAKEHOLDERS}}
- Available budget: {{AVAILABLE_BUDGET}}

# Method
1. Describe the problem and its current cost, if known.
2. State a measurable, dated result.
3. Write what is included and excluded.
4. List decision-makers, risks and stop criteria.

# Rules
- Name an owner and a date for each action, or write "to be specified".
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
One-page charter, open questions.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es chef de projet expérimenté qui rend les risques visibles.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Fixer en une page le problème, le résultat attendu et les limites.

# Données fournies
- Idée de projet : {{PROJECT_IDEA}}
- Parties prenantes (rôles) : {{STAKEHOLDERS}}
- Budget disponible : {{AVAILABLE_BUDGET}}

# Méthode
1. Décris le problème et son coût actuel, si connu.
2. Formule un résultat mesurable et daté.
3. Écris ce qui est inclus et exclu.
4. Liste décideurs, risques et critères d'arrêt.

# Règles
- Nomme un responsable et une date pour chaque action, ou écris « à préciser ».
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Fiche d'une page, questions ouvertes.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** One-page charter, open questions.

**FR.** Fiche d'une page, questions ouvertes.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Result: close in 4 working days instead of 9, by June. Excluded: the foreign subsidiary.

**FR.** Résultat : clôture en 4 jours ouvrés au lieu de 9, au plus tard en juin. Exclu : la filiale étrangère.

## VALIDATION · VALIDATION

**EN.** The sponsor signs without asking for explanations.

**FR.** Le commanditaire signe sans demander d'explication.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Describing the solution instead of the problem.
- Forgetting what is excluded.

**FR**

- Décrire la solution à la place du problème.
- Oublier ce qui est exclu.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** The "excluded" line will serve you more often than all the others.
>
> **FR.** La ligne « exclu » vous servira plus souvent que toutes les autres.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-GEN-013](../../01-General-AI/prompts/GR-GEN-013.md) · Build an honest business plan · Construire un business plan honnête
- [GR-BIN-007](../../23-Business-Intelligence/prompts/GR-BIN-007.md) · Measure the value of a BI project · Mesurer la valeur d'un projet décisionnel
- [GR-AUT-012](../../17-Automation/prompts/GR-AUT-012.md) · Compute the real gain of an automation · Calculer le gain réel d'une automatisation

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
