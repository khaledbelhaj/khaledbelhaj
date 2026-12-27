# GR-FIN-019 · Produce a monthly financial report

### Produire un rapport financier mensuel

[Finance & Accounting](../README.md) · [Finance et comptabilité](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-FIN-019)

| Field | Value |
|---|---|
| **ID** | GR-FIN-019 |
| **CATEGORY** | Finance & Accounting · Reporting and preparation |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Accountant, CFO, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Build a short, stable, decision-oriented report.

**FR.** Construire un rapport court, stable et lié aux décisions.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{TRIAL_BALANCE}}` | Trial balance | Balance comptable | account;label;debit;credit · compte;libellé;débit;crédit |
| `{{BUDGET_DATA}}` | Budget data | Données de budget | month;centre;account;amount · mois;centre;nature;montant |
| `{{TARGET_AUDIENCE}}` | Target audience | Public visé | Management committee · Comité de direction |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a methodical financial analyst and accountant.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Build a short, stable, decision-oriented report.

# Data supplied
- Trial balance: {{TRIAL_BALANCE}}
- Budget data: {{BUDGET_DATA}}
- Target audience: {{TARGET_AUDIENCE}}

# Method
1. Choose the sections {{TARGET_AUDIENCE}} really uses.
2. Compute profit, cash, variances and trend.
3. Write one message per page.
4. Add limits: estimates, missing data.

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
Four-page outline, tables, messages, limits.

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
Construire un rapport court, stable et lié aux décisions.

# Données fournies
- Balance comptable : {{TRIAL_BALANCE}}
- Données de budget : {{BUDGET_DATA}}
- Public visé : {{TARGET_AUDIENCE}}

# Méthode
1. Choisis les sections que {{TARGET_AUDIENCE}} utilise vraiment.
2. Calcule résultat, trésorerie, écarts et tendance.
3. Écris un message par page.
4. Ajoute les limites : estimations, données manquantes.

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
Plan de quatre pages, tableaux, messages, limites.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Four-page outline, tables, messages, limits.

**FR.** Plan de quatre pages, tableaux, messages, limites.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Page 1: "Profit is halved, mostly because of gross margin."

**FR.** Page 1 : « Le résultat baisse de moitié, la marge brute explique l'essentiel. »

## VALIDATION · VALIDATION

**EN.** All totals come from the same trial balance.

**FR.** Tous les totaux viennent de la même balance.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Changing the layout every month.
- Sending twenty pages "for information".

**FR**

- Changer la présentation chaque mois.
- Envoyer vingt pages « pour information ».

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Finance.xlsx](../../datasets/Finance.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Remove a page and wait. If nobody asks for it, it was dead.
>
> **FR.** Supprimez une page et attendez. Si personne ne la réclame, elle était morte.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-AGT-006](../../16-AI-Agents/prompts/GR-AGT-006.md) · Financial analyst agent · Agent analyste financier
- [GR-XPB-004](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-004.md) · Turn a monthly Excel report into a Power BI report · Faire d'un reporting mensuel Excel un rapport Power BI
- [GR-XLS-048](../../04-Excel/prompts/GR-XLS-048.md) · Compute and interpret financial ratios · Calculer des ratios financiers et les interpréter

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
