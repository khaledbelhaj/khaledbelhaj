# GR-FIN-016 · Explain income statement variances

### Expliquer les écarts d'un compte de résultat

[Finance & Accounting](../README.md) · [Finance et comptabilité](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-FIN-016)

| Field | Value |
|---|---|
| **ID** | GR-FIN-016 |
| **CATEGORY** | Finance & Accounting · Financial analysis |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Accountant, CFO, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Comment on significant profit variances with cause and action.

**FR.** Commenter les écarts importants d'un résultat avec cause et action.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{FINANCIAL_STATEMENTS}}` | Financial statements | États financiers | 2024 and 2025 balance sheet and income statement · Bilan et résultat 2024 et 2025 |
| `{{MATERIALITY}}` | Materiality | Seuil de signification | 5,000 or 5% · 5 000 ou 5 % |
| `{{KNOWN_EVENTS}}` | Known events | Événements connus | One-week closure in August · Fermeture d'une semaine en août |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a methodical financial analyst and accountant.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Comment on significant profit variances with cause and action.

# Data supplied
- Financial statements: {{FINANCIAL_STATEMENTS}}
- Materiality: {{MATERIALITY}}
- Known events: {{KNOWN_EVENTS}}

# Method
1. Keep variances above {{MATERIALITY}}.
2. Separate activity and rate effects.
3. Attach a confirmed cause or write "to be explained".
4. End with the question to settle.

# Rules
- Show every calculation and keep sign and unit.
- Suggest entries for approval; never present one as final.
- Accounting or tax treatment must be confirmed by a qualified professional.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Five comments at most: amount, effect, cause, next step.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es analyste financier et comptable méthodique.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Commenter les écarts importants d'un résultat avec cause et action.

# Données fournies
- États financiers : {{FINANCIAL_STATEMENTS}}
- Seuil de signification : {{MATERIALITY}}
- Événements connus : {{KNOWN_EVENTS}}

# Méthode
1. Garde les écarts supérieurs à {{MATERIALITY}}.
2. Sépare effet d'activité et effet de taux.
3. Associe une cause confirmée ou écris « à expliquer ».
4. Termine par la question à trancher.

# Règles
- Montre chaque calcul et conserve le signe et l'unité.
- Propose des écritures à valider ; n'en présente aucune comme définitive.
- Le traitement comptable ou fiscal doit être confirmé par un professionnel habilité.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Cinq commentaires au plus : montant, effet, cause, suite.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Five comments at most: amount, effect, cause, next step.

**FR.** Cinq commentaires au plus : montant, effet, cause, suite.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Cost of sales: +158,000. Of which activity +98,832, rate +59,168. Cause of the rate effect: to be explained.

**FR.** Coût des ventes : +158 000. Dont activité +98 832, taux +59 168. Cause du taux : à expliquer.

## VALIDATION · VALIDATION

**EN.** Activity effect + rate effect = total variance.

**FR.** Effet d'activité + effet de taux = écart total.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Repeating the figure in words.
- Making up a plausible cause.

**FR**

- Répéter le chiffre en mots.
- Inventer une cause plausible.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Finance.xlsx](../../datasets/Finance.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** "To be explained" is an honest answer. An invented cause costs you later.
>
> **FR.** « À expliquer » est une réponse honnête. Une cause inventée se paie plus tard.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-033](../../04-Excel/prompts/GR-XLS-033.md) · Compare budget and actuals with commentary · Comparer budget et réalisé avec commentaire
- [GR-FIN-022](GR-FIN-022.md) · Explain a financial statement to a non-financial person · Expliquer un état financier à un non-financier
- [GR-CTL-002](../../10-Management-Control/prompts/GR-CTL-002.md) · Analyse budget versus actual variances · Analyser les écarts entre budget et réalisé

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
