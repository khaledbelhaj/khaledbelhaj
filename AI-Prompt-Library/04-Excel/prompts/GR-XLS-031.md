# GR-XLS-031 · Check a trial balance

### Contrôler une balance comptable

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-031)

| Field | Value |
|---|---|
| **ID** | GR-XLS-031 |
| **CATEGORY** | Excel · Accounting and finance in Excel |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Management controller, Accountant, CFO |

## OBJECTIVE · OBJECTIF

**EN.** Spot unusual accounts, inverted balances and unexplained changes.

**FR.** Repérer comptes anormaux, soldes à l'envers et variations inexpliquées.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{TRIAL_BALANCE}}` | Trial balance | Balance comptable | account;label;debit;credit · compte;libellé;débit;crédit |
| `{{MATERIALITY}}` | Materiality | Seuil de signification | 5,000 or 5% · 5 000 ou 5 % |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Spot unusual accounts, inverted balances and unexplained changes.

# Data supplied
- Trial balance: {{TRIAL_BALANCE}}
- Materiality: {{MATERIALITY}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Check debit = credit and opening + movements = closing.
2. Look for balances opposite to the account's nature.
3. Compare with last year beyond {{MATERIALITY}}.
4. Prepare questions for each account.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Three checks, table of accounts to review, questions.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es expert Excel qui livre des formules testées et lisibles.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Repérer comptes anormaux, soldes à l'envers et variations inexpliquées.

# Données fournies
- Balance comptable : {{TRIAL_BALANCE}}
- Seuil de signification : {{MATERIALITY}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Vérifie débit = crédit et ouverture + mouvements = clôture.
2. Cherche les soldes de sens contraire à la nature du compte.
3. Compare à l'an passé au-delà de {{MATERIALITY}}.
4. Prépare les questions à poser par compte.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Trois contrôles, tableau des comptes à revoir, questions.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Three checks, table of accounts to review, questions.

**FR.** Trois contrôles, tableau des comptes à revoir, questions.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Customer account with a 3,200 credit: down payment, credit note or double payment? Ask for details.

**FR.** Compte client créditeur de 3 200 : acompte, avoir ou règlement en double ? Demander le détail.

## VALIDATION · VALIDATION

**EN.** Redo both equalities by formula over the whole balance.

**FR.** Refaites les deux égalités par formule sur toute la balance.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Analysing changes before checking the balance.
- Accepting "normal change" as an answer.

**FR**

- Analyser les variations avant de vérifier l'équilibre.
- Accepter « variation normale » comme réponse.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| SUMIFS | SOMME.SI.ENS | Excel 2016 or earlier | Available · Disponible |
| ABS | ABS | Excel 2016 or earlier | Available · Disponible |

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Also look at accounts that did not move. Rent at zero is an alert.
>
> **FR.** Regardez aussi les comptes qui n'ont pas bougé. Un loyer à zéro est une alerte.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-032](GR-XLS-032.md) · Prepare balance sheet schedules · Préparer les tableaux du bilan
- [GR-DAX-022](../../06-DAX/prompts/GR-DAX-022.md) · Handle semi-additive balances · Traiter les stocks et soldes semi-additifs
- [GR-FIN-002](../../09-Finance-Accounting/prompts/GR-FIN-002.md) · Check that journal entries balance · Contrôler l'équilibre des écritures comptables

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
