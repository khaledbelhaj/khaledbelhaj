# GR-XPB-015 · Design a fully automated reporting solution

### Concevoir un reporting entièrement automatisé

[Excel + Power BI](../README.md) · [Excel + Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XPB-015)

| Field | Value |
|---|---|
| **ID** | GR-XPB-015 |
| **CATEGORY** | Excel + Power BI · Workbook migration |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 12 min |
| **FOR** | Power BI consultant, Data analyst, Management controller, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Go from source data to distribution without intervention, stopping when something is wrong.

**FR.** Passer de la donnée source à la diffusion sans intervention, avec arrêt en cas d'anomalie.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{SOURCE_TABLES}}` | Source tables | Tables sources | Sales, Customers, Products · Sales, Customers, Products |
| `{{MEETING_DESCRIPTION}}` | Meeting description | Description de la réunion | Supplier review, Tuesday 2 pm, 30 minutes · Revue fournisseur, mardi 14 h, 30 minutes |
| `{{CONTROL_POINTS}}` | Control points | Points de contrôle | Total equal to accounting · Total égal à la comptabilité |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a consultant skilled in moving from Excel to Power BI and reconciling figures.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Go from source data to distribution without intervention, stopping when something is wrong.

# Data supplied
- Source tables: {{SOURCE_TABLES}}
- Meeting description: {{MEETING_DESCRIPTION}}
- Control points: {{CONTROL_POINTS}}

# Method
1. Describe the chain: collect, check, refresh, publish, alert.
2. Place the checks from {{CONTROL_POINTS}} that block distribution.
3. Plan what users receive on failure.
4. Estimate monthly upkeep.

# Rules
- State for each step whether it happens in Excel, Power Query, Power BI Desktop or the service.
- Plan a numeric reconciliation between Excel and Power BI.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Chain diagram, check table, messages, upkeep.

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
Passer de la donnée source à la diffusion sans intervention, avec arrêt en cas d'anomalie.

# Données fournies
- Tables sources : {{SOURCE_TABLES}}
- Description de la réunion : {{MEETING_DESCRIPTION}}
- Points de contrôle : {{CONTROL_POINTS}}

# Méthode
1. Décris la chaîne : collecte, contrôle, actualisation, publication, alerte.
2. Place dans {{CONTROL_POINTS}} les contrôles qui bloquent la diffusion.
3. Prévois ce que reçoit l'utilisateur en cas d'échec.
4. Estime l'entretien mensuel.

# Règles
- Précise pour chaque étape si elle se fait dans Excel, Power Query, Power BI Desktop ou le service.
- Prévois un rapprochement chiffré entre Excel et Power BI.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Schéma de la chaîne, tableau des contrôles, messages, entretien.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Chain diagram, check table, messages, upkeep.

**FR.** Schéma de la chaîne, tableau des contrôles, messages, entretien.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Daily total 40% below average: distribution paused, message "data being verified".

**FR.** Total du jour inférieur de 40 % à la moyenne : diffusion suspendue, message « données en cours de vérification ».

## VALIDATION · VALIDATION

**EN.** Cut one source on purpose: nobody should receive a wrong figure.

**FR.** Coupez une source volontairement : personne ne doit recevoir un faux chiffre.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Automating delivery without checks.
- Forgetting the day the source changes.

**FR**

- Automatiser l'envoi sans contrôle.
- Oublier le jour où la source change.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Automated reporting that knows when to stay silent earns more trust than one that is always on time.
>
> **FR.** Un reporting automatique qui sait se taire inspire plus confiance qu'un reporting toujours à l'heure.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-AGT-010](../../16-AI-Agents/prompts/GR-AGT-010.md) · Automated reporting agent · Agent de reporting automatisé
- [GR-AUT-011](../../17-Automation/prompts/GR-AUT-011.md) · Plan an automated monthly close · Planifier une clôture mensuelle automatisée
- [GR-ENG-012](../../02-Prompt-Engineering/prompts/GR-ENG-012.md) · Split a complex task into a prompt chain · Découper une tâche complexe en chaîne de prompts

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
