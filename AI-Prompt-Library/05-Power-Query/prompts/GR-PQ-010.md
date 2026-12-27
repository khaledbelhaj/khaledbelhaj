# GR-PQ-010 · Generate a full dynamic calendar

### Générer un calendrier dynamique complet

[Power Query](../README.md) · [Power Query](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PQ-010)

| Field | Value |
|---|---|
| **ID** | GR-PQ-010 |
| **CATEGORY** | Power Query · Power Query |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Power BI consultant, Data analyst, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Produce a gap-free date table with fiscal year and bilingual labels.

**FR.** Produire une table de dates sans trou, avec exercice fiscal et libellés bilingues.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{DATE_RANGE}}` | Period | Période | 1 January to 31 December 2025 · 1er janvier au 31 décembre 2025 |
| `{{FISCAL_YEAR_END}}` | Fiscal year end | Fin d'exercice | 30 June · 30 juin |
| `{{REPORT_LANGUAGE}}` | Report language | Langue du rapport | English · Français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a Power Query specialist who writes clear, robust M code.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Produce a gap-free date table with fiscal year and bilingual labels.

# Data supplied
- Period: {{DATE_RANGE}}
- Fiscal year end: {{FISCAL_YEAR_END}}
- Report language: {{REPORT_LANGUAGE}}

# Method
1. Compute start and end from {{DATE_RANGE}}, extended to full years.
2. Add year, quarter, month, ISO week and sort keys.
3. Add the fiscal year from {{FISCAL_YEAR_END}}.
4. Write labels in {{REPORT_LANGUAGE}}.

# Rules
- Give the full M code with explicit step names.
- State whether query folding is kept and how to verify it.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Full M code, column list, "date table" setting.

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
Produire une table de dates sans trou, avec exercice fiscal et libellés bilingues.

# Données fournies
- Période : {{DATE_RANGE}}
- Fin d'exercice : {{FISCAL_YEAR_END}}
- Langue du rapport : {{REPORT_LANGUAGE}}

# Méthode
1. Calcule début et fin depuis {{DATE_RANGE}}, étendus à des années entières.
2. Ajoute année, trimestre, mois, semaine ISO et clés de tri.
3. Ajoute l'exercice selon {{FISCAL_YEAR_END}}.
4. Écris les libellés en {{REPORT_LANGUAGE}}.

# Règles
- Donne le code M complet, avec des noms d'étapes explicites.
- Précise si le repli de requête est conservé et comment le vérifier.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Code M complet, liste des colonnes, réglage « table de dates ».

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Full M code, column list, "date table" setting.

**FR.** Code M complet, liste des colonnes, réglage « table de dates ».

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `List.Dates(#date(2024,1,1), Duration.Days(#date(2025,12,31) - #date(2024,1,1)) + 1, #duration(1,0,0,0))` gives 731 days, 2024 being a leap year.

**FR.** `List.Dates(#date(2024,1,1), Duration.Days(#date(2025,12,31) - #date(2024,1,1)) + 1, #duration(1,0,0,0))` donne 731 jours, 2024 étant bissextile.

## VALIDATION · VALIDATION

**EN.** Row count equals the number of days, with no duplicate.

**FR.** Nombre de lignes égal au nombre de jours, sans doublon.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Stopping at the last sale: yearly calculations get truncated.
- Sorting months alphabetically.

**FR**

- S'arrêter à la dernière vente : les calculs annuels sont tronqués.
- Trier les mois par ordre alphabétique.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Check week 1 in January: that is where home-made calendars go wrong.
>
> **FR.** Vérifiez la semaine 1 de janvier : c'est là que les calendriers maison se trompent.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-DAX-005](../../06-DAX/prompts/GR-DAX-005.md) · Build the full time intelligence set · Bâtir le jeu complet de Time Intelligence
- [GR-CTL-004](../../10-Management-Control/prompts/GR-CTL-004.md) · Update a year-end forecast · Mettre à jour une prévision de fin d'année
- [GR-XLS-016](../../04-Excel/prompts/GR-XLS-016.md) · Create an automatic calendar or schedule · Créer un calendrier ou planning automatique

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
