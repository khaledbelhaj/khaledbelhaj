# GR-FIN-015 · Build a 13-week cash forecast

### Construire une prévision de trésorerie à 13 semaines

[Finance & Accounting](../README.md) · [Finance et comptabilité](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-FIN-015)

| Field | Value |
|---|---|
| **ID** | GR-FIN-015 |
| **CATEGORY** | Finance & Accounting · Financial analysis |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Accountant, CFO, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Anticipate a cash dip with visible assumptions.

**FR.** Anticiper un creux de trésorerie avec des hypothèses visibles.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{OPENING_BALANCE}}` | Opening balance | Solde d'ouverture | 248,250 · 248 250 |
| `{{CASH_INFLOWS}}` | Expected receipts | Encaissements prévus | Week 3: C007, 21,480 · Semaine 3 : C007, 21 480 |
| `{{CASH_OUTFLOWS}}` | Expected payments | Décaissements prévus | Payroll on the 28th, rent on the 5th · Salaires le 28, loyer le 5 |
| `{{SCENARIO_ASSUMPTIONS}}` | Scenario assumptions | Hypothèses de scénarios | Cautious −5%, central 0, high +4% · Prudent −5 %, central 0, haut +4 % |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a methodical financial analyst and accountant.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Anticipate a cash dip with visible assumptions.

# Data supplied
- Opening balance: {{OPENING_BALANCE}}
- Expected receipts: {{CASH_INFLOWS}}
- Expected payments: {{CASH_OUTFLOWS}}
- Scenario assumptions: {{SCENARIO_ASSUMPTIONS}}

# Method
1. Place each receipt according to actual payment behaviour.
2. Place payroll, taxes, rent and instalments on fixed dates.
3. Compute week-end balance and the minimum.
4. Test a late payment and suggest three actions.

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
Weekly table, minimum, adverse scenario, actions.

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
Anticiper un creux de trésorerie avec des hypothèses visibles.

# Données fournies
- Solde d'ouverture : {{OPENING_BALANCE}}
- Encaissements prévus : {{CASH_INFLOWS}}
- Décaissements prévus : {{CASH_OUTFLOWS}}
- Hypothèses de scénarios : {{SCENARIO_ASSUMPTIONS}}

# Méthode
1. Place chaque encaissement selon le comportement réel de paiement.
2. Place salaires, taxes, loyers et échéances à date fixe.
3. Calcule le solde de fin de semaine et le minimum.
4. Teste un retard de paiement et propose trois actions.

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
Tableau par semaine, minimum, scénario défavorable, actions.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Weekly table, minimum, adverse scenario, actions.

**FR.** Tableau par semaine, minimum, scénario défavorable, actions.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Week 7: minimum of 4,200. If C007 pays three weeks late: −17,280.

**FR.** Semaine 7 : minimum à 4 200. Si C007 paie avec trois semaines de retard : −17 280.

## VALIDATION · VALIDATION

**EN.** Opening balance + receipts − payments = closing balance.

**FR.** Solde initial + encaissements − décaissements = solde final.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Placing receipts at the theoretical due date.
- Forgetting taxes.

**FR**

- Placer les encaissements à la date d'échéance théorique.
- Oublier les taxes.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Compare forecast and actual every Friday. A forecast improves with use.
>
> **FR.** Comparez chaque vendredi prévu et réel. La prévision s'améliore par l'usage.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-034](../../04-Excel/prompts/GR-XLS-034.md) · Measure how reliable a cash forecast is · Mesurer la fiabilité d'une prévision de trésorerie
- [GR-XLS-088](../../04-Excel/prompts/GR-XLS-088.md) · Build an Excel upskilling plan · Construire un plan de montée en compétence Excel
- [GR-GEN-013](../../01-General-AI/prompts/GR-GEN-013.md) · Build an honest business plan · Construire un business plan honnête

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
