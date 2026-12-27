# GR-XLS-074 · Protect a shared workbook

### Protéger un classeur partagé

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-074)

| Field | Value |
|---|---|
| **ID** | GR-XLS-074 |
| **CATEGORY** | Excel · Audit and reliability |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Microsoft 365 user, Data analyst, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Limit accidental changes without giving a false sense of security.

**FR.** Limiter les modifications accidentelles sans donner une fausse impression de sécurité.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{WORKBOOK_DESCRIPTION}}` | Workbook description | Description du classeur | 14 sheets, annual budget, 3 authors · 14 feuilles, budget annuel, 3 auteurs |
| `{{USER_PROFILES}}` | User profiles | Profils d'utilisateurs | Reader, analyst, administrator · Lecteur, analyste, administrateur |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Limit accidental changes without giving a false sense of security.

# Data supplied
- Workbook description: {{WORKBOOK_DESCRIPTION}}
- User profiles: {{USER_PROFILES}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Separate input areas, calculations and sensitive data.
2. Choose locking, file permissions or separate files according to {{USER_PROFILES}}.
3. Explain what a sheet password really protects.
4. Give the procedure and the test.

# Rules
- Sheet protection prevents mistakes, it does not guarantee confidentiality.
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of area, risk, protection, limit; steps.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es expert Excel qui livre des formules testées et lisibles.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Limiter les modifications accidentelles sans donner une fausse impression de sécurité.

# Données fournies
- Description du classeur : {{WORKBOOK_DESCRIPTION}}
- Profils d'utilisateurs : {{USER_PROFILES}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Sépare zones de saisie, calculs et données sensibles.
2. Choisis verrouillage, droits du fichier ou séparation des fichiers selon {{USER_PROFILES}}.
3. Explique ce que protège vraiment un mot de passe de feuille.
4. Donne la procédure et le test.

# Règles
- La protection de feuille évite les erreurs, elle ne garantit pas la confidentialité.
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau zone, risque, protection, limite ; étapes.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of area, risk, protection, limit; steps.

**FR.** Tableau zone, risque, protection, limite ; étapes.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Salaries on a hidden sheet: move them to a restricted file. Hiding is not protecting.

**FR.** Salaires dans une feuille masquée : à déplacer dans un fichier à accès restreint. Masquer n'est pas protéger.

## VALIDATION · VALIDATION

**EN.** Open the file with a standard user account.

**FR.** Ouvrez le fichier avec un compte d'utilisateur simple.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Sending the password in the same message.
- Locking input cells as well.

**FR**

- Envoyer le mot de passe dans le même message.
- Verrouiller aussi les cellules de saisie.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** If data must not be seen, it must not be in the file.
>
> **FR.** Si la donnée ne doit pas être vue, elle ne doit pas être dans le fichier.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PBI-022](../../03-Power-BI/prompts/GR-PBI-022.md) · Hide sensitive columns with OLS · Masquer des colonnes sensibles avec l'OLS
- [GR-PBI-021](../../03-Power-BI/prompts/GR-PBI-021.md) · Design and test row-level security · Concevoir et tester la sécurité au niveau des lignes
- [GR-ENG-015](../../02-Prompt-Engineering/prompts/GR-ENG-015.md) · Protect a prompt against hidden instructions · Protéger un prompt contre les instructions cachées

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
