# GR-FIN-011 · Monitor bank covenants

### Surveiller les engagements pris envers la banque

[Finance & Accounting](../README.md) · [Finance et comptabilité](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-FIN-011)

| Field | Value |
|---|---|
| **ID** | GR-FIN-011 |
| **CATEGORY** | Finance & Accounting · Financial analysis |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Accountant, CFO, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Measure the headroom before breaching a ratio set by a loan agreement.

**FR.** Mesurer la marge restante avant de dépasser un ratio imposé par un contrat de prêt.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{FINANCIAL_STATEMENTS}}` | Financial statements | États financiers | 2024 and 2025 balance sheet and income statement · Bilan et résultat 2024 et 2025 |
| `{{THRESHOLD_TABLE}}` | Threshold table | Table des seuils | Green ≥ 95%, amber ≥ 90%, red below · Vert ≥ 95 %, orange ≥ 90 %, rouge en dessous |
| `{{SCENARIO_ASSUMPTIONS}}` | Scenario assumptions | Hypothèses de scénarios | Cautious −5%, central 0, high +4% · Prudent −5 %, central 0, haut +4 % |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a methodical financial analyst and accountant.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Measure the headroom before breaching a ratio set by a loan agreement.

# Data supplied
- Financial statements: {{FINANCIAL_STATEMENTS}}
- Threshold table: {{THRESHOLD_TABLE}}
- Scenario assumptions: {{SCENARIO_ASSUMPTIONS}}

# Method
1. Copy the exact definition of each ratio from {{THRESHOLD_TABLE}}.
2. Compute each ratio and its headroom.
3. Apply {{SCENARIO_ASSUMPTIONS}} and spot the first ratio to be breached.
4. Say when to inform the bank and with which documents.

# Rules
- Use only the agreement's definitions, even when a common formula differs.
- Interpreting the agreement is a lawyer's job.
- Show every calculation and keep sign and unit.
- Suggest entries for approval; never present one as final.
- Accounting or tax treatment must be confirmed by a qualified professional.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of ratio, definition, value, threshold, headroom; breach scenario; alert.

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
Mesurer la marge restante avant de dépasser un ratio imposé par un contrat de prêt.

# Données fournies
- États financiers : {{FINANCIAL_STATEMENTS}}
- Table des seuils : {{THRESHOLD_TABLE}}
- Hypothèses de scénarios : {{SCENARIO_ASSUMPTIONS}}

# Méthode
1. Recopie la définition exacte de chaque ratio dans {{THRESHOLD_TABLE}}.
2. Calcule chaque ratio et la marge avant le seuil.
3. Applique {{SCENARIO_ASSUMPTIONS}} et repère le premier ratio franchi.
4. Dis quand prévenir la banque et avec quelles pièces.

# Règles
- N'utilise que les définitions du contrat, même si une formule courante diffère.
- L'interprétation du contrat revient à un juriste.
- Montre chaque calcul et conserve le signe et l'unité.
- Propose des écritures à valider ; n'en présente aucune comme définitive.
- Le traitement comptable ou fiscal doit être confirmé par un professionnel habilité.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau ratio, définition, valeur, seuil, marge ; scénario de rupture ; alerte.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of ratio, definition, value, threshold, headroom; breach scenario; alert.

**FR.** Tableau ratio, définition, valeur, seuil, marge ; scénario de rupture ; alerte.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Interest cover: 3.0 against a minimum of 2.5. With constant interest, operating profit can fall 16.7% before a breach.

**FR.** Couverture des intérêts : 3,0 pour un minimum de 2,5. À intérêts constants, le résultat d'exploitation peut baisser de 16,7 % avant rupture.

## VALIDATION · VALIDATION

**EN.** Redo one ratio with the agreement's definition in front of you.

**FR.** Refaites un ratio avec la définition du contrat sous les yeux.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Calculating with a textbook formula.
- Discovering the breach after closing.

**FR**

- Calculer avec une formule de manuel.
- Découvrir le dépassement après la clôture.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Tell the bank before the breach. Afterwards, the conversation has a different tone.
>
> **FR.** Prévenez la banque avant le dépassement. Après, la discussion n'a plus le même ton.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-FIN-001](GR-FIN-001.md) · Reconcile a bank statement with the ledger · Rapprocher un relevé bancaire et le grand livre
- [GR-AGT-022](../../16-AI-Agents/prompts/GR-AGT-022.md) · Monitor an agent in service · Surveiller un agent en service
- [GR-XLS-048](../../04-Excel/prompts/GR-XLS-048.md) · Compute and interpret financial ratios · Calculer des ratios financiers et les interpréter

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
