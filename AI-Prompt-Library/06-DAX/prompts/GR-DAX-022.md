# GR-DAX-022 · Handle semi-additive balances

### Traiter les stocks et soldes semi-additifs

[DAX](../README.md) · [DAX](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-DAX-022)

| Field | Value |
|---|---|
| **ID** | GR-DAX-022 |
| **CATEGORY** | DAX · Intelligent DAX |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Power BI |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Power BI consultant, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Show a closing balance instead of adding daily balances.

**FR.** Afficher un solde de fin de période au lieu d'additionner des soldes quotidiens.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{BALANCE_COLUMN}}` | Balance column | Colonne de solde | End_Of_Day_Balance · Solde_Fin_Jour |
| `{{DATE_TABLE}}` | Date table | Table de dates | 'Date'[Date] · 'Date'[Date] |
| `{{MISSING_DAYS_RULE}}` | Missing days rule | Règle des jours manquants | Use the last known rate · Reprendre le dernier taux connu |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a DAX expert who reasons in filter context before writing code.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Show a closing balance instead of adding daily balances.

# Data supplied
- Balance column: {{BALANCE_COLUMN}}
- Date table: {{DATE_TABLE}}
- Missing days rule: {{MISSING_DAYS_RULE}}

# Method
1. Explain why {{BALANCE_COLUMN}} adds up across accounts but not over time.
2. Write opening, closing and period average measures.
3. Apply {{MISSING_DAYS_RULE}} when the last day has no data.
4. Give the behaviour at the annual total.

# Rules
- Prefix columns with their table and leave measures unprefixed.
- Use variables and DIVIDE, and explain behaviour at total level.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Three measures, behaviour table for day, month, year.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es expert DAX qui raisonne en contexte de filtre avant d'écrire du code.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Afficher un solde de fin de période au lieu d'additionner des soldes quotidiens.

# Données fournies
- Colonne de solde : {{BALANCE_COLUMN}}
- Table de dates : {{DATE_TABLE}}
- Règle des jours manquants : {{MISSING_DAYS_RULE}}

# Méthode
1. Explique pourquoi {{BALANCE_COLUMN}} s'additionne entre comptes mais pas dans le temps.
2. Écris les mesures ouverture, clôture et moyenne de période.
3. Applique {{MISSING_DAYS_RULE}} quand le dernier jour n'a pas de donnée.
4. Donne le comportement au total annuel.

# Règles
- Préfixe les colonnes par leur table et laisse les mesures sans préfixe.
- Utilise des variables et DIVIDE, et explique le comportement au niveau du total.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Trois mesures, tableau de comportement jour, mois, année.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Three measures, behaviour table for day, month, year.

**FR.** Trois mesures, tableau de comportement jour, mois, année.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `Closing = CALCULATE(SUM(Balances[amount]), LASTNONBLANK('Date'[Date], CALCULATE(COUNTROWS(Balances))))`; the 2025 total equals December, not the sum of 12 months.

**FR.** `Closing = CALCULATE(SUM(Balances[amount]), LASTNONBLANK('Date'[Date], CALCULATE(COUNTROWS(Balances))))` ; le total 2025 vaut décembre, pas la somme des 12 mois.

## VALIDATION · VALIDATION

**EN.** The year total must equal the balance of the last available month.

**FR.** Le total de l'année doit être égal au solde du dernier mois disponible.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Taking a simple average when days are missing.
- Looking for one last day common to all accounts.

**FR**

- Faire une moyenne simple alors que des jours manquent.
- Chercher un seul dernier jour commun à tous les comptes.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** If the yearly chart shows 12 times the real stock, you already know the culprit.
>
> **FR.** Si le graphique annuel affiche un stock de 12 fois la réalité, vous connaissez déjà le coupable.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-031](../../04-Excel/prompts/GR-XLS-031.md) · Check a trial balance · Contrôler une balance comptable
- [GR-FIN-009](../../09-Finance-Accounting/prompts/GR-FIN-009.md) · Compare two balance sheets · Comparer deux bilans
- [GR-FIN-001](../../09-Finance-Accounting/prompts/GR-FIN-001.md) · Reconcile a bank statement with the ledger · Rapprocher un relevé bancaire et le grand livre

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
