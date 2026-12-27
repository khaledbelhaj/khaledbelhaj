# GR-VIZ-022 · Create a Power BI design system

### Créer un système de design pour Power BI

[Data Visualization](../README.md) · [Visualisation de données](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-VIZ-022)

| Field | Value |
|---|---|
| **ID** | GR-VIZ-022 |
| **CATEGORY** | Data Visualization · Design and data storytelling |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Power BI consultant, Data analyst, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Give the whole team rules and templates for consistent reports.

**FR.** Donner à toute l'équipe des règles et modèles pour des rapports cohérents.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{BRAND_COLORS}}` | Brand colours | Couleurs de marque | #071426, #D4AF37 · #071426, #D4AF37 |
| `{{REPORT_INVENTORY}}` | Report inventory | Inventaire des rapports | name;owner;views;last opened · nom;propriétaire;vues;dernière ouverture |
| `{{TEAM_SKILLS}}` | Team skills | Compétences de l'équipe | Strong Excel, beginner Power BI · Excel solide, Power BI débutant |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a data designer who puts the reader's question before decoration.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Give the whole team rules and templates for consistent reports.

# Data supplied
- Brand colours: {{BRAND_COLORS}}
- Report inventory: {{REPORT_INVENTORY}}
- Team skills: {{TEAM_SKILLS}}

# Method
1. List the most frequent inconsistencies in {{REPORT_INVENTORY}}.
2. Define grid, text sizes, colours, components and number formats with {{BRAND_COLORS}}.
3. Describe three page templates: summary, analysis, detail.
4. Plan adoption according to {{TEAM_SKILLS}}.

# Rules
- Justify each visual by the question it answers.
- Never use colour as the only way to convey information.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Two-page guide, theme, three templates, adoption plan.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es designer de données qui place la question du lecteur avant la décoration.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Donner à toute l'équipe des règles et modèles pour des rapports cohérents.

# Données fournies
- Couleurs de marque : {{BRAND_COLORS}}
- Inventaire des rapports : {{REPORT_INVENTORY}}
- Compétences de l'équipe : {{TEAM_SKILLS}}

# Méthode
1. Relève dans {{REPORT_INVENTORY}} les incohérences les plus fréquentes.
2. Définis grille, tailles de texte, couleurs, composants et formats de nombre avec {{BRAND_COLORS}}.
3. Décris trois modèles de page : synthèse, analyse, détail.
4. Prévois l'adoption selon {{TEAM_SKILLS}}.

# Règles
- Justifie chaque visuel par la question à laquelle il répond.
- N'utilise jamais la couleur comme seul moyen de transmettre une information.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Guide de deux pages, thème, trois modèles, plan d'adoption.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Two-page guide, theme, three templates, adoption plan.

**FR.** Guide de deux pages, thème, trois modèles, plan d'adoption.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** 16 px grid, title 20, value 32, one font; the template file already contains header and menu.

**FR.** Grille 16 px, titre 20, valeur 32, une seule police ; le fichier modèle contient déjà le bandeau et le menu.

## VALIDATION · VALIDATION

**EN.** Two people each create a page: they look like the same author's work.

**FR.** Deux personnes créent une page chacune : on les croirait du même auteur.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Writing a 60-page guide.
- Forbidding without providing a template.

**FR**

- Écrire un guide de 60 pages.
- Interdire sans fournir de modèle.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** A template file beats ten rules: people copy it without reading.
>
> **FR.** Un fichier modèle vaut mieux que dix règles : on le copie sans le lire.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-VIZ-004](GR-VIZ-004.md) · Generate an accessible Power BI JSON theme · Générer un thème JSON Power BI accessible
- [GR-XPB-004](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-004.md) · Turn a monthly Excel report into a Power BI report · Faire d'un reporting mensuel Excel un rapport Power BI
- [GR-XPB-047](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-047.md) · Create a switch guide for a migrated report · Créer un guide de passage pour un rapport migré

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
