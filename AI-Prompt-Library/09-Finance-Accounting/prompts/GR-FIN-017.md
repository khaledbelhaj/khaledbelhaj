# GR-FIN-017 · Estimate a doubtful debt allowance

### Estimer une provision pour créances douteuses

[Finance & Accounting](../README.md) · [Finance et comptabilité](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-FIN-017)

| Field | Value |
|---|---|
| **ID** | GR-FIN-017 |
| **CATEGORY** | Finance & Accounting · Financial analysis |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Accountant, CFO, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Suggest a documented estimate from history and delay.

**FR.** Proposer une estimation documentée à partir de l'historique et du retard.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{INVOICE_LINES}}` | Invoice lines | Lignes de factures | number;party;date;due;amount;paid · numéro;tiers;date;échéance;montant;payé |
| `{{AGEING_BANDS}}` | Ageing bands | Tranches d'ancienneté | 0, 1-30, 31-60, 61-90, over 90 days · 0, 1-30, 31-60, 61-90, plus de 90 jours |
| `{{LOSS_HISTORY}}` | Loss history | Historique des pertes | 61-90 days: 20% lost over 3 years · 61-90 jours : 20 % perdus sur 3 ans |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a methodical financial analyst and accountant.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Suggest a documented estimate from history and delay.

# Data supplied
- Invoice lines: {{INVOICE_LINES}}
- Ageing bands: {{AGEING_BANDS}}
- Loss history: {{LOSS_HISTORY}}

# Method
1. Compute the past loss rate per band.
2. Apply it to open receivables.
3. Treat known troubled customers separately.
4. Show sensitivity to a rise in rates.

# Rules
- The method chosen depends on the applicable standards and the auditor.
- Show every calculation and keep sign and unit.
- Suggest entries for approval; never present one as final.
- Accounting or tax treatment must be confirmed by a qualified professional.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Rate table, estimate, special cases, sensitivity.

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
Proposer une estimation documentée à partir de l'historique et du retard.

# Données fournies
- Lignes de factures : {{INVOICE_LINES}}
- Tranches d'ancienneté : {{AGEING_BANDS}}
- Historique des pertes : {{LOSS_HISTORY}}

# Méthode
1. Calcule le taux de perte passé par tranche.
2. Applique-le aux créances ouvertes.
3. Traite à part les clients connus en difficulté.
4. Montre la sensibilité à une hausse des taux.

# Règles
- La méthode retenue relève du référentiel applicable et de l'auditeur.
- Montre chaque calcul et conserve le signe et l'unité.
- Propose des écritures à valider ; n'en présente aucune comme définitive.
- Le traitement comptable ou fiscal doit être confirmé par un professionnel habilité.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Table des taux, estimation, cas particuliers, sensibilité.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Rate table, estimate, special cases, sensitivity.

**FR.** Table des taux, estimation, cas particuliers, sensibilité.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** 61 to 90 days: 13,006 × 20% = 2,601. Sample rate, to be replaced by yours.

**FR.** 61 à 90 jours : 13 006 × 20 % = 2 601. Taux d'exemple, à remplacer par le vôtre.

## VALIDATION · VALIDATION

**EN.** Compare last year's estimate with actual losses.

**FR.** Comparez l'estimation de l'an passé aux pertes réelles.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Using rates found online.
- Counting twice a customer treated separately.

**FR**

- Prendre des taux trouvés sur internet.
- Compter deux fois un client traité à part.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Finance.xlsx](../../datasets/Finance.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Document the "why" of the rate. It is the auditor's first question.
>
> **FR.** Documentez le « pourquoi » du taux. C'est la première question de l'auditeur.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-029](../../04-Excel/prompts/GR-XLS-029.md) · Build an ageing report for unpaid invoices · Bâtir une balance âgée des factures impayées
- [GR-XLS-045](../../04-Excel/prompts/GR-XLS-045.md) · Convert amounts into several currencies · Convertir des montants en plusieurs devises
- [GR-AGT-024](../../16-AI-Agents/prompts/GR-AGT-024.md) · Estimate an agent's cost and value · Estimer le coût et la valeur d'un agent

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
