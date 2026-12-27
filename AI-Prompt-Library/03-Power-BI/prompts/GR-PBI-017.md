# GR-PBI-017 · Shrink a model

### Réduire la taille d'un modèle

[Power BI](../README.md) · [Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PBI-017)

| Field | Value |
|---|---|
| **ID** | GR-PBI-017 |
| **CATEGORY** | Power BI · Audit and performance |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Power BI consultant, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Make a model lighter without removing useful information.

**FR.** Alléger un modèle sans retirer d'information utile.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{COLUMN_STATS}}` | Column statistics | Statistiques des colonnes | OrderDateTime: 2.1M values, 38% of model · OrderDateTime : 2,1 M de valeurs, 38 % du modèle |
| `{{REPORT_INVENTORY}}` | Report inventory | Inventaire des rapports | name;owner;views;last opened · nom;propriétaire;vues;dernière ouverture |
| `{{SIZE_TARGET}}` | Target size | Taille visée | Under 200 MB · Moins de 200 Mo |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a senior Power BI consultant who looks at the model before the visuals.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Make a model lighter without removing useful information.

# Data supplied
- Column statistics: {{COLUMN_STATS}}
- Report inventory: {{REPORT_INVENTORY}}
- Target size: {{SIZE_TARGET}}

# Method
1. Rank the ten heaviest columns in {{COLUMN_STATS}}.
2. Check their use in {{REPORT_INVENTORY}}.
3. Suggest actions: remove, cut history, aggregate, turn off auto date tables.
4. Estimate what is enough to reach {{SIZE_TARGET}}.

# Rules
- Name tables, columns and measures exactly as supplied.
- Separate what belongs in the source, Power Query, the model, DAX or the visual.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of action, column, share of model, loss, order.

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
Alléger un modèle sans retirer d'information utile.

# Données fournies
- Statistiques des colonnes : {{COLUMN_STATS}}
- Inventaire des rapports : {{REPORT_INVENTORY}}
- Taille visée : {{SIZE_TARGET}}

# Méthode
1. Classe les dix colonnes les plus lourdes de {{COLUMN_STATS}}.
2. Vérifie leur usage dans {{REPORT_INVENTORY}}.
3. Propose des actions : retirer, réduire l'historique, agréger, désactiver les dates automatiques.
4. Estime ce qui suffit pour atteindre {{SIZE_TARGET}}.

# Règles
- Nomme tables, colonnes et mesures exactement comme dans les données fournies.
- Distingue ce qui se règle dans la source, Power Query, le modèle, DAX ou le visuel.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau action, colonne, part du modèle, perte, ordre.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of action, column, share of model, loss, order.

**FR.** Tableau action, colonne, part du modèle, perte, ordre.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Three comment columns take 38% of the model and appear in no visual.

**FR.** Trois colonnes de commentaire pèsent 38 % du modèle et n'apparaissent dans aucun visuel.

## VALIDATION · VALIDATION

**EN.** Reopen every page afterwards: no missing field.

**FR.** Rouvrez chaque page après l'opération : aucun champ manquant.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Cutting history without user consent.
- Mixing up file size and memory use.

**FR**

- Couper l'historique sans l'accord des utilisateurs.
- Confondre taille du fichier et mémoire utilisée.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Turn off auto date/time first: one click, sometimes dozens of hidden tables gone.
>
> **FR.** Désactivez les dates automatiques avant tout : un clic, et parfois des dizaines de tables cachées en moins.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PBI-003](GR-PBI-003.md) · Reduce expensive cardinalities · Réduire les cardinalités coûteuses
- [GR-PBI-015](GR-PBI-015.md) · Run a full audit of a Power BI model · Réaliser l'audit complet d'un modèle Power BI
- [GR-PUB-008](../../24-Public-Sector/prompts/GR-PUB-008.md) · Publish useful open data · Publier des données ouvertes utiles

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
