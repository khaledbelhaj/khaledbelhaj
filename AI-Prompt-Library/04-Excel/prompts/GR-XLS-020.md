# GR-XLS-020 · Set effective data validation

### Poser des validations de saisie efficaces

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-020)

| Field | Value |
|---|---|
| **ID** | GR-XLS-020 |
| **CATEGORY** | Excel · Data cleaning and control |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 5 min |
| **FOR** | Microsoft 365 user, Management controller, Accountant |

## OBJECTIVE · OBJECTIF

**EN.** Prevent entry errors instead of fixing them later.

**FR.** Empêcher les erreurs à la saisie au lieu de les corriger ensuite.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{INPUT_FIELDS}}` | Input fields | Champs de saisie | Date, amount, reason · Date, montant, motif |
| `{{BUSINESS_RULES}}` | Business rules | Règles métier | A return has a negative quantity · Un retour a une quantité négative |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Prevent entry errors instead of fixing them later.

# Data supplied
- Input fields: {{INPUT_FIELDS}}
- Business rules: {{BUSINESS_RULES}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. For each item in {{INPUT_FIELDS}}, choose list, range, date or formula.
2. Write the rule, help message and error message.
3. Create dependent lists if needed.
4. Flag what validation does not block.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of field, rule, help, error; formulas.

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
Empêcher les erreurs à la saisie au lieu de les corriger ensuite.

# Données fournies
- Champs de saisie : {{INPUT_FIELDS}}
- Règles métier : {{BUSINESS_RULES}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Pour chaque champ de {{INPUT_FIELDS}}, choisis liste, plage, date ou formule.
2. Écris la règle, le message d'aide et le message d'erreur.
3. Crée les listes dépendantes si nécessaire.
4. Signale ce que la validation ne bloque pas.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau champ, règle, aide, erreur ; formules.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of field, rule, help, error; formulas.

**FR.** Tableau champ, règle, aide, erreur ; formules.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Unique number: `=COUNTIF($A$2:$A$500,A2)=1`. Message: "This invoice already exists."

**FR.** Numéro unique : `=NB.SI($A$2:$A$500;A2)=1`. Message : « Cette facture existe déjà. »

## VALIDATION · VALIDATION

**EN.** Try pasting a wrong value: validation does not block it, a check must catch it.

**FR.** Essayez de coller une valeur fausse : la validation ne la bloque pas, un contrôle doit la voir.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Writing "Invalid value" without saying what to do.
- Believing that pasting is covered.

**FR**

- Écrire « Valeur incorrecte » sans dire quoi faire.
- Croire que le collage est protégé.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| COUNTIF | NB.SI | Excel 2016 or earlier | Available · Disponible |

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** A good error message gives a correct example.
>
> **FR.** Un bon message d'erreur donne un exemple correct.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-ADV-002](../../27-Advanced-Use-Cases/prompts/GR-ADV-002.md) · Extract structured data from invoices · Extraire des données structurées de factures
- [GR-PQ-003](../../05-Power-Query/prompts/GR-PQ-003.md) · Isolate row errors without blocking refresh · Isoler les erreurs de ligne sans bloquer l'actualisation
- [GR-AGT-025](../../16-AI-Agents/prompts/GR-AGT-025.md) · Write an agent's user guide · Écrire le guide d'utilisation d'un agent

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
