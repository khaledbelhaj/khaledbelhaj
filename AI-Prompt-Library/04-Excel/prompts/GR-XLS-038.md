# GR-XLS-038 · Track collections and DSO

### Suivre les encaissements et le DSO

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-038)

| Field | Value |
|---|---|
| **ID** | GR-XLS-038 |
| **CATEGORY** | Excel · Accounting and finance in Excel |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Management controller, Accountant, CFO |

## OBJECTIVE · OBJECTIF

**EN.** Compute the average collection period and find customers making it worse.

**FR.** Calculer le délai moyen de paiement et repérer les clients qui le dégradent.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{TABLE_STRUCTURE}}` | Table structure | Structure de la table | sales(order_id, order_date, customer_id, net_amount) · sales(order_id, order_date, customer_id, net_amount) |
| `{{PERIOD_CURRENT}}` | Current period | Période étudiée | 2025 · 2025 |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Compute the average collection period and find customers making it worse.

# Data supplied
- Table structure: {{TABLE_STRUCTURE}}
- Current period: {{PERIOD_CURRENT}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Define the DSO used and its limit.
2. Compute DSO and amount-weighted delay by customer over {{PERIOD_CURRENT}}.
3. Separate one large customer's effect from the general trend.
4. Suggest actions by profile.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Formulas, customer ranking, reading, actions.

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
Calculer le délai moyen de paiement et repérer les clients qui le dégradent.

# Données fournies
- Structure de la table : {{TABLE_STRUCTURE}}
- Période étudiée : {{PERIOD_CURRENT}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Définis le DSO retenu et sa limite.
2. Calcule le DSO et le retard moyen pondéré par client sur {{PERIOD_CURRENT}}.
3. Sépare effet d'un gros client et tendance générale.
4. Propose des actions selon le profil.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Formules, classement des clients, lecture, actions.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Formulas, customer ranking, reading, actions.

**FR.** Formules, classement des clients, lecture, actions.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Receivables 371,000, annual sales 2,290,000: `=371000/2290000*365` = 59 days, against 45 last year.

**FR.** Créances 371 000, ventes annuelles 2 290 000 : `=371000/2290000*365` = 59 jours, contre 45 l'an passé.

## VALIDATION · VALIDATION

**EN.** Recompute DSO without the top customer: does the trend hold?

**FR.** Recalculez le DSO sans le premier client : la tendance tient-elle ?

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Mixing receivables with tax and sales without.
- Comparing a peak month with a quiet one.

**FR**

- Mélanger créances TTC et ventes HT.
- Comparer un mois de forte saison à un mois creux.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| SUMPRODUCT | SOMMEPROD | Excel 2016 or earlier | Available · Disponible |

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Finance.xlsx](../../datasets/Finance.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** DSO also rises when month-end sales jump. Look at delays, not only the ratio.
>
> **FR.** Le DSO monte aussi quand les ventes de fin de mois explosent. Regardez les retards, pas seulement le ratio.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-CTL-009](../../10-Management-Control/prompts/GR-CTL-009.md) · Compute a customer's real profitability · Calculer la rentabilité réelle d'un client
- [GR-XLS-049](GR-XLS-049.md) · Track stock and reorder points · Suivre un stock et ses seuils de commande
- [GR-AGT-001](../../16-AI-Agents/prompts/GR-AGT-001.md) · Power BI analyst agent · Agent analyste Power BI

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
