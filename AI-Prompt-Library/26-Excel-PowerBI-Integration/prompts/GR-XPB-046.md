# GR-XPB-046 · Estimate time saved without exaggerating

### Estimer un gain de temps sans l'exagérer

[Excel + Power BI](../README.md) · [Excel + Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XPB-046)

| Field | Value |
|---|---|
| **ID** | GR-XPB-046 |
| **CATEGORY** | Excel + Power BI · AI and automation |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Power BI consultant, Data analyst, Management controller, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Objectively compare the old and the new reporting process.

**FR.** Comparer objectivement l'ancien et le nouveau processus de reporting.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{TIME_SPENT}}` | Time spent | Temps passé | 6 hours a month · 6 heures par mois |
| `{{CURRENT_PRACTICES}}` | Current practices | Pratiques actuelles | Everyone keeps their own file version · Chacun garde sa version du fichier |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a consultant skilled in moving from Excel to Power BI and reconciling figures.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Objectively compare the old and the new reporting process.

# Data supplied
- Time spent: {{TIME_SPENT}}
- Current practices: {{CURRENT_PRACTICES}}

# Method
1. Measure times before and after on the same tasks.
2. Add upkeep, corrections and training.
3. Separate time saved from time shifted to others.
4. Word a careful result.

# Rules
- State for each step whether it happens in Excel, Power Query, Power BI Desktop or the service.
- Plan a numeric reconciliation between Excel and Power BI.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of before, after, shifted; concluding sentence; limits.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es consultant qui maîtrise le passage d'Excel à Power BI et la réconciliation des chiffres.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Comparer objectivement l'ancien et le nouveau processus de reporting.

# Données fournies
- Temps passé : {{TIME_SPENT}}
- Pratiques actuelles : {{CURRENT_PRACTICES}}

# Méthode
1. Mesure les durées avant et après sur les mêmes tâches.
2. Ajoute entretien, corrections et formation.
3. Sépare temps gagné et temps déplacé vers d'autres.
4. Formule un résultat prudent.

# Règles
- Précise pour chaque étape si elle se fait dans Excel, Power Query, Power BI Desktop ou le service.
- Prévois un rapprochement chiffré entre Excel et Power BI.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau avant, après, déplacé ; phrase de conclusion ; limites.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of before, after, shifted; concluding sentence; limits.

**FR.** Tableau avant, après, déplacé ; phrase de conclusion ; limites.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** 14 h before, 5 h after, with 2 h shifted to IT: net gain of 7 h, not 9 h.

**FR.** 14 h avant, 5 h après, dont 2 h déplacées vers l'informatique : gain net de 7 h, pas 9 h.

## VALIDATION · VALIDATION

**EN.** Three consecutive months measured.

**FR.** Trois mois consécutifs mesurés.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Comparing the worst month before with the best after.
- Announcing a percentage without a duration.

**FR**

- Comparer le pire mois d'avant au meilleur d'après.
- Annoncer un pourcentage sans durée.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Ask the team whether they confirm the figure. If not, do not publish it.
>
> **FR.** Demandez à l'équipe si elle confirme le chiffre. Sinon, ne le publiez pas.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-BIN-007](../../23-Business-Intelligence/prompts/GR-BIN-007.md) · Measure the value of a BI project · Mesurer la valeur d'un projet décisionnel
- [GR-AUT-012](../../17-Automation/prompts/GR-AUT-012.md) · Compute the real gain of an automation · Calculer le gain réel d'une automatisation
- [GR-TRN-012](../../19-Training-Education/prompts/GR-TRN-012.md) · Measure the real effect of training · Mesurer l'effet réel d'une formation

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
