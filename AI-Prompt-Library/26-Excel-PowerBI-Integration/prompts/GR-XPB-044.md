# GR-XPB-044 · Automate the collection of Excel files

### Automatiser la collecte de fichiers Excel

[Excel + Power BI](../README.md) · [Excel + Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XPB-044)

| Field | Value |
|---|---|
| **ID** | GR-XPB-044 |
| **CATEGORY** | Excel + Power BI · AI and automation |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Power BI consultant, Data analyst, Management controller, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Receive contributors' files in the right place, checked and on time.

**FR.** Recevoir les fichiers des contributeurs au bon endroit, contrôlés et à temps.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{EXPECTED_FILES}}` | Expected files | Fichiers attendus | 12 files, one per branch, on the 3rd · 12 fichiers, un par agence, le 3 du mois |
| `{{CLOSING_DATE}}` | Closing date | Date de clôture | 2025-12-31 · 2025-12-31 |
| `{{FILE_VARIATIONS}}` | File variations | Variantes de fichiers | Two branches add a "Note" column · Deux agences ajoutent une colonne « Note » |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a consultant skilled in moving from Excel to Power BI and reconciling figures.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Receive contributors' files in the right place, checked and on time.

# Data supplied
- Expected files: {{EXPECTED_FILES}}
- Closing date: {{CLOSING_DATE}}
- File variations: {{FILE_VARIATIONS}}

# Method
1. Describe the drop-off path and naming rule.
2. Define automatic checks on arrival.
3. Write messages: received, rejected with reason, reminder.
4. Plan the exception of an absent contributor.

# Rules
- State for each step whether it happens in Excel, Power Query, Power BI Desktop or the service.
- Plan a numeric reconciliation between Excel and Power BI.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Diagram, checks, three messages, calendar.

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
Recevoir les fichiers des contributeurs au bon endroit, contrôlés et à temps.

# Données fournies
- Fichiers attendus : {{EXPECTED_FILES}}
- Date de clôture : {{CLOSING_DATE}}
- Variantes de fichiers : {{FILE_VARIATIONS}}

# Méthode
1. Décris le circuit de dépôt et la règle de nommage.
2. Définis les contrôles automatiques à l'arrivée.
3. Écris les messages : reçu, refusé avec raison, relance.
4. Prévois l'exception d'un contributeur absent.

# Règles
- Précise pour chaque étape si elle se fait dans Excel, Power Query, Power BI Desktop ou le service.
- Prévois un rapprochement chiffré entre Excel et Power BI.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Schéma, contrôles, trois messages, calendrier.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Diagram, checks, three messages, calendar.

**FR.** Schéma, contrôles, trois messages, calendrier.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "File rejected: the Amount column contains 3 text values, rows 14, 27 and 90."

**FR.** « Fichier refusé : la colonne Montant contient 3 textes, lignes 14, 27 et 90. »

## VALIDATION · VALIDATION

**EN.** Drop a wrong file: the message is accurate and useful.

**FR.** Déposez un fichier faux : le message est exact et utile.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Rejecting without explaining.
- Reminding those who already sent.

**FR**

- Refuser sans expliquer.
- Relancer ceux qui ont déjà envoyé.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** A rejection message quoting the row saves a round trip.
>
> **FR.** Un message de refus qui cite la ligne évite un aller-retour.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XPB-005](GR-XPB-005.md) · Automate the consolidation of 100 files · Automatiser la consolidation de 100 fichiers
- [GR-AUT-009](../../17-Automation/prompts/GR-AUT-009.md) · Map a reporting process to automate · Cartographier un processus de reporting à automatiser
- [GR-PQ-002](../../05-Power-Query/prompts/GR-PQ-002.md) · Consolidate a folder of inconsistent Excel files · Consolider un dossier de fichiers Excel hétérogènes

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
