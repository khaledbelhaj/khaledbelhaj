# GR-PBI-002 · Audit a model's relationships

### Auditer les relations d'un modèle

[Power BI](../README.md) · [Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PBI-002)

| Field | Value |
|---|---|
| **ID** | GR-PBI-002 |
| **CATEGORY** | Power BI · Modelling |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Power BI consultant, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Find wrong, useless or dangerous relationships, ranked by severity.

**FR.** Trouver les relations fausses, inutiles ou dangereuses, classées par gravité.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{RELATIONSHIP_LIST}}` | Relationship list | Liste des relations | Sales[customer_id] → Customer[customer_id] · Sales[customer_id] → Customer[customer_id] |
| `{{MODEL_SCHEMA}}` | Model schema | Schéma du modèle | Sales (*) → (1) Customer, Date, Product · Sales (*) → (1) Customer, Date, Product |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a senior Power BI consultant who looks at the model before the visuals.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Find wrong, useless or dangerous relationships, ranked by severity.

# Data supplied
- Relationship list: {{RELATIONSHIP_LIST}}
- Model schema: {{MODEL_SCHEMA}}

# Method
1. Check cardinality, filter direction and active state in {{RELATIONSHIP_LIST}}.
2. Spot keys of different types and relationships on long text.
3. Explain the concrete effect of each defect on a figure.
4. Give the fix and its test.

# Rules
- Name tables, columns and measures exactly as supplied.
- Separate what belongs in the source, Power Query, the model, DAX or the visual.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of relationship, defect, effect, severity, fix, test.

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
Trouver les relations fausses, inutiles ou dangereuses, classées par gravité.

# Données fournies
- Liste des relations : {{RELATIONSHIP_LIST}}
- Schéma du modèle : {{MODEL_SCHEMA}}

# Méthode
1. Contrôle dans {{RELATIONSHIP_LIST}} la cardinalité, le sens du filtre et l'état actif.
2. Repère les clés de types différents et les relations sur texte long.
3. Explique l'effet concret de chaque défaut sur un chiffre.
4. Propose la correction et son test.

# Règles
- Nomme tables, colonnes et mesures exactement comme dans les données fournies.
- Distingue ce qui se règle dans la source, Power Query, le modèle, DAX ou le visuel.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau relation, défaut, effet, gravité, correction, test.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of relationship, defect, effect, severity, fix, test.

**FR.** Tableau relation, défaut, effet, gravité, correction, test.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Customer (1) to Sales (*) set to both: a product slicer shrinks the customer list. Intended? If not, go back to single.

**FR.** Customer (1) à Sales (*) en bidirectionnel : un segment produit réduit la liste des clients. Voulu ? Sinon, repasser en sens unique.

## VALIDATION · VALIDATION

**EN.** The grand total must not move after the fix, unless a defect explains it.

**FR.** Le total général ne doit pas bouger après correction, sauf défaut expliqué.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Setting everything to both directions "so that it works".
- Fixing ten relationships at once.

**FR**

- Mettre tout en bidirectionnel pour « que ça marche ».
- Corriger dix relations à la fois.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Fix one relationship, note three totals, move to the next.
>
> **FR.** Corrigez une relation, notez trois totaux, passez à la suivante.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XPB-019](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-019.md) · Replace VLOOKUPs with relationships · Remplacer des RECHERCHEV par des relations
- [GR-XPB-012](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-012.md) · Audit data quality before migration · Auditer la qualité des données avant migration
- [GR-XLS-026](../../04-Excel/prompts/GR-XLS-026.md) · Build a Power Pivot model · Construire un modèle Power Pivot

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
