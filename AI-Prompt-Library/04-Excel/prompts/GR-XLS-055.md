# GR-XLS-055 · Track sales targets and commissions

### Suivre objectifs et commissions commerciales

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-055)

| Field | Value |
|---|---|
| **ID** | GR-XLS-055 |
| **CATEGORY** | Excel · Operational management |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Sales, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Compute achievement, tiers and commission with a rule the salesperson can check.

**FR.** Calculer atteinte, paliers et commission avec une règle vérifiable par le vendeur.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{COMMISSION_RULES}}` | Commission rules | Règles de commission | 2% up to 50,000, 3% beyond · 2 % jusqu'à 50 000, 3 % au-delà |
| `{{SALES_DATA}}` | Sales data | Données de ventes | order;date;customer;product;quantity;amount · commande;date;client;produit;quantité;montant |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Compute achievement, tiers and commission with a rule the salesperson can check.

# Data supplied
- Commission rules: {{COMMISSION_RULES}}
- Sales data: {{SALES_DATA}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Turn {{COMMISSION_RULES}} into tiers and state whether they are marginal.
2. Write the commission formula.
3. Handle credit notes, leavers and shared sales.
4. Produce the individual sheet showing the calculation.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Tier table, formula, three examples, individual sheet.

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
Calculer atteinte, paliers et commission avec une règle vérifiable par le vendeur.

# Données fournies
- Règles de commission : {{COMMISSION_RULES}}
- Données de ventes : {{SALES_DATA}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Traduis {{COMMISSION_RULES}} en paliers et précise s'ils sont progressifs.
2. Écris la formule de commission.
3. Traite avoirs, départs et ventes partagées.
4. Produis la fiche individuelle qui montre le calcul.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Table des paliers, formule, trois exemples, fiche individuelle.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Tier table, formula, three examples, individual sheet.

**FR.** Table des paliers, formule, trois exemples, fiche individuelle.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Marginal tiers 2% up to 50,000, 4% beyond; sales 80,000: 1,000 + 1,200 = 2,200.

**FR.** Paliers progressifs 2 % jusqu'à 50 000, 4 % au-delà ; ventes 80 000 : 1 000 + 1 200 = 2 200.

## VALIDATION · VALIDATION

**EN.** Test just below and just above a tier.

**FR.** Testez juste sous et juste au-dessus d'un palier.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Applying 4% to the whole amount.
- Paying on sales later cancelled.

**FR**

- Appliquer 4 % à la totalité.
- Payer sur des ventes ensuite annulées.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| SUMPRODUCT | SOMMEPROD | Excel 2016 or earlier | Available · Disponible |
| MAX | MAX | Excel 2016 or earlier | Available · Disponible |

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Give the formula to salespeople. An unexplainable commission motivates nobody.
>
> **FR.** Donnez la formule aux vendeurs. Une commission inexplicable ne motive personne.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-AGT-009](../../16-AI-Agents/prompts/GR-AGT-009.md) · Sales agent · Agent commercial
- [GR-XPB-001](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-001.md) · Turn a complex Excel workbook into a Power BI model · Transformer un classeur Excel complexe en modèle Power BI
- [GR-CTL-003](../../10-Management-Control/prompts/GR-CTL-003.md) · Split a variance into price, volume and mix · Décomposer un écart en prix, volume et mix

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
