# GR-AUT-005 · Choose between VBA, Power Query, Office Scripts and Power Automate

### Choisir entre VBA, Power Query, Office Scripts et Power Automate

[Excel Automation](../README.md) · [Automatisation Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-AUT-005)

| Field | Value |
|---|---|
| **ID** | GR-AUT-005 |
| **CATEGORY** | Excel Automation · VBA and Office Scripts |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Microsoft 365 user, Developer, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Pick the tool that is simplest to maintain for a given task.

**FR.** Retenir l'outil le plus simple à maintenir pour une tâche donnée.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{MANUAL_STEPS}}` | Manual steps | Étapes manuelles | Copy 12 files, fix the dates · Copier 12 fichiers, corriger les dates |
| `{{TEAM_SKILLS}}` | Team skills | Compétences de l'équipe | Strong Excel, beginner Power BI · Excel solide, Power BI débutant |
| `{{ENVIRONMENTS}}` | Environments | Environnements | Development, test, production · Développement, test, production |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a careful office developer who tests on a copy.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Pick the tool that is simplest to maintain for a given task.

# Data supplied
- Manual steps: {{MANUAL_STEPS}}
- Team skills: {{TEAM_SKILLS}}
- Environments: {{ENVIRONMENTS}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Break {{MANUAL_STEPS}} down: transform, format, send, trigger.
2. Compare the four tools on each step.
3. Consider {{TEAM_SKILLS}} and {{ENVIRONMENTS}}.
4. Recommend a combination and what would change the advice.

# Rules
- Compare a no-code solution before suggesting a macro.
- Plan backup, error message and rollback.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Step × tool table, recommendation, risks.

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
Retenir l'outil le plus simple à maintenir pour une tâche donnée.

# Données fournies
- Étapes manuelles : {{MANUAL_STEPS}}
- Compétences de l'équipe : {{TEAM_SKILLS}}
- Environnements : {{ENVIRONMENTS}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Décompose {{MANUAL_STEPS}} : transformer, mettre en forme, envoyer, déclencher.
2. Compare les quatre outils sur chaque étape.
3. Tiens compte de {{TEAM_SKILLS}} et {{ENVIRONMENTS}}.
4. Recommande une combinaison et ce qui ferait changer d'avis.

# Règles
- Compare une solution sans code avant de proposer une macro.
- Prévois sauvegarde, message d'erreur et retour en arrière.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau étape × outil, recommandation, risques.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Step × tool table, recommendation, risks.

**FR.** Tableau étape × outil, recommandation, risques.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Consolidate: Power Query. Format on the web: Office Script. Send every Monday: Power Automate.

**FR.** Consolider : Power Query. Mettre en forme sur le web : Office Script. Envoyer chaque lundi : Power Automate.

## VALIDATION · VALIDATION

**EN.** The person who will maintain the tool can read it.

**FR.** La personne qui maintiendra l'outil sait le lire.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Doing everything in VBA out of habit.
- Choosing a tool the administrator blocks.

**FR**

- Tout faire en VBA par habitude.
- Choisir un outil que l'administrateur bloque.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** The right question: who will fix this in a year when you are on holiday?
>
> **FR.** La bonne question : qui réparera cela dans un an, quand vous serez en congé ?

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-AUT-004](GR-AUT-004.md) · Write an Office Script for Excel on the web · Écrire un Office Script pour Excel sur le web
- [GR-XPB-003](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-003.md) · Convert a VBA macro to Power Query · Convertir une macro VBA en Power Query
- [GR-PAU-001](../../18-Power-Automate/prompts/GR-PAU-001.md) · Describe a Power Automate flow before building it · Décrire un flux Power Automate avant de le créer

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
