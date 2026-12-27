# GR-XPB-003 · Convert a VBA macro to Power Query

### Convertir une macro VBA en Power Query

[Excel + Power BI](../README.md) · [Excel + Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XPB-003)

| Field | Value |
|---|---|
| **ID** | GR-XPB-003 |
| **CATEGORY** | Excel + Power BI · Workbook migration |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Power BI consultant, Data analyst, Management controller, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Replace a data preparation macro with a readable query.

**FR.** Remplacer une macro de préparation de données par une requête lisible.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{VBA_CODE}}` | VBA code | Code VBA | Sub Import() ... End Sub · Sub Import() ... End Sub |
| `{{SAMPLE_ROWS}}` | Sample rows | Lignes d'exemple | Paste 5 to 10 fictitious rows · Coller 5 à 10 lignes fictives |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a consultant skilled in moving from Excel to Power BI and reconciling figures.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Replace a data preparation macro with a readable query.

# Data supplied
- VBA code: {{VBA_CODE}}
- Sample rows: {{SAMPLE_ROWS}}

# Method
1. Summarise what {{VBA_CODE}} does to the data.
2. Separate transformation, formatting and file actions.
3. Write the equivalent M for transformations.
4. Say how to handle what Power Query does not do.

# Rules
- State for each step whether it happens in Excel, Power Query, Power BI Desktop or the service.
- Plan a numeric reconciliation between Excel and Power BI.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of block, equivalent, M code; remaining items.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es consultant qui maîtrise le passage d'Excel à Power BI et la réconciliation des chiffres.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Remplacer une macro de préparation de données par une requête lisible.

# Données fournies
- Code VBA : {{VBA_CODE}}
- Lignes d'exemple : {{SAMPLE_ROWS}}

# Méthode
1. Résume ce que fait {{VBA_CODE}} sur les données.
2. Sépare transformation, mise en forme et actions sur fichiers.
3. Écris le M équivalent des transformations.
4. Dis comment traiter ce que Power Query ne fait pas.

# Règles
- Précise pour chaque étape si elle se fait dans Excel, Power Query, Power BI Desktop ou le service.
- Prévois un rapprochement chiffré entre Excel et Power BI.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau bloc, équivalent, code M ; reste à traiter.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of block, equivalent, M code; remaining items.

**FR.** Tableau bloc, équivalent, code M ; reste à traiter.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Loop deleting empty rows: `Table.SelectRows(Source, each [amount] <> null)`. E-mail sending: Power Automate.

**FR.** Boucle qui supprime les lignes vides : `Table.SelectRows(Source, each [amount] <> null)`. Envoi d'e-mail : Power Automate.

## VALIDATION · VALIDATION

**EN.** Macro and query give the same table from the same file.

**FR.** Macro et requête donnent la même table sur le même fichier.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Translating the loop row by row with List.Generate.
- Forgetting that the macro changed the source.

**FR**

- Traduire la boucle ligne par ligne avec List.Generate.
- Oublier que la macro modifiait la source.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** A 200-line macro often fits in eight steps. The rest was navigation.
>
> **FR.** Une macro de 200 lignes tient souvent en huit étapes. Le reste était de la navigation.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-AUT-006](../../17-Automation/prompts/GR-AUT-006.md) · Convert a macro into an Office Script · Convertir une macro en Office Script
- [GR-AUT-001](../../17-Automation/prompts/GR-AUT-001.md) · Write a safe, commented VBA macro · Écrire une macro VBA sûre et commentée
- [GR-AUT-002](../../17-Automation/prompts/GR-AUT-002.md) · Debug a VBA macro · Déboguer une macro VBA

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
