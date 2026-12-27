# GR-XPB-010 · Design an Excel, SharePoint and Power BI architecture

### Dessiner l'architecture Excel, SharePoint et Power BI

[Excel + Power BI](../README.md) · [Excel + Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XPB-010)

| Field | Value |
|---|---|
| **ID** | GR-XPB-010 |
| **CATEGORY** | Excel + Power BI · Workbook migration |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Power BI consultant, Data analyst, Management controller, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Organise drop-off, transformation, model and distribution with clear responsibilities.

**FR.** Organiser dépôt, transformation, modèle et diffusion avec des responsabilités claires.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{SOURCE_TABLES}}` | Source tables | Tables sources | Sales, Customers, Products · Sales, Customers, Products |
| `{{USER_PROFILES}}` | User profiles | Profils d'utilisateurs | Reader, analyst, administrator · Lecteur, analyste, administrateur |
| `{{LICENSING_CONTEXT}}` | Available licences | Licences disponibles | 12 Pro licences, no capacity · 12 licences Pro, aucune capacité |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a consultant skilled in moving from Excel to Power BI and reconciling figures.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Organise drop-off, transformation, model and distribution with clear responsibilities.

# Data supplied
- Source tables: {{SOURCE_TABLES}}
- User profiles: {{USER_PROFILES}}
- Available licences: {{LICENSING_CONTEXT}}

# Method
1. Trace the data path from entry to reading.
2. Define SharePoint folders, permissions and naming rule.
3. Place checks and recovery steps.
4. Check licence needs against {{LICENSING_CONTEXT}}.

# Rules
- State for each step whether it happens in Excel, Power Query, Power BI Desktop or the service.
- Plan a numeric reconciliation between Excel and Power BI.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Mermaid diagram, table of step, tool, owner, check; risks.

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
Organiser dépôt, transformation, modèle et diffusion avec des responsabilités claires.

# Données fournies
- Tables sources : {{SOURCE_TABLES}}
- Profils d'utilisateurs : {{USER_PROFILES}}
- Licences disponibles : {{LICENSING_CONTEXT}}

# Méthode
1. Trace le circuit de la donnée, de la saisie à la lecture.
2. Définis dossiers SharePoint, droits et règle de nommage.
3. Place contrôles et reprises en cas d'échec.
4. Vérifie les besoins de licence avec {{LICENSING_CONTEXT}}.

# Règles
- Précise pour chaque étape si elle se fait dans Excel, Power Query, Power BI Desktop ou le service.
- Prévois un rapprochement chiffré entre Excel et Power BI.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Schéma Mermaid, tableau étape, outil, responsable, contrôle ; risques.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Mermaid diagram, table of step, tool, owner, check; risks.

**FR.** Schéma Mermaid, tableau étape, outil, responsable, contrôle ; risques.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Drop-off "01_Received", check, "02_Approved", model, app. A rejected file goes back to its author with the reason.

**FR.** Dépôt « 01_Reçus », contrôle, « 02_Validés », modèle, application. Un fichier refusé retourne à son auteur avec la raison.

## VALIDATION · VALIDATION

**EN.** Follow a test file from drop-off to final page.

**FR.** Suivez un fichier test du dépôt à la page finale.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Using an employee's personal OneDrive.
- Giving write access to everyone.

**FR**

- Utiliser le OneDrive personnel d'un salarié.
- Donner le droit d'écriture à tous.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Ask: "what happens if this person leaves the company tomorrow?".
>
> **FR.** Demandez : « que se passe-t-il si cette personne quitte l'entreprise demain ? ».

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XPB-024](GR-XPB-024.md) · Handle manual inputs in a Power BI report · Gérer des saisies manuelles dans un rapport Power BI
- [GR-XPB-042](GR-XPB-042.md) · Split work between Copilot in Excel and in Power BI · Répartir le travail entre Copilot Excel et Copilot Power BI
- [GR-VIZ-006](../../20-Data-Visualization/prompts/GR-VIZ-006.md) · Organise navigation in a multi-page report · Organiser la navigation d'un rapport de plusieurs pages

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
