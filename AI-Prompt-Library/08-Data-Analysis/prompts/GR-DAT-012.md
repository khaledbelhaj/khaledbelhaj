# GR-DAT-012 · Review someone else's analysis

### Relire l'analyse d'une autre personne

[Data Analysis](../README.md) · [Analyse de données](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-DAT-012)

| Field | Value |
|---|---|
| **ID** | GR-DAT-012 |
| **CATEGORY** | Data Analysis · Advanced analyses |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 10 min |
| **FOR** | Data analyst, Data scientist, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Check an analysis before release, on substance and form.

**FR.** Contrôler une analyse avant diffusion, sur le fond et la forme.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{ANALYSIS_DOCUMENT}}` | Analysis to review | Analyse à relire | March sales report · Rapport de ventes de mars |
| `{{DATA_DESCRIPTION}}` | Data description | Description des données | 3,000 orders, 8 columns, 2024-2025 · 3 000 commandes, 8 colonnes, 2024-2025 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a careful data analyst who separates fact from hypothesis.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Check an analysis before release, on substance and form.

# Data supplied
- Analysis to review: {{ANALYSIS_DOCUMENT}}
- Data description: {{DATA_DESCRIPTION}}

# Method
1. Redo the two most important calculations.
2. Check scope, period, filters and exclusions.
3. Look for a rival explanation for the main result.
4. Rank comments: blocking, desirable, detail.

# Rules
- Criticise the work, never the person.
- State the size of the groups compared.
- Present a correlation as an association, never as a proven cause.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
One-line opinion, ranked comments with evidence, recomputations.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es analyste de données prudent, qui sépare fait et hypothèse.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Contrôler une analyse avant diffusion, sur le fond et la forme.

# Données fournies
- Analyse à relire : {{ANALYSIS_DOCUMENT}}
- Description des données : {{DATA_DESCRIPTION}}

# Méthode
1. Refais les deux calculs les plus importants.
2. Contrôle périmètre, période, filtres et exclusions.
3. Cherche une explication rivale au résultat principal.
4. Classe les remarques : bloquante, souhaitable, détail.

# Règles
- Critique le travail, jamais la personne.
- Indique la taille des groupes comparés.
- Présente une corrélation comme une association, jamais comme une cause prouvée.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Avis en une ligne, remarques classées avec preuve, recalculs.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** One-line opinion, ranked comments with evidence, recomputations.

**FR.** Avis en une ligne, remarques classées avec preuve, recalculs.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Blocking: returns are counted as zero sales, inflating the number of orders.

**FR.** Bloquante : les retours sont comptés comme des ventes nulles, ce qui gonfle le nombre de commandes.

## VALIDATION · VALIDATION

**EN.** A second person reaches the same blocking comments.

**FR.** Une seconde personne arrive aux mêmes remarques bloquantes.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Fixing commas and missing the wrong total.
- Reviewing without access to the data.

**FR**

- Corriger les virgules et manquer le total faux.
- Relire sans accéder aux données.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Sales.xlsx](../../datasets/Sales.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Start with the figure in the title. Redo it yourself.
>
> **FR.** Commencez par le chiffre du titre. Refaites-le vous-même.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-CTL-015](../../10-Management-Control/prompts/GR-CTL-015.md) · Run a sensitivity analysis · Mener une analyse de sensibilité
- [GR-XLS-073](../../04-Excel/prompts/GR-XLS-073.md) · Document a workbook for a successor · Documenter un classeur pour un successeur
- [GR-PQ-015](../../05-Power-Query/prompts/GR-PQ-015.md) · Explain an inherited M query · Expliquer une requête M héritée

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
