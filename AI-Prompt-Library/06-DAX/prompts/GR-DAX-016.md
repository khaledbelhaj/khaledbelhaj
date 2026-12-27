# GR-DAX-016 · Make titles and measures dynamic

### Rendre les titres et mesures dynamiques

[DAX](../README.md) · [DAX](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-DAX-016)

| Field | Value |
|---|---|
| **ID** | GR-DAX-016 |
| **CATEGORY** | DAX · Intelligent DAX |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Power BI |
| **ESTIMATED TIME** | 5 min |
| **FOR** | Power BI consultant, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Create titles that state the conclusion and follow the filters.

**FR.** Créer des titres qui annoncent la conclusion et suivent les filtres.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{BASE_MEASURE}}` | Base measure | Mesure de base | [Net Sales] · [Net Sales] |
| `{{REPORT_LANGUAGE}}` | Report language | Langue du rapport | English · Français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a DAX expert who reasons in filter context before writing code.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Create titles that state the conclusion and follow the filters.

# Data supplied
- Base measure: {{BASE_MEASURE}}
- Report language: {{REPORT_LANGUAGE}}

# Method
1. Write a title measure naming the period, direction and size of the change in {{BASE_MEASURE}}.
2. Handle no selection and no data.
3. Format numbers for {{REPORT_LANGUAGE}}.

# Rules
- Prefix columns with their table and leave measures unprefixed.
- Use variables and DIVIDE, and explain behaviour at total level.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Title measure, three sample renderings, visual setting.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es expert DAX qui raisonne en contexte de filtre avant d'écrire du code.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Créer des titres qui annoncent la conclusion et suivent les filtres.

# Données fournies
- Mesure de base : {{BASE_MEASURE}}
- Langue du rapport : {{REPORT_LANGUAGE}}

# Méthode
1. Écris une mesure de titre qui cite la période, le sens et l'ampleur de la variation de {{BASE_MEASURE}}.
2. Prévois le cas sans sélection et le cas sans données.
3. Formate les nombres pour {{REPORT_LANGUAGE}}.

# Règles
- Préfixe les colonnes par leur table et laisse les mesures sans préfixe.
- Utilise des variables et DIVIDE, et explique le comportement au niveau du total.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Mesure de titre, trois rendus d'exemple, réglage du visuel.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Title measure, three sample renderings, visual setting.

**FR.** Mesure de titre, trois rendus d'exemple, réglage du visuel.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `Title = "Sales " & IF([Var %] >= 0, "up ", "down ") & FORMAT(ABS([Var %]), "0.0%")`

**FR.** `Title = "Ventes " & IF([Var %] >= 0, "en hausse de ", "en baisse de ") & FORMAT(ABS([Var %]), "0.0 %")`

## VALIDATION · VALIDATION

**EN.** Filter on a month without data: the title must still be a correct sentence.

**FR.** Filtrez sur un mois sans données : le titre doit rester une phrase correcte.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Showing "up -3%".
- Using FORMAT in a measure meant for a chart: it becomes text.

**FR**

- Afficher « en hausse de -3 % ».
- Utiliser FORMAT dans une mesure destinée à un graphique : elle devient du texte.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** A good title reads without the chart. Test it over the phone.
>
> **FR.** Un bon titre se lit sans le graphique. Testez-le au téléphone.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-VIZ-018](../../20-Data-Visualization/prompts/GR-VIZ-018.md) · Write a report's microcopy · Rédiger les textes d'un rapport
- [GR-VIZ-012](../../20-Data-Visualization/prompts/GR-VIZ-012.md) · Rewrite descriptive titles as conclusions · Réécrire des titres descriptifs en titres de conclusion
- [GR-XLS-086](../../04-Excel/prompts/GR-XLS-086.md) · Create Excel charts that update themselves · Créer des graphiques Excel qui se mettent à jour

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
