# GR-PBI-027 · Explain a gap between two reports

### Expliquer un écart entre deux rapports

[Power BI](../README.md) · [Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PBI-027)

| Field | Value |
|---|---|
| **ID** | GR-PBI-027 |
| **CATEGORY** | Power BI · Audit and performance |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Power BI consultant, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Find why two reports give two figures for the same KPI.

**FR.** Trouver pourquoi deux rapports donnent deux chiffres pour le même indicateur.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{FIGURE_A}}` | Figure A | Chiffre A | 3,213,201 (Excel) · 3 213 201 (Excel) |
| `{{FIGURE_B}}` | Figure B | Chiffre B | 3,208,524 (Power BI) · 3 208 524 (Power BI) |
| `{{REPORT_DESCRIPTION}}` | Report description | Description du rapport | Monthly sales tracking, 3 pages · Suivi mensuel des ventes, 3 pages |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a senior Power BI consultant who looks at the model before the visuals.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Find why two reports give two figures for the same KPI.

# Data supplied
- Figure A: {{FIGURE_A}}
- Figure B: {{FIGURE_B}}
- Report description: {{REPORT_DESCRIPTION}}

# Method
1. Align {{FIGURE_A}} and {{FIGURE_B}}: period, scope, currency, status, date used.
2. Rank possible causes by likelihood.
3. Suggest the split that isolates the gap in three steps.
4. Write the explanation for a non-technical reader.

# Rules
- Name tables, columns and measures exactly as supplied.
- Separate what belongs in the source, Power Query, the model, DAX or the visual.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Comparison table, isolation method, final message.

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
Trouver pourquoi deux rapports donnent deux chiffres pour le même indicateur.

# Données fournies
- Chiffre A : {{FIGURE_A}}
- Chiffre B : {{FIGURE_B}}
- Description du rapport : {{REPORT_DESCRIPTION}}

# Méthode
1. Aligne {{FIGURE_A}} et {{FIGURE_B}} : période, périmètre, devise, statut, date utilisée.
2. Classe les causes possibles par probabilité.
3. Propose le découpage qui isole l'écart en trois étapes.
4. Rédige l'explication pour un non-technicien.

# Règles
- Nomme tables, colonnes et mesures exactement comme dans les données fournies.
- Distingue ce qui se règle dans la source, Power Query, le modèle, DAX ou le visuel.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau de comparaison, méthode d'isolement, message final.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Comparison table, isolation method, final message.

**FR.** Tableau de comparaison, méthode d'isolement, message final.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Gap of 23,016: 12 orders counted twice in the first report.

**FR.** Écart de 23 016 : 12 commandes comptées deux fois dans le premier rapport.

## VALIDATION · VALIDATION

**EN.** The causes found add up to 100% of the gap.

**FR.** La somme des causes trouvées explique 100 % de l'écart.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Fixing the report that "looks wrong".
- Stopping at a cause that explains 80%.

**FR**

- Corriger le rapport qui « a l'air faux ».
- S'arrêter à une cause qui explique 80 %.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Sales.xlsx](../../datasets/Sales.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Split by month. If the gap sits in just one, you are almost done.
>
> **FR.** Découpez par mois. Si l'écart tient dans un seul, vous avez presque fini.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XPB-007](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-007.md) · Compare Excel and Power BI results · Comparer les résultats d'Excel et de Power BI
- [GR-BIN-004](../../23-Business-Intelligence/prompts/GR-BIN-004.md) · Audit usage of existing reports · Auditer l'usage des rapports existants
- [GR-SQL-010](../../07-SQL/prompts/GR-SQL-010.md) · Find missing records between two tables · Trouver les enregistrements manquants entre deux tables

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
