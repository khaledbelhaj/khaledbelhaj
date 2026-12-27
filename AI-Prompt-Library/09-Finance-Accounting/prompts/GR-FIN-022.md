# GR-FIN-022 · Explain a financial statement to a non-financial person

### Expliquer un état financier à un non-financier

[Finance & Accounting](../README.md) · [Finance et comptabilité](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-FIN-022)

| Field | Value |
|---|---|
| **ID** | GR-FIN-022 |
| **CATEGORY** | Finance & Accounting · Reporting and preparation |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 5 min |
| **FOR** | Accountant, CFO, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Make an income statement or balance sheet clear to an operations manager.

**FR.** Rendre un compte de résultat ou un bilan clair pour un responsable opérationnel.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{FINANCIAL_STATEMENTS}}` | Financial statements | États financiers | 2024 and 2025 balance sheet and income statement · Bilan et résultat 2024 et 2025 |
| `{{TARGET_AUDIENCE}}` | Target audience | Public visé | Management committee · Comité de direction |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a methodical financial analyst and accountant.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Make an income statement or balance sheet clear to an operations manager.

# Data supplied
- Financial statements: {{FINANCIAL_STATEMENTS}}
- Target audience: {{TARGET_AUDIENCE}}

# Method
1. Choose five lines linked to the reader's work.
2. Explain each with an example from their department.
3. Show how their decisions move these lines.
4. End with two useful questions to ask.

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
One-page sheet without unexplained jargon.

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
Rendre un compte de résultat ou un bilan clair pour un responsable opérationnel.

# Données fournies
- États financiers : {{FINANCIAL_STATEMENTS}}
- Public visé : {{TARGET_AUDIENCE}}

# Méthode
1. Choisis cinq lignes liées au travail du lecteur.
2. Explique chacune avec un exemple de son service.
3. Montre comment ses décisions déplacent ces lignes.
4. Termine par deux questions utiles à poser.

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
Fiche d'une page, sans jargon non expliqué.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** One-page sheet without unexplained jargon.

**FR.** Fiche d'une page, sans jargon non expliqué.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "Inventory: 298,000. It is money sitting on your shelves, 88,000 more than last year."

**FR.** « Stocks : 298 000. C'est de l'argent posé sur vos étagères, 88 000 de plus que l'an dernier. »

## VALIDATION · VALIDATION

**EN.** The reader explains the sheet to a colleague.

**FR.** Le lecteur explique la fiche à un collègue.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Starting with the balance sheet total.
- Simplifying until sale and receipt are confused.

**FR**

- Commencer par le total du bilan.
- Simplifier jusqu'à confondre vente et encaissement.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Finance.xlsx](../../datasets/Finance.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Start from their job, not from your chart of accounts.
>
> **FR.** Partez de leur métier, pas de votre plan de comptes.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-032](../../04-Excel/prompts/GR-XLS-032.md) · Prepare balance sheet schedules · Préparer les tableaux du bilan
- [GR-FIN-016](GR-FIN-016.md) · Explain income statement variances · Expliquer les écarts d'un compte de résultat
- [GR-AGT-006](../../16-AI-Agents/prompts/GR-AGT-006.md) · Financial analyst agent · Agent analyste financier

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
