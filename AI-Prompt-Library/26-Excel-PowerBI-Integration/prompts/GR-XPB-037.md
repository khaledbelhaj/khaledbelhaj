# GR-XPB-037 · Align formats between Excel and Power BI

### Harmoniser les formats entre Excel et Power BI

[Excel + Power BI](../README.md) · [Excel + Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XPB-037)

| Field | Value |
|---|---|
| **ID** | GR-XPB-037 |
| **CATEGORY** | Excel + Power BI · Control and reliability |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Power BI consultant, Data analyst, Management controller, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Avoid gaps caused by dates, decimals, rounding and labels.

**FR.** Éviter les écarts dus aux dates, décimales, arrondis et libellés.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{SAMPLE_ROWS}}` | Sample rows | Lignes d'exemple | Paste 5 to 10 fictitious rows · Coller 5 à 10 lignes fictives |
| `{{SOURCE_LOCALE}}` | Source locale | Paramètres régionaux | fr-FR, decimal comma · fr-FR, virgule décimale |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a consultant skilled in moving from Excel to Power BI and reconciling figures.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Avoid gaps caused by dates, decimals, rounding and labels.

# Data supplied
- Sample rows: {{SAMPLE_ROWS}}
- Source locale: {{SOURCE_LOCALE}}

# Method
1. List date, number, percentage and code formats.
2. Set the exact type in Power Query using {{SOURCE_LOCALE}}.
3. Choose where to round.
4. Write the display format list.

# Rules
- State for each step whether it happens in Excel, Power Query, Power BI Desktop or the service.
- Plan a numeric reconciliation between Excel and Power BI.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of field, type, culture, display format, rounding.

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
Éviter les écarts dus aux dates, décimales, arrondis et libellés.

# Données fournies
- Lignes d'exemple : {{SAMPLE_ROWS}}
- Paramètres régionaux : {{SOURCE_LOCALE}}

# Méthode
1. Relève formats de date, nombre, pourcentage et code.
2. Fixe le type exact dans Power Query, avec {{SOURCE_LOCALE}}.
3. Choisis où arrondir.
4. Écris la liste des formats d'affichage.

# Règles
- Précise pour chaque étape si elle se fait dans Excel, Power Query, Power BI Desktop ou le service.
- Prévois un rapprochement chiffré entre Excel et Power BI.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau champ, type, culture, format affiché, arrondi.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of field, type, culture, display format, rounding.

**FR.** Tableau champ, type, culture, format affiché, arrondi.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "01234" loaded as a number becomes 1234: the relationship fails. Text type required.

**FR.** « 01234 » chargé en nombre devient 1234 : la relation échoue. Type texte obligatoire.

## VALIDATION · VALIDATION

**EN.** Compare ten raw values on both sides.

**FR.** Comparez dix valeurs brutes des deux côtés.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Rounding in Power Query then summing.
- Letting automatic detection decide on codes.

**FR**

- Arrondir dans Power Query puis additionner.
- Laisser la détection automatique décider des codes.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** A code you never calculate with is text, even if it contains only digits.
>
> **FR.** Un code qui ne se calcule pas est un texte, même s'il ne contient que des chiffres.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-021](../../04-Excel/prompts/GR-XLS-021.md) · Convert numbers and dates stored as text · Convertir des nombres et dates stockés en texte
- [GR-XLS-081](../../04-Excel/prompts/GR-XLS-081.md) · Format a table for management · Mettre en forme un tableau pour la direction
- [GR-DAX-018](../../06-DAX/prompts/GR-DAX-018.md) · Use field parameters · Exploiter les paramètres de champs

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
