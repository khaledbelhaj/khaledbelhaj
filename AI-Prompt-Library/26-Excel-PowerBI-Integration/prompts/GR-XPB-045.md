# GR-XPB-045 · Write one comment for a report and a workbook

### Écrire le commentaire commun d'un rapport et d'un classeur

[Excel + Power BI](../README.md) · [Excel + Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XPB-045)

| Field | Value |
|---|---|
| **ID** | GR-XPB-045 |
| **CATEGORY** | Excel + Power BI · AI and automation |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Power BI consultant, Data analyst, Management controller, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Keep the same message across the Power BI presentation and the Excel appendix.

**FR.** Garder un même message entre la présentation Power BI et l'annexe Excel.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{KPI_VALUES}}` | Indicator values | Valeurs des indicateurs | Sales 3,208,524; margin 38.1% · Ventes 3 208 524 ; marge 38,1 % |
| `{{KNOWN_EVENTS}}` | Known events | Événements connus | One-week closure in August · Fermeture d'une semaine en août |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a consultant skilled in moving from Excel to Power BI and reconciling figures.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Keep the same message across the Power BI presentation and the Excel appendix.

# Data supplied
- Indicator values: {{KPI_VALUES}}
- Known events: {{KNOWN_EVENTS}}

# Method
1. Check that figures match in both media.
2. Write one key sentence, three findings, one limit.
3. Adapt the length to each medium.
4. Flag any rounding difference.

# Rules
- State for each step whether it happens in Excel, Power Query, Power BI Desktop or the service.
- Plan a numeric reconciliation between Excel and Power BI.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Short version, long version, figure concordance table.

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
Garder un même message entre la présentation Power BI et l'annexe Excel.

# Données fournies
- Valeurs des indicateurs : {{KPI_VALUES}}
- Événements connus : {{KNOWN_EVENTS}}

# Méthode
1. Vérifie que les chiffres sont identiques dans les deux supports.
2. Rédige une phrase clé, trois constats, une limite.
3. Adapte la longueur à chaque support.
4. Signale toute différence d'arrondi.

# Règles
- Précise pour chaque étape si elle se fait dans Excel, Power Query, Power BI Desktop ou le service.
- Prévois un rapprochement chiffré entre Excel et Power BI.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Version courte, version longue, table de concordance des chiffres.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Short version, long version, figure concordance table.

**FR.** Version courte, version longue, table de concordance des chiffres.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Report: "3.21M". Appendix: "3,208,524". Same source, rounding stated.

**FR.** Rapport : « 3,21 M ». Annexe : « 3 208 524 ». Même source, arrondi annoncé.

## VALIDATION · VALIDATION

**EN.** Every figure in the text appears in both media.

**FR.** Chaque chiffre du texte se retrouve dans les deux supports.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Two authors, two messages.
- Updating only one of them.

**FR**

- Deux auteurs, deux messages.
- Mettre à jour un seul des deux.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Sales.xlsx](../../datasets/Sales.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Write the comment once, at the source, then display it in both places.
>
> **FR.** Rédigez le commentaire une fois, à la source, puis affichez-le aux deux endroits.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-085](../../04-Excel/prompts/GR-XLS-085.md) · Write the monthly comment for an Excel report · Rédiger le commentaire mensuel d'un reporting Excel
- [GR-XLS-078](../../04-Excel/prompts/GR-XLS-078.md) · Adapt a workbook to an older Excel version · Adapter un classeur à une ancienne version d'Excel
- [GR-ADV-006](../../27-Advanced-Use-Cases/prompts/GR-ADV-006.md) · Automate a narrative report and check every figure · Automatiser un rapport narratif en contrôlant chaque chiffre

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
