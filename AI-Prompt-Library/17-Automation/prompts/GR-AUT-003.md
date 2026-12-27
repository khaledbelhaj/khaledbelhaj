# GR-AUT-003 · Modernise a slow macro

### Moderniser une macro lente

[Excel Automation](../README.md) · [Automatisation Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-AUT-003)

| Field | Value |
|---|---|
| **ID** | GR-AUT-003 |
| **CATEGORY** | Excel Automation · VBA and Office Scripts |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Microsoft 365 user, Developer, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Speed up a macro by processing data in memory.

**FR.** Accélérer une macro en traitant les données en mémoire.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{VBA_CODE}}` | VBA code | Code VBA | Sub Import() ... End Sub · Sub Import() ... End Sub |
| `{{DATA_VOLUME}}` | Data volume | Volume de données | 2 million rows, 300 a month · 2 millions de lignes, 300 par mois |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a careful office developer who tests on a copy.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Speed up a macro by processing data in memory.

# Data supplied
- VBA code: {{VBA_CODE}}
- Data volume: {{DATA_VOLUME}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Spot cell-by-cell reads and writes.
2. Rewrite with a Variant array and a single write.
3. Turn off then restore calculation, screen and events.
4. Suggest Power Query if the task is a transformation.

# Rules
- Compare a no-code solution before suggesting a macro.
- Plan backup, error message and rollback.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Diagnosis, new code, time measurement, alternative.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es développeur bureautique prudent, qui teste sur une copie.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Accélérer une macro en traitant les données en mémoire.

# Données fournies
- Code VBA : {{VBA_CODE}}
- Volume de données : {{DATA_VOLUME}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Repère les lectures et écritures cellule par cellule.
2. Réécris avec un tableau Variant et une seule écriture.
3. Désactive puis rétablis calcul, affichage et événements.
4. Propose Power Query si la tâche est une transformation.

# Règles
- Compare une solution sans code avant de proposer une macro.
- Prévois sauvegarde, message d'erreur et retour en arrière.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Diagnostic, nouveau code, mesure du temps, alternative.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Diagnosis, new code, time measurement, alternative.

**FR.** Diagnostic, nouveau code, mesure du temps, alternative.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `v = ws.Range("A2:F50001").Value` reads 300,000 values in a single access.

**FR.** `v = ws.Range("A2:F50001").Value` lit 300 000 valeurs en un seul accès.

## VALIDATION · VALIDATION

**EN.** Compare both outputs with a sum and a row count.

**FR.** Comparez les deux sorties avec une somme et un nombre de lignes.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Exiting on error with calculation left on manual.
- Optimising a macro run once a year.

**FR**

- Quitter sur erreur en laissant le calcul en manuel.
- Optimiser une macro lancée une fois par an.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Measure with Timer before and after. The feeling of speed does not count.
>
> **FR.** Mesurez avec Timer avant et après. L'impression de vitesse ne compte pas.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XPB-003](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-003.md) · Convert a VBA macro to Power Query · Convertir une macro VBA en Power Query
- [GR-PAU-007](../../18-Power-Automate/prompts/GR-PAU-007.md) · Speed up a slow flow · Accélérer un flux trop lent
- [GR-DAX-004](../../06-DAX/prompts/GR-DAX-004.md) · Speed up a slow DAX measure · Optimiser une mesure DAX lente

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
