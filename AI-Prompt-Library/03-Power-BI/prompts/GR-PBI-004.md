# GR-PBI-004 · Resolve an ambiguous relationship

### Résoudre une relation ambiguë

[Power BI](../README.md) · [Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PBI-004)

| Field | Value |
|---|---|
| **ID** | GR-PBI-004 |
| **CATEGORY** | Power BI · Modelling |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Power BI consultant, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Remove the multiple paths that make a result unpredictable.

**FR.** Supprimer les chemins multiples qui rendent un résultat imprévisible.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{MODEL_SCHEMA}}` | Model schema | Schéma du modèle | Sales (*) → (1) Customer, Date, Product · Sales (*) → (1) Customer, Date, Product |
| `{{RELATIONSHIP_LIST}}` | Relationship list | Liste des relations | Sales[customer_id] → Customer[customer_id] · Sales[customer_id] → Customer[customer_id] |
| `{{ERROR_MESSAGE}}` | Error message | Message d'erreur | DataFormat.Error: We couldn't convert to Number · DataFormat.Error : conversion en nombre impossible |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a senior Power BI consultant who looks at the model before the visuals.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Remove the multiple paths that make a result unpredictable.

# Data supplied
- Model schema: {{MODEL_SCHEMA}}
- Relationship list: {{RELATIONSHIP_LIST}}
- Error message: {{ERROR_MESSAGE}}

# Method
1. List every filter path between the tables involved in {{ERROR_MESSAGE}}.
2. Show which one is used and why the other is a problem.
3. Compare three options: deactivate, duplicate the dimension, redesign.
4. Recommend the cheapest to maintain.

# Rules
- Name tables, columns and measures exactly as supplied.
- Separate what belongs in the source, Power Query, the model, DAX or the visual.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Path diagram, comparison table, recommendation.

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
Supprimer les chemins multiples qui rendent un résultat imprévisible.

# Données fournies
- Schéma du modèle : {{MODEL_SCHEMA}}
- Liste des relations : {{RELATIONSHIP_LIST}}
- Message d'erreur : {{ERROR_MESSAGE}}

# Méthode
1. Liste tous les chemins de filtre entre les tables concernées par {{ERROR_MESSAGE}}.
2. Montre lequel est utilisé et pourquoi l'autre pose problème.
3. Compare trois solutions : désactiver, dupliquer la dimension, revoir le modèle.
4. Recommande la moins coûteuse à maintenir.

# Règles
- Nomme tables, colonnes et mesures exactement comme dans les données fournies.
- Distingue ce qui se règle dans la source, Power Query, le modèle, DAX ou le visuel.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Schéma des chemins, tableau de comparaison, recommandation.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Path diagram, comparison table, recommendation.

**FR.** Schéma des chemins, tableau de comparaison, recommandation.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Region filters Sales through Customer and through Store. Duplicating it as "Customer Region" and "Store Region" removes the doubt.

**FR.** Region filtre Sales par Customer et par Store. Dupliquer en « Customer Region » et « Store Region » lève le doute.

## VALIDATION · VALIDATION

**EN.** Filter one region and compare with an Excel calculation for each path.

**FR.** Filtrez une région et comparez avec un calcul Excel sur chaque chemin.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Deactivating a relationship at random.
- Keeping one name "Region" for two concepts.

**FR**

- Désactiver une relation au hasard.
- Garder un seul nom « Région » pour deux notions.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** A technical ambiguity almost always comes from an ambiguous word. Rename first.
>
> **FR.** Une ambiguïté technique vient presque toujours d'un mot ambigu. Renommez d'abord.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-DAX-024](../../06-DAX/prompts/GR-DAX-024.md) · Use an inactive relationship at the right time · Utiliser une relation inactive au bon moment
- [GR-XPB-019](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-019.md) · Replace VLOOKUPs with relationships · Remplacer des RECHERCHEV par des relations
- [GR-GEN-015](../../01-General-AI/prompts/GR-GEN-015.md) · Compare options before a decision · Comparer des options avant une décision

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
