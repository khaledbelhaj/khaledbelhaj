# GR-PQ-002 · Consolidate a folder of inconsistent Excel files

### Consolider un dossier de fichiers Excel hétérogènes

[Power Query](../README.md) · [Power Query](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PQ-002)

| Field | Value |
|---|---|
| **ID** | GR-PQ-002 |
| **CATEGORY** | Power Query · Power Query |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 10 min |
| **FOR** | Power BI consultant, Data analyst, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Combine monthly files whose columns or sheets vary.

**FR.** Combiner des fichiers mensuels dont les colonnes ou les feuilles varient.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{FOLDER_SOURCE}}` | Source folder | Dossier source | SharePoint, folder Sales/Inbox · SharePoint, dossier Ventes/Entrant |
| `{{FILE_VARIATIONS}}` | File variations | Variantes de fichiers | Two branches add a "Note" column · Deux agences ajoutent une colonne « Note » |
| `{{TARGET_SCHEMA}}` | Target schema | Schéma cible | Date, Customer, Amount · Date, Client, Montant |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a Power Query specialist who writes clear, robust M code.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Combine monthly files whose columns or sheets vary.

# Data supplied
- Source folder: {{FOLDER_SOURCE}}
- File variations: {{FILE_VARIATIONS}}
- Target schema: {{TARGET_SCHEMA}}

# Method
1. Filter the useful files in {{FOLDER_SOURCE}} and exclude temporary and hidden ones.
2. Write a function that brings one file to {{TARGET_SCHEMA}} despite {{FILE_VARIATIONS}}.
3. Apply it and keep the file name in a column.
4. Produce a second query listing rejected files with the reason.

# Rules
- Give the full M code with explicit step names.
- State whether query folding is kept and how to verify it.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
M function, main query, rejects query, instructions.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es spécialiste Power Query qui écrit un code M clair et robuste.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Combiner des fichiers mensuels dont les colonnes ou les feuilles varient.

# Données fournies
- Dossier source : {{FOLDER_SOURCE}}
- Variantes de fichiers : {{FILE_VARIATIONS}}
- Schéma cible : {{TARGET_SCHEMA}}

# Méthode
1. Filtre les fichiers utiles de {{FOLDER_SOURCE}} et écarte temporaires et masqués.
2. Écris une fonction qui met un fichier au format {{TARGET_SCHEMA}} malgré {{FILE_VARIATIONS}}.
3. Applique-la et conserve le nom du fichier dans une colonne.
4. Produis une seconde requête listant les fichiers rejetés et la raison.

# Règles
- Donne le code M complet, avec des noms d'étapes explicites.
- Précise si le repli de requête est conservé et comment le vérifier.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Fonction M, requête principale, requête de rejets, mode d'emploi.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** M function, main query, rejects query, instructions.

**FR.** Fonction M, requête principale, requête de rejets, mode d'emploi.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** 12 files: 11 loaded, "march_v2.xlsx" rejected because sheet "Data" is missing.

**FR.** 12 fichiers : 11 chargés, « mars_v2.xlsx » rejeté car la feuille « Data » est absente.

## VALIDATION · VALIDATION

**EN.** Loaded files plus rejected files must equal the files in the folder.

**FR.** Le nombre de fichiers chargés plus rejetés doit égaler le nombre de fichiers du dossier.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Assuming the first file represents the others.
- Silently ignoring errors.

**FR**

- Supposer que le premier fichier représente les autres.
- Ignorer les erreurs en silence.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** The rejects query is worth more than the consolidation: it stops you publishing an incomplete month.
>
> **FR.** La requête des rejets vaut plus que la consolidation : elle évite de publier un mois incomplet.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PAU-003](../../18-Power-Automate/prompts/GR-PAU-003.md) · Process files dropped in a folder · Traiter les fichiers déposés dans un dossier
- [GR-XLS-044](../../04-Excel/prompts/GR-XLS-044.md) · Consolidate budgets from several departments · Consolider les budgets de plusieurs services
- [GR-XPB-005](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-005.md) · Automate the consolidation of 100 files · Automatiser la consolidation de 100 fichiers

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
