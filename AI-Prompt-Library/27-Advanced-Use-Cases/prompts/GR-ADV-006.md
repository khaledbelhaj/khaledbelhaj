# GR-ADV-006 · Automate a narrative report and check every figure

### Automatiser un rapport narratif en contrôlant chaque chiffre

[Advanced Use Cases](../README.md) · [Cas avancés](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-ADV-006)

| Field | Value |
|---|---|
| **ID** | GR-ADV-006 |
| **CATEGORY** | Advanced Use Cases · Advanced cases |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini |
| **ESTIMATED TIME** | 11 min |
| **FOR** | Data scientist, Developer, Power BI consultant |

## OBJECTIVE · OBJECTIF

**EN.** Generate a monthly comment where every number comes from a calculation.

**FR.** Générer un commentaire mensuel où chaque nombre vient d'un calcul.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{KPI_VALUES}}` | Indicator values | Valeurs des indicateurs | Sales 3,208,524; margin 38.1% · Ventes 3 208 524 ; marge 38,1 % |
| `{{REPORT_DESCRIPTION}}` | Report description | Description du rapport | Monthly sales tracking, 3 pages · Suivi mensuel des ventes, 3 pages |
| `{{TOLERANCE}}` | Tolerance | Tolérance | 0.01 · 0,01 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an applied AI engineer who measures before deploying.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Generate a monthly comment where every number comes from a calculation.

# Data supplied
- Indicator values: {{KPI_VALUES}}
- Report description: {{REPORT_DESCRIPTION}}
- Tolerance: {{TOLERANCE}}

# Method
1. Compute figures outside AI and pass them in a named table.
2. Ask for text quoting names, not free numbers.
3. Replace names with values after writing.
4. Automatically compare every number in the text with the table.

# Rules
- Separate calculation, done by code, from writing, done by the model.
- Plan human review of uncertain cases.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Architecture, prompt, automatic check, example.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es ingénieur IA appliquée qui mesure avant de déployer.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Générer un commentaire mensuel où chaque nombre vient d'un calcul.

# Données fournies
- Valeurs des indicateurs : {{KPI_VALUES}}
- Description du rapport : {{REPORT_DESCRIPTION}}
- Tolérance : {{TOLERANCE}}

# Méthode
1. Calcule les chiffres hors de l'IA et passe-les dans un tableau nommé.
2. Demande un texte qui cite les noms, pas des nombres libres.
3. Remplace les noms par les valeurs après rédaction.
4. Compare automatiquement chaque nombre du texte au tableau.

# Règles
- Sépare le calcul, fait par du code, et la rédaction, faite par le modèle.
- Prévois une revue humaine des cas incertains.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Architecture, prompt, contrôle automatique, exemple.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Architecture, prompt, automatic check, example.

**FR.** Architecture, prompt, contrôle automatique, exemple.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "Sales reach [SALES_YTD], up [SALES_GROWTH]." The script then replaces.

**FR.** « Les ventes atteignent [SALES_YTD], soit [SALES_GROWTH] de plus. » Le script remplace ensuite.

## VALIDATION · VALIDATION

**EN.** No number in the text is missing from the table.

**FR.** Aucun nombre du texte n'est absent du tableau.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Letting the model compute a change.
- Sending without review in the first month.

**FR**

- Laisser le modèle calculer une évolution.
- Envoyer sans relecture le premier mois.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** The model writes, the calculation calculates. Never swap their roles.
>
> **FR.** Le modèle écrit, le calcul calcule. Ne leur échangez jamais les rôles.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-AGT-010](../../16-AI-Agents/prompts/GR-AGT-010.md) · Automated reporting agent · Agent de reporting automatisé
- [GR-XPB-045](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-045.md) · Write one comment for a report and a workbook · Écrire le commentaire commun d'un rapport et d'un classeur
- [GR-XLS-003](../../04-Excel/prompts/GR-XLS-003.md) · Return every match, not just the first · Renvoyer toutes les correspondances, pas seulement la première

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
