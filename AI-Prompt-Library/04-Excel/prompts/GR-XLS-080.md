# GR-XLS-080 · Remove fragile external links

### Supprimer les liens externes fragiles

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-080)

| Field | Value |
|---|---|
| **ID** | GR-XLS-080 |
| **CATEGORY** | Excel · Audit and reliability |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Microsoft 365 user, Data analyst, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** List links to other workbooks and replace them with a stable source.

**FR.** Inventorier les liens vers d'autres classeurs et les remplacer par une source stable.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{EXCEL_FORMULAS}}` | Excel formulas | Formules Excel | =VLOOKUP(A2,Prices!A:C,3,FALSE) · =VLOOKUP(A2,Prix!A:C,3,FALSE) |
| `{{FOLDER_SOURCE}}` | Source folder | Dossier source | SharePoint, folder Sales/Inbox · SharePoint, dossier Ventes/Entrant |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
List links to other workbooks and replace them with a stable source.

# Data supplied
- Excel formulas: {{EXCEL_FORMULAS}}
- Source folder: {{FOLDER_SOURCE}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Look for links in formulas, names, charts, validations and formatting.
2. Sort: active, broken, personal, useless.
3. Suggest Power Query, a dated frozen copy or deletion.
4. Give the order that breaks nothing.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Inventory, decision per link, steps, final check.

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
Inventorier les liens vers d'autres classeurs et les remplacer par une source stable.

# Données fournies
- Formules Excel : {{EXCEL_FORMULAS}}
- Dossier source : {{FOLDER_SOURCE}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Cherche les liens dans formules, noms, graphiques, validations et mises en forme.
2. Classe : actif, rompu, personnel, inutile.
3. Propose Power Query, copie figée datée ou suppression.
4. Donne l'ordre pour ne rien casser.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Inventaire, décision par lien, étapes, contrôle final.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Inventory, decision per link, steps, final check.

**FR.** Inventaire, décision par lien, étapes, contrôle final.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `'C:\Users\paul\Desktop\[rates.xlsx]Q1'!B4`: link to a personal computer, broken as soon as Paul leaves.

**FR.** `'C:\Users\paul\Bureau\[taux.xlsx]T1'!B4` : lien vers un poste personnel, rompu dès le départ de Paul.

## VALIDATION · VALIDATION

**EN.** No update prompt on opening, identical totals.

**FR.** Aucun message de mise à jour à l'ouverture, totaux identiques.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- "Break links" without noting the values.
- Forgetting hidden names.

**FR**

- « Rompre les liens » sans noter les valeurs.
- Oublier les noms masqués.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** A link to someone's desktop is a dependency on that person.
>
> **FR.** Un lien vers le bureau de quelqu'un est une dépendance à cette personne.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XPB-030](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-030.md) · Replace fragile Excel links with a dataflow · Remplacer des connexions Excel fragiles par un flux de données
- [GR-XLS-069](GR-XLS-069.md) · Audit a complex Excel workbook · Auditer un classeur Excel complexe
- [GR-PQ-015](../../05-Power-Query/prompts/GR-PQ-015.md) · Explain an inherited M query · Expliquer une requête M héritée

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
