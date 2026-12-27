# GR-PAU-003 · Process files dropped in a folder

### Traiter les fichiers déposés dans un dossier

[Power Automate](../README.md) · [Power Automate](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PAU-003)

| Field | Value |
|---|---|
| **ID** | GR-PAU-003 |
| **CATEGORY** | Power Automate · Design flows |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Microsoft Copilot, Copilot Studio |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Digital transformation, Microsoft 365 user, Developer |

## OBJECTIVE · OBJECTIF

**EN.** Check, rename and file documents without losing any.

**FR.** Contrôler, renommer et classer des fichiers sans en perdre.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{EXPECTED_FILES}}` | Expected files | Fichiers attendus | 12 files, one per branch, on the 3rd · 12 fichiers, un par agence, le 3 du mois |
| `{{NAMING_RULES}}` | Naming rules | Règles de nommage | Sales_YYYY-MM_SITE.xlsx · Ventes_AAAA-MM_SITE.xlsx |
| `{{FOLDER_SOURCE}}` | Source folder | Dossier source | SharePoint, folder Sales/Inbox · SharePoint, dossier Ventes/Entrant |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a Power Automate flow designer who plans for failure.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Check, rename and file documents without losing any.

# Data supplied
- Expected files: {{EXPECTED_FILES}}
- Naming rules: {{NAMING_RULES}}
- Source folder: {{FOLDER_SOURCE}}

# Method
1. Check name, extension and size.
2. Copy, verify, then only move.
3. Isolate refused files with the reason.
4. Write one log line per file.

# Rules
- Describe trigger, conditions, errors and recovery.
- Put no secret or personal account in a flow.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Steps, rules, folders, log, tests.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es concepteur de flux Power Automate qui prévoit la panne.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Contrôler, renommer et classer des fichiers sans en perdre.

# Données fournies
- Fichiers attendus : {{EXPECTED_FILES}}
- Règles de nommage : {{NAMING_RULES}}
- Dossier source : {{FOLDER_SOURCE}}

# Méthode
1. Contrôle nom, extension et taille.
2. Copie, vérifie, puis seulement déplace.
3. Isole les fichiers refusés avec la raison.
4. Écris une ligne de journal par fichier.

# Règles
- Décris déclencheur, conditions, erreurs et reprise.
- N'inscris aucun secret ni compte personnel dans un flux.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Étapes, règles, dossiers, journal, tests.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Steps, rules, folders, log, tests.

**FR.** Étapes, règles, dossiers, journal, tests.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `Sales_2025-03_TUN.xlsx` accepted. `march sales (2).xlsx` moved to "To fix".

**FR.** `Ventes_2025-03_TUN.xlsx` accepté. `ventes mars (2).xlsx` placé dans « À corriger ».

## VALIDATION · VALIDATION

**EN.** Received = filed + refused, every day.

**FR.** Reçus = classés + refusés, chaque jour.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Overwriting a file of the same name.
- Starting before the upload is finished.

**FR**

- Écraser un fichier du même nom.
- Lancer le traitement avant la fin de l'envoi.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Never delete in the flow. Move, then clean up by hand monthly.
>
> **FR.** Ne supprimez jamais dans le flux. Déplacez, puis nettoyez à la main chaque mois.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PQ-002](../../05-Power-Query/prompts/GR-PQ-002.md) · Consolidate a folder of inconsistent Excel files · Consolider un dossier de fichiers Excel hétérogènes
- [GR-AUT-010](../../17-Automation/prompts/GR-AUT-010.md) · Write a Python script to process files · Écrire un script Python pour traiter des fichiers
- [GR-AUT-007](../../17-Automation/prompts/GR-AUT-007.md) · Automate report generation per customer · Automatiser la génération de rapports par client

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
