# GR-XPB-004 · Turn a monthly Excel report into a Power BI report

### Faire d'un reporting mensuel Excel un rapport Power BI

[Excel + Power BI](../README.md) · [Excel + Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XPB-004)

| Field | Value |
|---|---|
| **ID** | GR-XPB-004 |
| **CATEGORY** | Excel + Power BI · Workbook migration |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Power BI consultant, Data analyst, Management controller, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Rebuild a recurring report while keeping what the meeting uses.

**FR.** Reconstruire un reporting récurrent en gardant ce qui sert à la réunion.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{REPORT_LAYOUT}}` | Report layout | Disposition du rapport | Title, 4 cards, 2 charts, 1 table · Titre, 4 cartes, 2 graphiques, 1 tableau |
| `{{MEETING_DESCRIPTION}}` | Meeting description | Description de la réunion | Supplier review, Tuesday 2 pm, 30 minutes · Revue fournisseur, mardi 14 h, 30 minutes |
| `{{TABLE_STRUCTURE}}` | Table structure | Structure de la table | sales(order_id, order_date, customer_id, net_amount) · sales(order_id, order_date, customer_id, net_amount) |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a consultant skilled in moving from Excel to Power BI and reconciling figures.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Rebuild a recurring report while keeping what the meeting uses.

# Data supplied
- Report layout: {{REPORT_LAYOUT}}
- Meeting description: {{MEETING_DESCRIPTION}}
- Table structure: {{TABLE_STRUCTURE}}

# Method
1. Ask which pages of {{REPORT_LAYOUT}} are really read in {{MEETING_DESCRIPTION}}.
2. Define three pages: summary, causes, detail.
3. Turn each table into a visual or a deletion.
4. Plan two months of parallel running.

# Rules
- State for each step whether it happens in Excel, Power Query, Power BI Desktop or the service.
- Plan a numeric reconciliation between Excel and Power BI.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Page plan, conversion table, switch calendar.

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
Reconstruire un reporting récurrent en gardant ce qui sert à la réunion.

# Données fournies
- Disposition du rapport : {{REPORT_LAYOUT}}
- Description de la réunion : {{MEETING_DESCRIPTION}}
- Structure de la table : {{TABLE_STRUCTURE}}

# Méthode
1. Demande quelles pages de {{REPORT_LAYOUT}} sont vraiment lues en {{MEETING_DESCRIPTION}}.
2. Définis trois pages : synthèse, causes, détail.
3. Traduis chaque tableau en visuel ou en suppression.
4. Prévois deux mois de fonctionnement en double.

# Règles
- Précise pour chaque étape si elle se fait dans Excel, Power Query, Power BI Desktop ou le service.
- Prévois un rapprochement chiffré entre Excel et Power BI.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Plan des pages, tableau de conversion, calendrier de bascule.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Page plan, conversion table, switch calendar.

**FR.** Plan des pages, tableau de conversion, calendrier de bascule.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** A 45-column tab: only the last four are commented. They become page 1.

**FR.** Onglet de 45 colonnes : seules les quatre dernières sont commentées. Elles deviennent la page 1.

## VALIDATION · VALIDATION

**EN.** The meeting runs twice with Power BI alone.

**FR.** La réunion se tient deux fois avec Power BI seul.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Reproducing the 45-column table in a matrix.
- Removing Excel on day one.

**FR**

- Reproduire le tableau de 45 colonnes dans une matrice.
- Supprimer Excel dès le premier jour.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Budget_vs_Actual.xlsx](../../datasets/Budget_vs_Actual.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Attend the meeting before opening Power BI Desktop.
>
> **FR.** Assistez à la réunion avant d'ouvrir Power BI Desktop.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-FIN-019](../../09-Finance-Accounting/prompts/GR-FIN-019.md) · Produce a monthly financial report · Produire un rapport financier mensuel
- [GR-COP-008](../../15-Microsoft-Copilot/prompts/GR-COP-008.md) · Ask Copilot in Power BI for a report page · Demander une page de rapport à Copilot Power BI
- [GR-VIZ-022](../../20-Data-Visualization/prompts/GR-VIZ-022.md) · Create a Power BI design system · Créer un système de design pour Power BI

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
