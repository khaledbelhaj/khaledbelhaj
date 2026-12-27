# GR-XLS-070 · Explain a long formula

### Expliquer une formule longue

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-070)

| Field | Value |
|---|---|
| **ID** | GR-XLS-070 |
| **CATEGORY** | Excel · Audit and reliability |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 4 min |
| **FOR** | Microsoft 365 user, Data analyst, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Understand an inherited formula before changing it.

**FR.** Comprendre une formule héritée avant de la modifier.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{EXCEL_FORMULA}}` | Excel formula | Formule Excel | =SUMIFS(D:D,B:B,"South") · =SUMIFS(D:D,B:B,"Sud") |
| `{{SAMPLE_ROWS}}` | Sample rows | Lignes d'exemple | Paste 5 to 10 fictitious rows · Coller 5 à 10 lignes fictives |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Understand an inherited formula before changing it.

# Data supplied
- Excel formula: {{EXCEL_FORMULA}}
- Sample rows: {{SAMPLE_ROWS}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Give the purpose of {{EXCEL_FORMULA}} in one sentence.
2. Explain from the inside out.
3. Run the calculation on one row of {{SAMPLE_ROWS}}.
4. Flag cases that give a wrong result without a visible error.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Sentence, steps, worked calculation, dangerous cases.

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
Comprendre une formule héritée avant de la modifier.

# Données fournies
- Formule Excel : {{EXCEL_FORMULA}}
- Lignes d'exemple : {{SAMPLE_ROWS}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Donne le but de {{EXCEL_FORMULA}} en une phrase.
2. Explique de l'intérieur vers l'extérieur.
3. Déroule le calcul sur une ligne de {{SAMPLE_ROWS}}.
4. Signale les cas qui donneraient un faux résultat sans erreur visible.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Phrase, étapes, calcul déroulé, cas dangereux.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Sentence, steps, worked calculation, dangerous cases.

**FR.** Phrase, étapes, calcul déroulé, cas dangereux.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `=VLOOKUP(A2,B:E,3,TRUE)`: TRUE looks for an approximate value. On an unsorted list the result is wrong and silent.

**FR.** `=RECHERCHEV(A2;B:E;3;VRAI)` : VRAI cherche une valeur approchante. Sur une liste non triée, le résultat est faux et silencieux.

## VALIDATION · VALIDATION

**EN.** Use "Evaluate Formula" and compare each step.

**FR.** Utilisez « Évaluer la formule » et comparez chaque étape.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Changing it before having a reference result.
- Trusting the explanation without testing it.

**FR**

- Modifier avant d'avoir un résultat de référence.
- Se fier à l'explication sans la tester.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| VLOOKUP | RECHERCHEV | Excel 2016 or earlier | Available · Disponible |

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** No error is not proof. It is often the real danger.
>
> **FR.** L'absence d'erreur n'est pas une preuve. C'est souvent le vrai danger.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PQ-015](../../05-Power-Query/prompts/GR-PQ-015.md) · Explain an inherited M query · Expliquer une requête M héritée
- [GR-SQL-006](../../07-SQL/prompts/GR-SQL-006.md) · Explain a complex SQL query · Expliquer une requête SQL complexe
- [GR-GEN-001](../../01-General-AI/prompts/GR-GEN-001.md) · Summarise a long report for a decision · Résumer un long rapport pour une décision

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
