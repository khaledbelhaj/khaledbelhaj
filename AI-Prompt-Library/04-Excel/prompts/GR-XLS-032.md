# GR-XLS-032 · Prepare balance sheet schedules

### Préparer les tableaux du bilan

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-032)

| Field | Value |
|---|---|
| **ID** | GR-XLS-032 |
| **CATEGORY** | Excel · Accounting and finance in Excel |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Management controller, Accountant, CFO |

## OBJECTIVE · OBJECTIF

**EN.** Go from trial balance to balance sheet lines with an automatic check.

**FR.** Passer de la balance aux rubriques du bilan avec un contrôle automatique.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{TRIAL_BALANCE}}` | Trial balance | Balance comptable | account;label;debit;credit · compte;libellé;débit;crédit |
| `{{MAPPING_RULES}}` | Mapping rules | Règles de correspondance | 607000 and 608000 = Purchases · 607000 et 608000 = Achats |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Go from trial balance to balance sheet lines with an automatic check.

# Data supplied
- Trial balance: {{TRIAL_BALANCE}}
- Mapping rules: {{MAPPING_RULES}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Map each account in {{TRIAL_BALANCE}} to a line using {{MAPPING_RULES}}.
2. List accounts without a line or with two possible sides.
3. Build balance sheet and income statement by formula.
4. Add balance and net income carry-over checks.

# Rules
- State that the applicable accounting framework and sign-off belong to a professional.
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Mapping table, statements, checks, pending accounts.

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
Passer de la balance aux rubriques du bilan avec un contrôle automatique.

# Données fournies
- Balance comptable : {{TRIAL_BALANCE}}
- Règles de correspondance : {{MAPPING_RULES}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Associe chaque compte de {{TRIAL_BALANCE}} à une rubrique selon {{MAPPING_RULES}}.
2. Liste les comptes sans rubrique ou à double sens.
3. Construis bilan et résultat par formules.
4. Ajoute les contrôles d'équilibre et de report du résultat.

# Règles
- Précise que le référentiel comptable applicable et la validation reviennent à un professionnel.
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Table de correspondance, états, contrôles, comptes en suspens.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Mapping table, statements, checks, pending accounts.

**FR.** Table de correspondance, états, contrôles, comptes en suspens.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Bank in debit: asset. Bank in credit: liability. A sign rule avoids the error.

**FR.** Banque débitrice : actif. Banque créditrice : dette. Une règle de signe évite l'erreur.

## VALIDATION · VALIDATION

**EN.** Total assets = total liabilities and equity, and net income agrees in both statements.

**FR.** Total actif = total passif, et résultat du bilan = résultat du compte de résultat.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Netting a customer in credit against the others.
- Forcing the balance with an adjustment line.

**FR**

- Compenser un client créditeur avec les autres clients.
- Forcer l'équilibre par une ligne d'ajustement.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| SUMIFS | SOMME.SI.ENS | Excel 2016 or earlier | Available · Disponible |
| IF | SI | Excel 2016 or earlier | Available · Disponible |

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** The first check is not the balance, it is "no account without a line".
>
> **FR.** Le premier contrôle n'est pas l'équilibre, c'est « aucun compte sans rubrique ».

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-031](GR-XLS-031.md) · Check a trial balance · Contrôler une balance comptable
- [GR-FIN-022](../../09-Finance-Accounting/prompts/GR-FIN-022.md) · Explain a financial statement to a non-financial person · Expliquer un état financier à un non-financier
- [GR-FIN-009](../../09-Finance-Accounting/prompts/GR-FIN-009.md) · Compare two balance sheets · Comparer deux bilans

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
