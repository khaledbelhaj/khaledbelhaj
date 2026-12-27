# GR-AUT-008 · Document and secure existing macros

### Documenter et sécuriser des macros existantes

[Excel Automation](../README.md) · [Automatisation Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-AUT-008)

| Field | Value |
|---|---|
| **ID** | GR-AUT-008 |
| **CATEGORY** | Excel Automation · VBA and Office Scripts |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Microsoft 365 user, Developer, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** List a workbook's macros, their role and their dangers.

**FR.** Recenser les macros d'un classeur, leur rôle et leurs dangers.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{VBA_CODE}}` | VBA code | Code VBA | Sub Import() ... End Sub · Sub Import() ... End Sub |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a careful office developer who tests on a copy.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
List a workbook's macros, their role and their dangers.

# Data supplied
- VBA code: {{VBA_CODE}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. List the procedures in {{VBA_CODE}}.
2. Flag file deletion, Shell calls, plain-text passwords and network access.
3. Rank by risk.
4. Write the comment header for each procedure.

# Rules
- Compare a no-code solution before suggesting a macro.
- Plan backup, error message and rollback.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Inventory, alerts, comment headers, actions.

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
Recenser les macros d'un classeur, leur rôle et leurs dangers.

# Données fournies
- Code VBA : {{VBA_CODE}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Dresse l'inventaire des procédures de {{VBA_CODE}}.
2. Signale suppression de fichiers, appels Shell, mots de passe en clair, accès réseau.
3. Classe par risque.
4. Rédige l'en-tête de commentaire de chaque procédure.

# Règles
- Compare une solution sans code avant de proposer une macro.
- Prévois sauvegarde, message d'erreur et retour en arrière.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Inventaire, alertes, en-têtes de commentaire, actions.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Inventory, alerts, comment headers, actions.

**FR.** Inventaire, alertes, en-têtes de commentaire, actions.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `Kill "C:\Export\*.*"`: deletes the whole folder without confirmation. High risk.

**FR.** `Kill "C:\Export\*.*"` : supprime tout le dossier sans confirmation. Risque élevé.

## VALIDATION · VALIDATION

**EN.** Search for Kill, Shell, CreateObject and Password yourself.

**FR.** Cherchez vous-même Kill, Shell, CreateObject et Password.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Enabling macros in an unknown file to read them.
- Pasting code containing a password into an AI.

**FR**

- Activer les macros d'un fichier inconnu pour les lire.
- Coller un code contenant un mot de passe dans une IA.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Replace passwords with "***" before asking for the analysis.
>
> **FR.** Remplacez les mots de passe par « *** » avant de demander l'analyse.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-015](../../04-Excel/prompts/GR-XLS-015.md) · Build running totals and ranks without macros · Construire un cumul et un rang sans macro
- [GR-XLS-073](../../04-Excel/prompts/GR-XLS-073.md) · Document a workbook for a successor · Documenter un classeur pour un successeur
- [GR-XPB-045](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-045.md) · Write one comment for a report and a workbook · Écrire le commentaire commun d'un rapport et d'un classeur

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
