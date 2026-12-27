# GR-FIN-001 · Reconcile a bank statement with the ledger

### Rapprocher un relevé bancaire et le grand livre

[Finance & Accounting](../README.md) · [Finance et comptabilité](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-FIN-001)

| Field | Value |
|---|---|
| **ID** | GR-FIN-001 |
| **CATEGORY** | Finance & Accounting · Accounting controls |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 10 min |
| **FOR** | Accountant, CFO, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Explain line by line the gap between bank and books.

**FR.** Expliquer ligne par ligne l'écart entre la banque et la comptabilité.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{BANK_LINES}}` | Bank statement lines | Lignes du relevé bancaire | date;description;amount · date;libellé;montant |
| `{{LEDGER_LINES}}` | Ledger lines | Lignes du grand livre | date;reference;amount · date;référence;montant |
| `{{OPENING_BALANCE}}` | Opening balance | Solde d'ouverture | 248,250 · 248 250 |
| `{{TOLERANCE}}` | Tolerance | Tolérance | 0.01 · 0,01 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a methodical financial analyst and accountant.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Explain line by line the gap between bank and books.

# Data supplied
- Bank statement lines: {{BANK_LINES}}
- Ledger lines: {{LEDGER_LINES}}
- Opening balance: {{OPENING_BALANCE}}
- Tolerance: {{TOLERANCE}}

# Method
1. Compute both closing balances from {{OPENING_BALANCE}}.
2. Match by reference, then amount, then grouping.
3. Classify leftovers: timing, fees, entry error, unknown.
4. Build the reconciliation statement with equal adjusted balances.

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
Reconciliation statement, difference table, suggested entries.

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
Expliquer ligne par ligne l'écart entre la banque et la comptabilité.

# Données fournies
- Lignes du relevé bancaire : {{BANK_LINES}}
- Lignes du grand livre : {{LEDGER_LINES}}
- Solde d'ouverture : {{OPENING_BALANCE}}
- Tolérance : {{TOLERANCE}}

# Méthode
1. Calcule les deux soldes de fin à partir d'{{OPENING_BALANCE}}.
2. Associe par référence, puis par montant, puis par regroupement.
3. Classe les restes : décalage, frais, erreur de saisie, inconnu.
4. Établis l'état de rapprochement avec soldes ajustés égaux.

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
État de rapprochement, table des écarts, écritures proposées.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Reconciliation statement, difference table, suggested entries.

**FR.** État de rapprochement, table des écarts, écritures proposées.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Bank 98,387.24, ledger 91,190.39. After 4 outstanding entries, 5 fees and one digit swap: 91,245.29 on both sides.

**FR.** Banque 98 387,24, livre 91 190,39. Après 4 écritures en attente, 5 frais et une inversion de chiffres : 91 245,29 des deux côtés.

## VALIDATION · VALIDATION

**EN.** Both adjusted balances are equal to the cent.

**FR.** Les deux soldes ajustés sont égaux au centime.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Creating a "miscellaneous" line to balance.
- Matching two equal amounts from different customers.

**FR**

- Créer une ligne « divers » pour équilibrer.
- Associer deux montants égaux de clients différents.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Bank_Reconciliation.xlsx](../../datasets/Bank_Reconciliation.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** A gap divisible by 9 often suggests swapped digits. Look for that first.
>
> **FR.** Un écart divisible par 9 évoque souvent deux chiffres inversés. Cherchez-le en premier.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-AGT-005](../../16-AI-Agents/prompts/GR-AGT-005.md) · Accounting assistant agent · Agent assistant comptable
- [GR-XPB-034](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-034.md) · Reconcile a model with accounting · Rapprocher un modèle avec la comptabilité
- [GR-DAX-022](../../06-DAX/prompts/GR-DAX-022.md) · Handle semi-additive balances · Traiter les stocks et soldes semi-additifs

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
