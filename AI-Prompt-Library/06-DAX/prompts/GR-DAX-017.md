# GR-DAX-017 · Design calculation groups

### Concevoir des groupes de calcul

[DAX](../README.md) · [DAX](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-DAX-017)

| Field | Value |
|---|---|
| **ID** | GR-DAX-017 |
| **CATEGORY** | DAX · Intelligent DAX |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Power BI |
| **ESTIMATED TIME** | 10 min |
| **FOR** | Power BI consultant, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Replace dozens of derived measures with a controlled calculation group.

**FR.** Remplacer des dizaines de mesures dérivées par un groupe de calcul maîtrisé.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{MEASURE_LIST}}` | Measure list | Liste des mesures | [Net Sales], [Cost], [Margin %] · [Net Sales], [Cost], [Margin %] |
| `{{TIME_CALCULATIONS}}` | Time calculations | Calculs temporels | Month, year to date, prior year · Mois, cumul annuel, année précédente |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a DAX expert who reasons in filter context before writing code.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Replace dozens of derived measures with a controlled calculation group.

# Data supplied
- Measure list: {{MEASURE_LIST}}
- Time calculations: {{TIME_CALCULATIONS}}

# Method
1. Group {{MEASURE_LIST}} and find measures differing only by their time calculation.
2. Write the calculation items for {{TIME_CALCULATIONS}} with SELECTEDMEASURE.
3. Plan the dynamic format string and precedence.
4. List measures to exclude and the removal plan.

# Rules
- Point out that creating a calculation group turns off implicit measures in the model.
- Prefix columns with their table and leave measures unprefixed.
- Use variables and DIVIDE, and explain behaviour at total level.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Before and after table, calculation items, migration order.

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
Remplacer des dizaines de mesures dérivées par un groupe de calcul maîtrisé.

# Données fournies
- Liste des mesures : {{MEASURE_LIST}}
- Calculs temporels : {{TIME_CALCULATIONS}}

# Méthode
1. Regroupe {{MEASURE_LIST}} et repère les mesures qui ne diffèrent que par le calcul temporel.
2. Écris les éléments de calcul pour {{TIME_CALCULATIONS}} avec SELECTEDMEASURE.
3. Prévois la chaîne de format dynamique et la priorité.
4. Liste les mesures à exclure et le plan de suppression.

# Règles
- Rappelle que la création d'un groupe de calcul désactive les mesures implicites du modèle.
- Préfixe les colonnes par leur table et laisse les mesures sans préfixe.
- Utilise des variables et DIVIDE, et explique le comportement au niveau du total.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau avant et après, éléments de calcul, ordre de migration.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Before and after table, calculation items, migration order.

**FR.** Tableau avant et après, éléments de calcul, ordre de migration.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** 12 measures × 5 calculations = 60 measures. With a group: 12 measures + 5 items. YTD item: `CALCULATE(SELECTEDMEASURE(), DATESYTD('Date'[Date]))`.

**FR.** 12 mesures × 5 calculs = 60 mesures. Avec un groupe : 12 mesures + 5 éléments. Élément YTD : `CALCULATE(SELECTEDMEASURE(), DATESYTD('Date'[Date]))`.

## VALIDATION · VALIDATION

**EN.** Compare five old measures with their equivalent before deleting anything.

**FR.** Comparez cinq anciennes mesures à leur équivalent avant toute suppression.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Applying YTD to an exchange rate or a stock.
- Deleting old measures without checking which reports use them.

**FR**

- Appliquer un YTD à un taux de change ou à un stock.
- Supprimer les anciennes mesures sans vérifier les rapports qui les utilisent.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Keep the old measures hidden for a month. Someone is always still using them.
>
> **FR.** Gardez les anciennes mesures masquées pendant un mois. Quelqu'un les utilise toujours.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-DAT-006](../../08-Data-Analysis/prompts/GR-DAT-006.md) · Design an honest before-and-after test · Concevoir un test avant et après honnête
- [GR-XPB-001](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-001.md) · Turn a complex Excel workbook into a Power BI model · Transformer un classeur Excel complexe en modèle Power BI
- [GR-XLS-070](../../04-Excel/prompts/GR-XLS-070.md) · Explain a long formula · Expliquer une formule longue

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
