# GR-PRJ-010 · Estimate an internal project's return

### Estimer la rentabilité d'un projet interne

[Project Management](../README.md) · [Gestion de projet](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PRJ-010)

| Field | Value |
|---|---|
| **ID** | GR-PRJ-010 |
| **CATEGORY** | Project Management · Run and close |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Manager, Power BI consultant, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Compare full costs and cautious gains before deciding.

**FR.** Comparer coûts complets et gains prudents avant de décider.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{PROJECT_BASELINE}}` | Project baseline | Référence du projet | 7 deliverables, end on 12 May, 18,000 · 7 livrables, fin le 12 mai, 18 000 |
| `{{COST_STRUCTURE}}` | Cost structure | Structure des coûts | Fixed 60,000, variable 25 per unit · Fixe 60 000, variable 25 par unité |
| `{{EXPECTED_BENEFITS}}` | Expected benefits | Bénéfices attendus | 700 a month, 12 hours saved · 700 par mois, 12 heures gagnées |
| `{{TIME_HORIZON}}` | Time horizon | Horizon de temps | 3 years · 3 ans |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an experienced project manager who makes risks visible.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Compare full costs and cautious gains before deciding.

# Data supplied
- Project baseline: {{PROJECT_BASELINE}}
- Cost structure: {{COST_STRUCTURE}}
- Expected benefits: {{EXPECTED_BENEFITS}}
- Time horizon: {{TIME_HORIZON}}

# Method
1. List costs: initial, recurring, internal time, exit.
2. Sort gains: real money, time, quality.
3. Compute three scenarios and payback.
4. Find the minimum gain making the project neutral.

# Rules
- Show time saved separately from money saved.
- Name an owner and a date for each action, or write "to be specified".
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Cash flow table, scenarios, break-even threshold, assumptions.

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
Comparer coûts complets et gains prudents avant de décider.

# Données fournies
- Référence du projet : {{PROJECT_BASELINE}}
- Structure des coûts : {{COST_STRUCTURE}}
- Bénéfices attendus : {{EXPECTED_BENEFITS}}
- Horizon de temps : {{TIME_HORIZON}}

# Méthode
1. Liste les coûts : initial, récurrent, temps interne, abandon.
2. Classe les gains : argent réel, temps, qualité.
3. Calcule trois scénarios et le délai de retour.
4. Cherche le gain minimal qui rend le projet neutre.

# Règles
- Présente le temps gagné séparément de l'argent économisé.
- Nomme un responsable et une date pour chaque action, ou écris « à préciser ».
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau des flux, scénarios, seuil neutre, hypothèses.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Cash flow table, scenarios, break-even threshold, assumptions.

**FR.** Tableau des flux, scénarios, seuil neutre, hypothèses.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Cost 18,000, cautious gain 700 a month: payback in 26 months. Neutral over 3 years at 500 a month.

**FR.** Coût 18 000, gain prudent 700 par mois : retour en 26 mois. Neutre sur 3 ans à 500 par mois.

## VALIDATION · VALIDATION

**EN.** Redo the calculation with half the gains.

**FR.** Refaites le calcul avec la moitié des gains.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Turning every minute saved into saved salary.
- Forgetting maintenance.

**FR**

- Convertir chaque minute gagnée en salaire économisé.
- Oublier la maintenance.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Ask: "what will we do with the time saved?" Without an answer, do not count it.
>
> **FR.** Demandez : « que fera-t-on du temps gagné ? » Sans réponse, ne le comptez pas.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-AGT-024](../../16-AI-Agents/prompts/GR-AGT-024.md) · Estimate an agent's cost and value · Estimer le coût et la valeur d'un agent
- [GR-AUT-012](../../17-Automation/prompts/GR-AUT-012.md) · Compute the real gain of an automation · Calculer le gain réel d'une automatisation
- [GR-GEN-013](../../01-General-AI/prompts/GR-GEN-013.md) · Build an honest business plan · Construire un business plan honnête

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
