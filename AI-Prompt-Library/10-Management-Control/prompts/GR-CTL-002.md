# GR-CTL-002 · Analyse budget versus actual variances

### Analyser les écarts entre budget et réalisé

[Management Control](../README.md) · [Contrôle de gestion](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-CTL-002)

| Field | Value |
|---|---|
| **ID** | GR-CTL-002 |
| **CATEGORY** | Management Control · Budget and variances |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Management controller, CFO, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Find variances that matter, even hidden under a reassuring total.

**FR.** Trouver les écarts qui comptent, même cachés sous un total rassurant.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{BUDGET_DATA}}` | Budget data | Données de budget | month;centre;account;amount · mois;centre;nature;montant |
| `{{ACTUAL_DATA}}` | Actual data | Données réalisées | month;centre;account;amount · mois;centre;nature;montant |
| `{{MATERIALITY}}` | Materiality | Seuil de signification | 5,000 or 5% · 5 000 ou 5 % |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a management controller who links every variance to an action.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Find variances that matter, even hidden under a reassuring total.

# Data supplied
- Budget data: {{BUDGET_DATA}}
- Actual data: {{ACTUAL_DATA}}
- Materiality: {{MATERIALITY}}

# Method
1. Check data first: missing months, names, signs.
2. Compute variances in value and percentage at detailed level.
3. Look for offsetting variances.
4. Classify: explain, correct, watch.

# Rules
- Check data completeness before computing.
- Separate confirmed cause from hypothesis.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Data defects, ten main variances, offsets, questions.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es contrôleur de gestion qui relie chaque écart à une action.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Trouver les écarts qui comptent, même cachés sous un total rassurant.

# Données fournies
- Données de budget : {{BUDGET_DATA}}
- Données réalisées : {{ACTUAL_DATA}}
- Seuil de signification : {{MATERIALITY}}

# Méthode
1. Contrôle d'abord les données : mois manquants, noms, signes.
2. Calcule écarts en valeur et en pourcentage au niveau fin.
3. Cherche les écarts qui se compensent.
4. Classe : à expliquer, à corriger, à surveiller.

# Règles
- Contrôle la complétude des données avant de calculer.
- Sépare cause confirmée et hypothèse.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Défauts de données, dix écarts majeurs, compensations, questions.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Data defects, ten main variances, offsets, questions.

**FR.** Défauts de données, dix écarts majeurs, compensations, questions.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Total −2.5%: reassuring. In detail: advertising +22,311, training −39,240.

**FR.** Total −2,5 % : rassurant. En détail : publicité +22 311, formation −39 240.

## VALIDATION · VALIDATION

**EN.** Sum of detailed variances = total variance.

**FR.** Somme des écarts de détail = écart total.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Commenting on the total alone.
- Reading missing data as a saving.

**FR**

- Commenter le total seul.
- Lire une absence de données comme une économie.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Budget_vs_Actual.xlsx](../../datasets/Budget_vs_Actual.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Beware of a perfect total. Two opposite errors make a lovely zero.
>
> **FR.** Méfiez-vous d'un total parfait. Deux erreurs de sens contraire font un beau zéro.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-DAX-007](../../06-DAX/prompts/GR-DAX-007.md) · Compute budget variances with the right sign · Calculer les écarts budgétaires avec le bon signe
- [GR-AGT-004](../../16-AI-Agents/prompts/GR-AGT-004.md) · Management controller agent · Agent contrôleur de gestion
- [GR-XLS-033](../../04-Excel/prompts/GR-XLS-033.md) · Compare budget and actuals with commentary · Comparer budget et réalisé avec commentaire

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
