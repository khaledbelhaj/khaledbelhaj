# GR-PBI-010 · Document a semantic model

### Documenter automatiquement un modèle sémantique

[Power BI](../README.md) · [Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PBI-010)

| Field | Value |
|---|---|
| **ID** | GR-PBI-010 |
| **CATEGORY** | Power BI · Modelling |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Power BI consultant, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Produce a business-readable dictionary from metadata.

**FR.** Produire un dictionnaire lisible par le métier à partir des métadonnées.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{MODEL_SCHEMA}}` | Model schema | Schéma du modèle | Sales (*) → (1) Customer, Date, Product · Sales (*) → (1) Customer, Date, Product |
| `{{MEASURE_LIST}}` | Measure list | Liste des mesures | [Net Sales], [Cost], [Margin %] · [Net Sales], [Cost], [Margin %] |
| `{{TARGET_AUDIENCE}}` | Target audience | Public visé | Management committee · Comité de direction |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a senior Power BI consultant who looks at the model before the visuals.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Produce a business-readable dictionary from metadata.

# Data supplied
- Model schema: {{MODEL_SCHEMA}}
- Measure list: {{MEASURE_LIST}}
- Target audience: {{TARGET_AUDIENCE}}

# Method
1. Sort the visible tables and columns in {{MODEL_SCHEMA}}.
2. Describe each measure in {{MEASURE_LIST}}: meaning, formula in words, exclusions, source.
3. Mark "to confirm" any definition inferred from the name alone.
4. Adapt the wording to {{TARGET_AUDIENCE}}.

# Rules
- Name tables, columns and measures exactly as supplied.
- Separate what belongs in the source, Power Query, the model, DAX or the visual.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Dictionary in three parts: tables, columns, measures; list to confirm.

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
Produire un dictionnaire lisible par le métier à partir des métadonnées.

# Données fournies
- Schéma du modèle : {{MODEL_SCHEMA}}
- Liste des mesures : {{MEASURE_LIST}}
- Public visé : {{TARGET_AUDIENCE}}

# Méthode
1. Classe tables et colonnes visibles de {{MODEL_SCHEMA}}.
2. Décris chaque mesure de {{MEASURE_LIST}} : sens, formule en mots, exclusions, source.
3. Marque « à confirmer » toute définition déduite du seul nom.
4. Adapte le vocabulaire à {{TARGET_AUDIENCE}}.

# Règles
- Nomme tables, colonnes et mesures exactement comme dans les données fournies.
- Distingue ce qui se règle dans la source, Power Query, le modèle, DAX ou le visuel.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Dictionnaire en trois parties : tables, colonnes, mesures ; liste à confirmer.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Dictionary in three parts: tables, columns, measures; list to confirm.

**FR.** Dictionnaire en trois parties : tables, colonnes, mesures ; liste à confirmer.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Net Sales: invoiced sales excluding tax, credit notes deducted, undelivered orders excluded. Status: credit notes to confirm.

**FR.** Net Sales : ventes facturées hors taxe, avoirs déduits, commandes non livrées exclues. Statut : à confirmer pour les avoirs.

## VALIDATION · VALIDATION

**EN.** A user explains one measure using the dictionary alone.

**FR.** Un utilisateur explique une mesure avec le seul dictionnaire.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Copying the DAX formula as the definition.
- Publishing without a version date.

**FR**

- Recopier la formule DAX comme définition.
- Publier sans date de version.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** The "does not include" column settles many arguments about figures.
>
> **FR.** La colonne « ne comprend pas » règle la moitié des disputes de chiffres.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XPB-013](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-013.md) · Produce a data dictionary from a workbook · Produire un dictionnaire de données depuis un classeur
- [GR-PBI-014](GR-PBI-014.md) · Merge several PBIX files into one shared model · Fusionner plusieurs fichiers PBIX en un modèle partagé
- [GR-DAX-001](../../06-DAX/prompts/GR-DAX-001.md) · Write a DAX measure together with its tests · Écrire une mesure DAX accompagnée de ses tests

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
