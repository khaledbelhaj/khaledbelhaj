# GR-COP-008 · Ask Copilot in Power BI for a report page

### Demander une page de rapport à Copilot Power BI

[Microsoft Copilot](../README.md) · [Microsoft Copilot](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-COP-008)

| Field | Value |
|---|---|
| **ID** | GR-COP-008 |
| **CATEGORY** | Microsoft Copilot · Copilot in the apps |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | Copilot in Power BI |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Power BI consultant, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Write a precise request for a first report page.

**FR.** Écrire une demande précise pour une première page de rapport.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{BUSINESS_QUESTIONS}}` | Business questions | Questions métier | Which region is declining and why? · Quelle région recule et pourquoi ? |
| `{{MEASURE_LIST}}` | Measure list | Liste des mesures | [Net Sales], [Cost], [Margin %] · [Net Sales], [Cost], [Margin %] |
| `{{TARGET_AUDIENCE}}` | Target audience | Public visé | Management committee · Comité de direction |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a Microsoft Copilot adoption specialist.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Write a precise request for a first report page.

# Data supplied
- Business questions: {{BUSINESS_QUESTIONS}}
- Measure list: {{MEASURE_LIST}}
- Target audience: {{TARGET_AUDIENCE}}

# Method
1. Name exact measures and dimensions from the model.
2. Describe the question, not the chart.
3. Limit to five visuals with a reading order.
4. Plan corrections to make by hand.

# Rules
- Stay under 10,000 characters per request.
- Flag any capability that depends on a licence or an administrator setting.
- Quote the files, messages or meetings used.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Ready-to-paste request, post-generation checks, edits.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es spécialiste de l'adoption de Microsoft Copilot.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Écrire une demande précise pour une première page de rapport.

# Données fournies
- Questions métier : {{BUSINESS_QUESTIONS}}
- Liste des mesures : {{MEASURE_LIST}}
- Public visé : {{TARGET_AUDIENCE}}

# Méthode
1. Nomme mesures et dimensions exactes du modèle.
2. Décris la question, pas le graphique.
3. Limite à cinq visuels avec un ordre de lecture.
4. Prévois les corrections à faire à la main.

# Règles
- Reste sous 10 000 caractères par demande.
- Signale toute capacité qui dépend d'une licence ou d'un réglage de l'administrateur.
- Cite les fichiers, messages ou réunions utilisés.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Demande prête à coller, contrôles après génération, retouches.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Ready-to-paste request, post-generation checks, edits.

**FR.** Demande prête à coller, contrôles après génération, retouches.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "Page showing [Net Sales] and [Margin %] by region and month in 2025, to spot the declining region."

**FR.** « Page qui montre [Net Sales] et [Margin %] par région et par mois 2025, pour repérer la région en baisse. »

## VALIDATION · VALIDATION

**EN.** Page totals equal those of a simple table.

**FR.** Les totaux de la page égalent ceux d'une table simple.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Publishing the generated page without review.
- Asking for "a nice dashboard".

**FR**

- Publier la page générée sans la relire.
- Demander « un beau tableau de bord ».

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Sales.xlsx](../../datasets/Sales.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Treat the generated page as a draft. Hierarchy remains your job.
>
> **FR.** Considérez la page générée comme un brouillon. La hiérarchie reste votre métier.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-083](../../04-Excel/prompts/GR-XLS-083.md) · Ask Copilot in Excel properly · Bien demander à Copilot dans Excel
- [GR-XPB-042](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-042.md) · Split work between Copilot in Excel and in Power BI · Répartir le travail entre Copilot Excel et Copilot Power BI
- [GR-AGT-001](../../16-AI-Agents/prompts/GR-AGT-001.md) · Power BI analyst agent · Agent analyste Power BI

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
