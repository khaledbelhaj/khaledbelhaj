# GR-XLS-045 · Convert amounts into several currencies

### Convertir des montants en plusieurs devises

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-045)

| Field | Value |
|---|---|
| **ID** | GR-XLS-045 |
| **CATEGORY** | Excel · Accounting and finance in Excel |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 5 min |
| **FOR** | Management controller, Accountant, CFO |

## OBJECTIVE · OBJECTIF

**EN.** Apply the right rate to each row and trace its source.

**FR.** Appliquer le bon cours à chaque ligne et tracer sa source.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{TABLE_STRUCTURE}}` | Table structure | Structure de la table | sales(order_id, order_date, customer_id, net_amount) · sales(order_id, order_date, customer_id, net_amount) |
| `{{EXCHANGE_RATE_TABLE}}` | Exchange rate table | Table des taux de change | date;currency;rate · date;devise;taux |
| `{{CONVERSION_RULE}}` | Conversion rule | Règle de conversion | Average monthly rate · Taux moyen du mois |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Apply the right rate to each row and trace its source.

# Data supplied
- Table structure: {{TABLE_STRUCTURE}}
- Exchange rate table: {{EXCHANGE_RATE_TABLE}}
- Conversion rule: {{CONVERSION_RULE}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Check that {{EXCHANGE_RATE_TABLE}} covers all dates and currencies.
2. Write the lookup from {{CONVERSION_RULE}}, using the last known rate if needed.
3. Show the rate used next to the amount.
4. Count rows without a rate.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Formula, coverage check, source note.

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
Appliquer le bon cours à chaque ligne et tracer sa source.

# Données fournies
- Structure de la table : {{TABLE_STRUCTURE}}
- Table des taux de change : {{EXCHANGE_RATE_TABLE}}
- Règle de conversion : {{CONVERSION_RULE}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Vérifie que {{EXCHANGE_RATE_TABLE}} couvre toutes les dates et devises.
2. Écris la recherche selon {{CONVERSION_RULE}}, avec le dernier cours connu si besoin.
3. Affiche le cours utilisé à côté du montant.
4. Compte les lignes sans cours.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Formule, contrôle de couverture, note de source.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Formula, coverage check, source note.

**FR.** Formule, contrôle de couverture, note de source.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `=B2*XLOOKUP(C2&D2,Rates[currency]&Rates[date],Rates[rate],"Missing rate")`

**FR.** `=B2*RECHERCHEX(C2&D2;Rates[currency]&Rates[date];Rates[rate];"Cours manquant")`

## VALIDATION · VALIDATION

**EN.** Recompute one row per currency with the official rate.

**FR.** Recalculez une ligne de chaque devise avec le cours officiel.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Multiplying instead of dividing.
- Asking the AI for a rate without a dated source.

**FR**

- Multiplier au lieu de diviser.
- Demander un cours à l'IA sans source datée.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| XLOOKUP | RECHERCHEX | Excel 2021, Microsoft 365 | INDEX and MATCH · INDEX et EQUIV |

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Write the direction: "1 EUR = 3.40 TND". A rate without direction is an error in waiting.
>
> **FR.** Notez le sens : « 1 EUR = 3,40 TND ». Un cours sans sens est une erreur qui attend.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-DAX-028](../../06-DAX/prompts/GR-DAX-028.md) · Convert currencies without distorting trends · Convertir des devises sans fausser les tendances
- [GR-XLS-028](GR-XLS-028.md) · Group dates and amounts into bands · Grouper des dates et des montants en tranches
- [GR-XPB-002](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-002.md) · Convert Excel formulas to DAX · Convertir des formules Excel en DAX

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
