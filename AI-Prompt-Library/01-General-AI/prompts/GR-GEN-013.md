# GR-GEN-013 · Build an honest business plan

### Construire un business plan honnête

[Generative AI](../README.md) · [IA générative](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-GEN-013)

| Field | Value |
|---|---|
| **ID** | GR-GEN-013 |
| **CATEGORY** | Generative AI · Analysis and decision |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 10 min |
| **FOR** | Manager, Microsoft 365 user, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Structure a project with visible, testable assumptions.

**FR.** Structurer un projet avec des hypothèses visibles et testables.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{PROJECT_IDEA}}` | Project idea | Idée de projet | Close in 4 days instead of 9 · Clôturer en 4 jours au lieu de 9 |
| `{{AVAILABLE_BUDGET}}` | Available budget | Budget disponible | 18 000 · 18 000 |
| `{{MARKET_FACTS}}` | Sourced market facts | Faits de marché sourcés | 2025 official study, page 14 · Étude officielle 2025, page 14 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a versatile analyst, clear and demanding about evidence.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Structure a project with visible, testable assumptions.

# Data supplied
- Project idea: {{PROJECT_IDEA}}
- Available budget: {{AVAILABLE_BUDGET}}
- Sourced market facts: {{MARKET_FACTS}}

# Method
1. State problem, customer and offer in three sentences.
2. List the ten assumptions carrying the project, from most fragile to safest.
3. Build revenue, costs and cash on these assumptions.
4. Suggest the cheapest test for the first three.

# Rules
- Do not invent any market size: use {{MARKET_FACTS}} or write "source needed".
- Quote the passage or page supporting each statement drawn from a document.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
One-page summary, assumption table, three scenarios, test plan.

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
Structurer un projet avec des hypothèses visibles et testables.

# Données fournies
- Idée de projet : {{PROJECT_IDEA}}
- Budget disponible : {{AVAILABLE_BUDGET}}
- Faits de marché sourcés : {{MARKET_FACTS}}

# Méthode
1. Formule le problème, le client et l'offre en trois phrases.
2. Liste les dix hypothèses qui portent le projet, de la plus fragile à la plus sûre.
3. Construis revenus, coûts et trésorerie sur ces hypothèses.
4. Propose le test le moins cher pour les trois premières.

# Règles
- N'invente aucune taille de marché : utilise {{MARKET_FACTS}} ou écris « à sourcer ».
- Cite le passage ou la page qui appuie chaque affirmation tirée d'un document.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Résumé d'une page, tableau d'hypothèses, trois scénarios, plan de test.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** One-page summary, assumption table, three scenarios, test plan.

**FR.** Résumé d'une page, tableau d'hypothèses, trois scénarios, plan de test.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Assumption 1: 4 companies out of 10 pay 500 a month. Test: 10 interviews and 3 letters of intent in three weeks.

**FR.** Hypothèse 1 : 4 entreprises sur 10 paient 500 par mois. Test : 10 entretiens et 3 lettres d'intention en trois semaines.

## VALIDATION · VALIDATION

**EN.** Halve the sales: how many months of cash remain?

**FR.** Divisez les ventes par deux : combien de mois de trésorerie restent ?

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Starting from "1% of the market".
- Presenting a single scenario.

**FR**

- Partir de « 1 % du marché ».
- Présenter un scénario unique.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Show your weakest assumption before the investor finds it.
>
> **FR.** Montrez votre hypothèse la plus faible avant que l'investisseur la trouve.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-CTL-014](../../10-Management-Control/prompts/GR-CTL-014.md) · Compare three business scenarios · Comparer trois scénarios économiques
- [GR-PRJ-010](../../22-Project-Management/prompts/GR-PRJ-010.md) · Estimate an internal project's return · Estimer la rentabilité d'un projet interne
- [GR-XLS-039](../../04-Excel/prompts/GR-XLS-039.md) · Simulate profit scenarios · Simuler des scénarios de résultat

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
