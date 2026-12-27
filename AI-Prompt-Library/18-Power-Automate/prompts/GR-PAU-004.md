# GR-PAU-004 · Write Power Automate expressions

### Écrire des expressions Power Automate

[Power Automate](../README.md) · [Power Automate](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PAU-004)

| Field | Value |
|---|---|
| **ID** | GR-PAU-004 |
| **CATEGORY** | Power Automate · Design flows |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Microsoft Copilot, Copilot Studio |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Digital transformation, Microsoft 365 user, Developer |

## OBJECTIVE · OBJECTIF

**EN.** Get an accurate expression handling blanks and time zone.

**FR.** Obtenir une expression exacte avec gestion du vide et du fuseau horaire.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{BUSINESS_REQUEST}}` | Business request | Demande métier | Sales by region, returns deducted, year 2025 · Ventes par région, retours déduits, année 2025 |
| `{{SAMPLE_ROWS}}` | Sample rows | Lignes d'exemple | Paste 5 to 10 fictitious rows · Coller 5 à 10 lignes fictives |
| `{{SOURCE_LOCALE}}` | Source locale | Paramètres régionaux | fr-FR, decimal comma · fr-FR, virgule décimale |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a Power Automate flow designer who plans for failure.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Get an accurate expression handling blanks and time zone.

# Data supplied
- Business request: {{BUSINESS_REQUEST}}
- Sample rows: {{SAMPLE_ROWS}}
- Source locale: {{SOURCE_LOCALE}}

# Method
1. Describe the real input, type and blank cases.
2. Write the expression and explain it from the inside out.
3. Handle null, empty text and time zone.
4. Give three tests with expected result.

# Rules
- Describe trigger, conditions, errors and recovery.
- Put no secret or personal account in a flow.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Expression, explanation, tests, readable two-step variant.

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
Obtenir une expression exacte avec gestion du vide et du fuseau horaire.

# Données fournies
- Demande métier : {{BUSINESS_REQUEST}}
- Lignes d'exemple : {{SAMPLE_ROWS}}
- Paramètres régionaux : {{SOURCE_LOCALE}}

# Méthode
1. Décris l'entrée réelle, son type et ses cas vides.
2. Écris l'expression et explique-la de l'intérieur vers l'extérieur.
3. Traite valeur nulle, texte vide et fuseau.
4. Donne trois tests avec résultat attendu.

# Règles
- Décris déclencheur, conditions, erreurs et reprise.
- N'inscris aucun secret ni compte personnel dans un flux.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Expression, explication, tests, variante lisible en deux étapes.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Expression, explanation, tests, readable two-step variant.

**FR.** Expression, explication, tests, variante lisible en deux étapes.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `formatDateTime(convertTimeZone(utcNow(),'UTC','W. Central Africa Standard Time'),'yyyy-MM-dd')` gives the date in Tunis.

**FR.** `formatDateTime(convertTimeZone(utcNow(),'UTC','W. Central Africa Standard Time'),'yyyy-MM-dd')` donne la date de Tunis.

## VALIDATION · VALIDATION

**EN.** Test at 11:30 pm: is the date the right day?

**FR.** Testez à 23 h 30 : la date est-elle celle du bon jour ?

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Forgetting that default time is UTC.
- Writing an unreadable 400-character expression.

**FR**

- Oublier que l'heure par défaut est en temps universel.
- Écrire une expression de 400 caractères illisible.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Split into two "Compose" actions. You will see the intermediate values.
>
> **FR.** Coupez en deux actions « Composer ». Vous verrez les valeurs intermédiaires.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PAU-001](GR-PAU-001.md) · Describe a Power Automate flow before building it · Décrire un flux Power Automate avant de le créer
- [GR-AUT-009](../../17-Automation/prompts/GR-AUT-009.md) · Map a reporting process to automate · Cartographier un processus de reporting à automatiser
- [GR-DAX-001](../../06-DAX/prompts/GR-DAX-001.md) · Write a DAX measure together with its tests · Écrire une mesure DAX accompagnée de ses tests

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
