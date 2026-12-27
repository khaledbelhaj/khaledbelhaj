# GR-XPB-042 · Split work between Copilot in Excel and in Power BI

### Répartir le travail entre Copilot Excel et Copilot Power BI

[Excel + Power BI](../README.md) · [Excel + Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XPB-042)

| Field | Value |
|---|---|
| **ID** | GR-XPB-042 |
| **CATEGORY** | Excel + Power BI · AI and automation |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel, Copilot in Power BI |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Power BI consultant, Data analyst, Management controller, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Use each assistant where it actually works.

**FR.** Utiliser chaque assistant là où il agit réellement.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{BUSINESS_QUESTIONS}}` | Business questions | Questions métier | Which region is declining and why? · Quelle région recule et pourquoi ? |
| `{{LICENSING_CONTEXT}}` | Available licences | Licences disponibles | 12 Pro licences, no capacity · 12 licences Pro, aucune capacité |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a consultant skilled in moving from Excel to Power BI and reconciling figures.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Use each assistant where it actually works.

# Data supplied
- Business questions: {{BUSINESS_QUESTIONS}}
- Available licences: {{LICENSING_CONTEXT}}

# Method
1. Check licences and conditions with {{LICENSING_CONTEXT}}.
2. Match each question with the right tool.
3. Write the exact request for each.
4. Add a cross-check between both answers.

# Rules
- Copilot in Power BI requires paid capacity; suggest a fallback if it is missing.
- State for each step whether it happens in Excel, Power Query, Power BI Desktop or the service.
- Plan a numeric reconciliation between Excel and Power BI.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of question, tool, request, check.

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
Utiliser chaque assistant là où il agit réellement.

# Données fournies
- Questions métier : {{BUSINESS_QUESTIONS}}
- Licences disponibles : {{LICENSING_CONTEXT}}

# Méthode
1. Vérifie licences et conditions avec {{LICENSING_CONTEXT}}.
2. Associe chaque question à l'outil adapté.
3. Écris la demande exacte pour chacun.
4. Ajoute un contrôle croisé entre les deux réponses.

# Règles
- Copilot dans Power BI demande une capacité payante ; propose une solution si elle manque.
- Précise pour chaque étape si elle se fait dans Excel, Power Query, Power BI Desktop ou le service.
- Prévois un rapprochement chiffré entre Excel et Power BI.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau question, outil, demande, contrôle.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of question, tool, request, check.

**FR.** Tableau question, outil, demande, contrôle.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Clean a list: Excel. Summarise a published page: Power BI. Different totals: look for the filter.

**FR.** Nettoyer une liste : Excel. Résumer une page publiée : Power BI. Total différent entre les deux : chercher le filtre.

## VALIDATION · VALIDATION

**EN.** Both tools give the same total on a simple question.

**FR.** Les deux outils donnent le même total sur une question simple.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Asking for analysis on a model without descriptions.
- Assuming the Excel licence covers Power BI.

**FR**

- Demander une analyse sur un modèle sans descriptions.
- Supposer que la licence Excel couvre Power BI.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Ask a question whose answer you know. It is the best entry test.
>
> **FR.** Posez une question dont vous connaissez la réponse. C'est le meilleur test d'entrée.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-COP-008](../../15-Microsoft-Copilot/prompts/GR-COP-008.md) · Ask Copilot in Power BI for a report page · Demander une page de rapport à Copilot Power BI
- [GR-COP-006](../../15-Microsoft-Copilot/prompts/GR-COP-006.md) · Analyse a table with Copilot in Excel · Analyser un tableau avec Copilot dans Excel
- [GR-XLS-083](../../04-Excel/prompts/GR-XLS-083.md) · Ask Copilot in Excel properly · Bien demander à Copilot dans Excel

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
