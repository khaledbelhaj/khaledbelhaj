# GR-PBI-005 · Manage dimension history (SCD)

### Gérer l'historique d'une dimension (SCD)

[Power BI](../README.md) · [Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PBI-005)

| Field | Value |
|---|---|
| **ID** | GR-PBI-005 |
| **CATEGORY** | Power BI · Modelling |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 10 min |
| **FOR** | Power BI consultant, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Choose between overwriting and keeping history for an attribute, then implement it.

**FR.** Choisir entre écraser et historiser un attribut, puis le mettre en œuvre.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{DIMENSION_DESCRIPTION}}` | Dimension description | Description de la dimension | Customer: one row per customer, changing region · Client : une ligne par client, région qui change |
| `{{CHANGE_EXAMPLES}}` | Change examples | Exemples de changements | Column "Customer" became "Customer name" · Colonne « Client » devenue « Nom client » |
| `{{BUSINESS_QUESTIONS}}` | Business questions | Questions métier | Which region is declining and why? · Quelle région recule et pourquoi ? |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a senior Power BI consultant who looks at the model before the visuals.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Choose between overwriting and keeping history for an attribute, then implement it.

# Data supplied
- Dimension description: {{DIMENSION_DESCRIPTION}}
- Change examples: {{CHANGE_EXAMPLES}}
- Business questions: {{BUSINESS_QUESTIONS}}

# Method
1. For each attribute in {{DIMENSION_DESCRIPTION}}, suggest type 1 or type 2 based on {{BUSINESS_QUESTIONS}}.
2. Show the resulting figure for each option using {{CHANGE_EXAMPLES}}.
3. Define surrogate key, validity dates and current row flag.
4. Describe how to look up the right version at load time.

# Rules
- Name tables, columns and measures exactly as supplied.
- Separate what belongs in the source, Power Query, the model, DAX or the visual.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of attribute, type, reason, effect; table structure; loaded example.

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
Choisir entre écraser et historiser un attribut, puis le mettre en œuvre.

# Données fournies
- Description de la dimension : {{DIMENSION_DESCRIPTION}}
- Exemples de changements : {{CHANGE_EXAMPLES}}
- Questions métier : {{BUSINESS_QUESTIONS}}

# Méthode
1. Pour chaque attribut de {{DIMENSION_DESCRIPTION}}, propose type 1 ou type 2 selon {{BUSINESS_QUESTIONS}}.
2. Montre sur {{CHANGE_EXAMPLES}} le chiffre obtenu avec chaque choix.
3. Définis clé de substitution, dates de validité et ligne courante.
4. Décris la recherche de la bonne version au chargement.

# Règles
- Nomme tables, colonnes et mesures exactement comme dans les données fournies.
- Distingue ce qui se règle dans la source, Power Query, le modèle, DAX ou le visuel.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau attribut, type, raison, effet ; structure de table ; exemple chargé.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of attribute, type, reason, effect; table structure; loaded example.

**FR.** Tableau attribut, type, raison, effet ; structure de table ; exemple chargé.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** A customer moves from North to South in June. Type 1: all history moves to South. Type 2: North keeps January to May sales.

**FR.** Un client passe du Nord au Sud en juin. Type 1 : tout son historique bascule au Sud. Type 2 : le Nord garde ses ventes de janvier à mai.

## VALIDATION · VALIDATION

**EN.** The grand total is the same in both cases; only the split changes.

**FR.** Le total général est identique dans les deux cas ; seule la répartition change.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Keeping history on every attribute "just in case".
- Joining facts on the business key after a type 2.

**FR**

- Historiser tous les attributs « au cas où ».
- Relier les faits par la clé métier après un type 2.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Ask the regional director whose figure will change, not the IT department.
>
> **FR.** Posez la question au directeur régional dont le chiffre va changer, pas au service informatique.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XPB-035](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-035.md) · Version files and rules · Versionner les fichiers et les règles
- [GR-GOV-007](../../21-AI-Governance/prompts/GR-GOV-007.md) · Look for bias in an AI result · Rechercher des biais dans un résultat d'IA
- [GR-XLS-051](../../04-Excel/prompts/GR-XLS-051.md) · Manage a leave tracker · Gérer un suivi des congés

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
