# GR-XPB-023 · Export properly from Power BI to Excel

### Exporter proprement de Power BI vers Excel

[Excel + Power BI](../README.md) · [Excel + Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XPB-023)

| Field | Value |
|---|---|
| **ID** | GR-XPB-023 |
| **CATEGORY** | Excel + Power BI · Connected analysis and model |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Power BI consultant, Data analyst, Management controller, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Meet the export need without creating uncontrolled copies.

**FR.** Répondre au besoin d'export sans créer de copies incontrôlées.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{USER_QUESTIONS}}` | User questions | Questions des utilisateurs | How much did we sell in March? · Combien avons-nous vendu en mars ? |
| `{{USER_PROFILES}}` | User profiles | Profils d'utilisateurs | Reader, analyst, administrator · Lecteur, analyste, administrateur |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a consultant skilled in moving from Excel to Power BI and reconciling figures.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Meet the export need without creating uncontrolled copies.

# Data supplied
- User questions: {{USER_QUESTIONS}}
- User profiles: {{USER_PROFILES}}

# Method
1. Ask what the user does after exporting.
2. Match the need: connected analysis, summarised data, paginated report.
3. Set export rights and sensitivity label.
4. Write the five-line instruction.

# Rules
- State for each step whether it happens in Excel, Power Query, Power BI Desktop or the service.
- Plan a numeric reconciliation between Excel and Power BI.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of need, solution, right, risk; instruction.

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
Répondre au besoin d'export sans créer de copies incontrôlées.

# Données fournies
- Questions des utilisateurs : {{USER_QUESTIONS}}
- Profils d'utilisateurs : {{USER_PROFILES}}

# Méthode
1. Demande ce que l'utilisateur fait après l'export.
2. Associe le besoin : analyse connectée, données résumées, rapport paginé.
3. Fixe droits d'export et étiquette de sensibilité.
4. Rédige la consigne en cinq lignes.

# Règles
- Précise pour chaque étape si elle se fait dans Excel, Power Query, Power BI Desktop ou le service.
- Prévois un rapprochement chiffré entre Excel et Power BI.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau besoin, solution, droit, risque ; consigne.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of need, solution, right, risk; instruction.

**FR.** Tableau besoin, solution, droit, risque ; consigne.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "I export to add a comment": the real need is a comment field.

**FR.** « J'exporte pour ajouter un commentaire » : le vrai besoin est une zone de commentaire.

## VALIDATION · VALIDATION

**EN.** The number of exports falls the following month.

**FR.** Le nombre d'exports baisse le mois suivant.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Blocking all exports without an alternative.
- Ignoring the export row limit.

**FR**

- Bloquer tous les exports sans alternative.
- Ignorer la limite de lignes de l'export.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Every export tells you what the report lacks. Listen before you forbid.
>
> **FR.** Chaque export raconte ce qui manque au rapport. Écoutez-les avant de les interdire.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XPB-016](GR-XPB-016.md) · Analyse a Power BI model from Excel · Analyser un modèle Power BI depuis Excel
- [GR-XLS-083](../../04-Excel/prompts/GR-XLS-083.md) · Ask Copilot in Excel properly · Bien demander à Copilot dans Excel
- [GR-PBI-019](../../03-Power-BI/prompts/GR-PBI-019.md) · Interpret a Performance Analyzer export · Interpréter un export de l'Analyseur de performances

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
