# GR-PBI-019 · Interpret a Performance Analyzer export

### Interpréter un export de l'Analyseur de performances

[Power BI](../README.md) · [Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PBI-019)

| Field | Value |
|---|---|
| **ID** | GR-PBI-019 |
| **CATEGORY** | Power BI · Audit and performance |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Power BI consultant, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Know where a page's time goes: DAX query, display or waiting.

**FR.** Savoir où part le temps d'une page : requête DAX, affichage ou attente.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{PERFORMANCE_EXPORT}}` | Performance export | Export de l'analyseur | Sales visual: DAX 1,840 ms, render 210 ms · Visuel ventes : DAX 1 840 ms, rendu 210 ms |
| `{{VISUAL_LIST}}` | Visual list | Liste des visuels | 4 cards, 1 line chart, 1 matrix · 4 cartes, 1 courbe, 1 matrice |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a senior Power BI consultant who looks at the model before the visuals.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Know where a page's time goes: DAX query, display or waiting.

# Data supplied
- Performance export: {{PERFORMANCE_EXPORT}}
- Visual list: {{VISUAL_LIST}}

# Method
1. Rank visuals in {{PERFORMANCE_EXPORT}} by total time.
2. Separate DAX query, visual display and "other".
3. Explain what a high "other" time means.
4. Match each slow visual in {{VISUAL_LIST}} with an action.

# Rules
- Name tables, columns and measures exactly as supplied.
- Separate what belongs in the source, Power Query, the model, DAX or the visual.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of visual, three timings, likely cause, action.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es consultant Power BI senior, attentif au modèle avant les visuels.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Savoir où part le temps d'une page : requête DAX, affichage ou attente.

# Données fournies
- Export de l'analyseur : {{PERFORMANCE_EXPORT}}
- Liste des visuels : {{VISUAL_LIST}}

# Méthode
1. Classe les visuels de {{PERFORMANCE_EXPORT}} par durée totale.
2. Sépare requête DAX, affichage du visuel et « autre ».
3. Explique ce que signifie un temps « autre » élevé.
4. Associe chaque visuel lent de {{VISUAL_LIST}} à une action.

# Règles
- Nomme tables, colonnes et mesures exactement comme dans les données fournies.
- Distingue ce qui se règle dans la source, Power Query, le modèle, DAX ou le visuel.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau visuel, trois temps, cause probable, action.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of visual, three timings, likely cause, action.

**FR.** Tableau visuel, trois temps, cause probable, action.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Matrix: DAX 4,200 ms, display 300 ms: work on the measure. Map: DAX 40 ms, "other" 3,900 ms: it is waiting for other visuals.

**FR.** Matrice : DAX 4 200 ms, affichage 300 ms : travailler la mesure. Carte : DAX 40 ms, « autre » 3 900 ms : elle attend les autres visuels.

## VALIDATION · VALIDATION

**EN.** Measure again from a blank page with a cleared cache.

**FR.** Refaites la mesure sur une page vide puis une nouvelle fois, cache vidé.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Optimising the DAX of a visual that is only waiting its turn.
- Comparing a first load with a second one.

**FR**

- Optimiser le DAX d'un visuel qui attend seulement son tour.
- Comparer un premier et un second chargement.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** "Other" time is not fixed in DAX but by removing visuals.
>
> **FR.** Le temps « autre » ne se corrige pas en DAX, mais en retirant des visuels.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-DAX-004](../../06-DAX/prompts/GR-DAX-004.md) · Speed up a slow DAX measure · Optimiser une mesure DAX lente
- [GR-EXE-004](../../25-Executive-Management/prompts/GR-EXE-004.md) · Analyse monthly performance · Analyser une performance mensuelle
- [GR-XPB-023](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-023.md) · Export properly from Power BI to Excel · Exporter proprement de Power BI vers Excel

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
