# GR-FIN-010 · Analyse cash flows

### Analyser les flux de trésorerie

[Finance & Accounting](../README.md) · [Finance et comptabilité](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-FIN-010)

| Field | Value |
|---|---|
| **ID** | GR-FIN-010 |
| **CATEGORY** | Finance & Accounting · Financial analysis |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Accountant, CFO, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Explain the cash change despite a positive result.

**FR.** Expliquer la variation de trésorerie malgré un résultat positif.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{FINANCIAL_STATEMENTS}}` | Financial statements | États financiers | 2024 and 2025 balance sheet and income statement · Bilan et résultat 2024 et 2025 |
| `{{PERIOD_CURRENT}}` | Current period | Période étudiée | 2025 · 2025 |
| `{{PERIOD_REFERENCE}}` | Reference period | Période de référence | 2024 · 2024 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a methodical financial analyst and accountant.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Explain the cash change despite a positive result.

# Data supplied
- Financial statements: {{FINANCIAL_STATEMENTS}}
- Current period: {{PERIOD_CURRENT}}
- Reference period: {{PERIOD_REFERENCE}}

# Method
1. Rebuild flows: operating, investing, financing.
2. Link profit and cash step by step.
3. Isolate the effect of inventory, receivables and payables.
4. Flag missing information, including depreciation.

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
Bridge from profit to cash, three causes, gaps.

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
Expliquer la variation de trésorerie malgré un résultat positif.

# Données fournies
- États financiers : {{FINANCIAL_STATEMENTS}}
- Période étudiée : {{PERIOD_CURRENT}}
- Période de référence : {{PERIOD_REFERENCE}}

# Méthode
1. Reconstitue les flux : exploitation, investissement, financement.
2. Relie résultat et trésorerie par étapes.
3. Isole l'effet des stocks, clients et fournisseurs.
4. Signale les informations manquantes, dont les amortissements.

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
Passage du résultat à la trésorerie, trois causes, manques.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Bridge from profit to cash, three causes, gaps.

**FR.** Passage du résultat à la trésorerie, trois causes, manques.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Profit 40,000, but inventory and receivables absorb 194,000. Suppliers: +104,000. Closing cash: 46,000.

**FR.** Résultat 40 000, mais stocks et clients absorbent 194 000. Fournisseurs : +104 000. Trésorerie finale : 46 000.

## VALIDATION · VALIDATION

**EN.** The sum of flows equals the change in cash: −82,000.

**FR.** La somme des flux égale la variation de trésorerie : −82 000.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Confusing profit with available money.
- Reversing the sign of an inventory increase.

**FR**

- Confondre bénéfice et argent disponible.
- Inverser le signe d'une hausse de stock.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Finance.xlsx](../../datasets/Finance.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** A profitable company can run out of cash on a Tuesday. Look at dates.
>
> **FR.** Une entreprise rentable peut manquer d'argent un mardi. Regardez les dates.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-041](../../04-Excel/prompts/GR-XLS-041.md) · Assess an investment with NPV and IRR · Évaluer un investissement avec VAN et TRI
- [GR-AGT-006](../../16-AI-Agents/prompts/GR-AGT-006.md) · Financial analyst agent · Agent analyste financier
- [GR-PAU-008](../../18-Power-Automate/prompts/GR-PAU-008.md) · Audit a team's flows · Auditer les flux d'une équipe

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
