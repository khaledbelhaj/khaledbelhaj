# GR-AUT-010 · Write a Python script to process files

### Écrire un script Python pour traiter des fichiers

[Excel Automation](../README.md) · [Automatisation Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-AUT-010)

| Field | Value |
|---|---|
| **ID** | GR-AUT-010 |
| **CATEGORY** | Excel Automation · Reporting processes |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Developer, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Get a short, safe script that processes a batch of files.

**FR.** Obtenir un script court et sûr qui traite un lot de fichiers.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{FOLDER_SOURCE}}` | Source folder | Dossier source | SharePoint, folder Sales/Inbox · SharePoint, dossier Ventes/Entrant |
| `{{TARGET_SCHEMA}}` | Target schema | Schéma cible | Date, Customer, Amount · Date, Client, Montant |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a careful office developer who tests on a copy.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Get a short, safe script that processes a batch of files.

# Data supplied
- Source folder: {{FOLDER_SOURCE}}
- Target schema: {{TARGET_SCHEMA}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. State inputs, outputs and error cases.
2. Write the script: read, check, transform to {{TARGET_SCHEMA}}, log.
3. Add a dry-run mode that writes nothing.
4. Give the command and a tiny test set.

# Rules
- Always write to a new folder, never over the source.
- Compare a no-code solution before suggesting a macro.
- Plan backup, error message and rollback.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Script, command, sample log, test.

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
Obtenir un script court et sûr qui traite un lot de fichiers.

# Données fournies
- Dossier source : {{FOLDER_SOURCE}}
- Schéma cible : {{TARGET_SCHEMA}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Précise entrées, sorties et cas d'erreur.
2. Écris le script : lecture, contrôle, transformation vers {{TARGET_SCHEMA}}, journal.
3. Ajoute un mode essai qui n'écrit rien.
4. Donne la commande et un jeu de test minuscule.

# Règles
- Écris toujours dans un nouveau dossier, jamais par-dessus la source.
- Compare une solution sans code avant de proposer une macro.
- Prévois sauvegarde, message d'erreur et retour en arrière.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Script, commande, exemple de journal, test.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Script, command, sample log, test.

**FR.** Script, commande, exemple de journal, test.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `python consolidate.py --input ./2025 --output ./out --dry-run` prints "12 files, 11 valid, 1 rejected".

**FR.** `python consolidate.py --input ./2025 --output ./out --dry-run` affiche « 12 fichiers, 11 valides, 1 rejeté ».

## VALIDATION · VALIDATION

**EN.** Rows read = rows written + rows rejected.

**FR.** Nombre de lignes lues = lignes écrites + lignes rejetées.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Installing libraries without checking their names.
- Running without a dry run.

**FR**

- Installer des bibliothèques sans vérifier leur nom.
- Lancer sans mode essai.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** An AI can invent a library name. Check it on PyPI before installing.
>
> **FR.** Une IA peut inventer un nom de bibliothèque. Vérifiez-le sur PyPI avant d'installer.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-ADV-005](../../27-Advanced-Use-Cases/prompts/GR-ADV-005.md) · Write a reproducible Python analysis script · Écrire un script Python reproductible d'analyse
- [GR-PAU-003](../../18-Power-Automate/prompts/GR-PAU-003.md) · Process files dropped in a folder · Traiter les fichiers déposés dans un dossier
- [GR-XPB-035](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-035.md) · Version files and rules · Versionner les fichiers et les règles

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
