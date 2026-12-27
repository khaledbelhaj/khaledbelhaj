# GR-XPB-048 · Make a solution survive its author's departure

### Rendre une solution résistante au départ de son auteur

[Excel + Power BI](../README.md) · [Excel + Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XPB-048)

| Field | Value |
|---|---|
| **ID** | GR-XPB-048 |
| **CATEGORY** | Excel + Power BI · AI and automation |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Power BI consultant, Data analyst, Management controller, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Find dependencies on one person and remove them.

**FR.** Repérer les dépendances à une personne et les supprimer.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{REPORT_INVENTORY}}` | Report inventory | Inventaire des rapports | name;owner;views;last opened · nom;propriétaire;vues;dernière ouverture |
| `{{REFRESH_SETTINGS}}` | Refresh settings | Réglages d'actualisation | 8 am and 2 pm, standard gateway · 8 h et 14 h, passerelle standard |
| `{{USER_PROFILES}}` | User profiles | Profils d'utilisateurs | Reader, analyst, administrator · Lecteur, analyste, administrateur |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a consultant skilled in moving from Excel to Power BI and reconciling figures.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Find dependencies on one person and remove them.

# Data supplied
- Report inventory: {{REPORT_INVENTORY}}
- Refresh settings: {{REFRESH_SETTINGS}}
- User profiles: {{USER_PROFILES}}

# Method
1. Look for personal accounts, local paths and unwritten knowledge.
2. Assess the effect of a one-month absence.
3. Suggest dual ownership, service account, documentation.
4. Organise an absence drill.

# Rules
- State for each step whether it happens in Excel, Power Query, Power BI Desktop or the service.
- Plan a numeric reconciliation between Excel and Power BI.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of dependency, effect, solution, due date; drill scenario.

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
Repérer les dépendances à une personne et les supprimer.

# Données fournies
- Inventaire des rapports : {{REPORT_INVENTORY}}
- Réglages d'actualisation : {{REFRESH_SETTINGS}}
- Profils d'utilisateurs : {{USER_PROFILES}}

# Méthode
1. Cherche comptes personnels, chemins locaux, connaissances orales.
2. Évalue l'effet d'une absence d'un mois.
3. Propose double propriétaire, compte de service, documentation.
4. Organise un exercice d'absence.

# Règles
- Précise pour chaque étape si elle se fait dans Excel, Power Query, Power BI Desktop ou le service.
- Prévois un rapprochement chiffré entre Excel et Power BI.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau dépendance, effet, solution, échéance ; scénario d'exercice.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of dependency, effect, solution, due date; drill scenario.

**FR.** Tableau dépendance, effet, solution, échéance ; scénario d'exercice.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Refresh tied to Paul's account: the report stops when the account password expires.

**FR.** Actualisation liée au compte de Paul : le rapport s'arrête quand son mot de passe expire.

## VALIDATION · VALIDATION

**EN.** A one-week drill without the author succeeds.

**FR.** L'exercice d'une semaine sans l'auteur réussit.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Documenting the day before departure.
- Sharing a personal password.

**FR**

- Documenter la veille du départ.
- Partager un mot de passe personnel.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Go on holiday without your phone. It is the most honest audit.
>
> **FR.** Partez en vacances sans téléphone. C'est l'audit le plus honnête.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-AGT-020](../../16-AI-Agents/prompts/GR-AGT-020.md) · Prepare an agent's knowledge sources · Préparer les sources de connaissance d'un agent
- [GR-PAU-010](../../18-Power-Automate/prompts/GR-PAU-010.md) · Document a flow for maintenance · Documenter un flux pour sa maintenance
- [GR-DAT-002](../../08-Data-Analysis/prompts/GR-DAT-002.md) · Handle missing values methodically · Traiter les valeurs manquantes avec méthode

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
