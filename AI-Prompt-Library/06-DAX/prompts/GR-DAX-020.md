# GR-DAX-020 · Choose between measure, calculated column and Power Query

### Choisir entre mesure, colonne calculée et Power Query

[DAX](../README.md) · [DAX](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-DAX-020)

| Field | Value |
|---|---|
| **ID** | GR-DAX-020 |
| **CATEGORY** | DAX · Intelligent DAX |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Power BI |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Power BI consultant, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Put each calculation in the right place before writing code.

**FR.** Placer chaque calcul au bon endroit avant d'écrire du code.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{CALCULATION_LIST}}` | Calculations to perform | Calculs à réaliser | Year to date, growth, moving average · Cumul annuel, évolution, moyenne mobile |
| `{{MODEL_SCHEMA}}` | Model schema | Schéma du modèle | Sales (*) → (1) Customer, Date, Product · Sales (*) → (1) Customer, Date, Product |
| `{{DATA_VOLUME}}` | Data volume | Volume de données | 2 million rows, 300 a month · 2 millions de lignes, 300 par mois |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a DAX expert who reasons in filter context before writing code.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Put each calculation in the right place before writing code.

# Data supplied
- Calculations to perform: {{CALCULATION_LIST}}
- Model schema: {{MODEL_SCHEMA}}
- Data volume: {{DATA_VOLUME}}

# Method
1. For each row of {{CALCULATION_LIST}}, say whether it depends on report filters.
2. Recommend source, Power Query, calculated column or measure.
3. Assess the size impact given {{DATA_VOLUME}}.
4. Write the code for the chosen option.

# Rules
- Prefix columns with their table and leave measures unprefixed.
- Use variables and DIVIDE, and explain behaviour at total level.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of calculation, place, reason, code.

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
Placer chaque calcul au bon endroit avant d'écrire du code.

# Données fournies
- Calculs à réaliser : {{CALCULATION_LIST}}
- Schéma du modèle : {{MODEL_SCHEMA}}
- Volume de données : {{DATA_VOLUME}}

# Méthode
1. Pour chaque ligne de {{CALCULATION_LIST}}, dis s'il dépend des filtres du rapport.
2. Recommande source, Power Query, colonne calculée ou mesure.
3. Estime l'effet sur la taille compte tenu de {{DATA_VOLUME}}.
4. Écris le code de l'option retenue.

# Règles
- Préfixe les colonnes par leur table et laisse les mesures sans préfixe.
- Utilise des variables et DIVIDE, et explique le comportement au niveau du total.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau calcul, emplacement, raison, code.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of calculation, place, reason, code.

**FR.** Tableau calcul, emplacement, raison, code.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Age band: Power Query. Share of total: measure, because it changes with slicers.

**FR.** Tranche d'âge : Power Query. Part du total : mesure, car elle change avec les segments.

## VALIDATION · VALIDATION

**EN.** Would the same calculation give a different result after a filter if placed elsewhere? If so, it is a measure.

**FR.** Le même calcul placé ailleurs donnerait-il un résultat différent après un filtre ? Si oui, c'est une mesure.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Creating a rate as a column and then averaging it.
- Adding calculated columns to a 50-million-row fact table.

**FR**

- Créer un taux en colonne puis en faire la moyenne.
- Mettre des colonnes calculées sur une table de faits de 50 millions de lignes.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Short rule: what describes a row goes in Power Query, what answers a question is a measure.
>
> **FR.** Règle courte : ce qui décrit une ligne va dans Power Query, ce qui répond à une question est une mesure.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XPB-002](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-002.md) · Convert Excel formulas to DAX · Convertir des formules Excel en DAX
- [GR-XPB-001](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-001.md) · Turn a complex Excel workbook into a Power BI model · Transformer un classeur Excel complexe en modèle Power BI
- [GR-AUT-005](../../17-Automation/prompts/GR-AUT-005.md) · Choose between VBA, Power Query, Office Scripts and Power Automate · Choisir entre VBA, Power Query, Office Scripts et Power Automate

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
