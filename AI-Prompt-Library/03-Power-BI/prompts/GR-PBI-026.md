# GR-PBI-026 · Compare two versions of a model

### Comparer deux versions d'un modèle

[Power BI](../README.md) · [Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PBI-026)

| Field | Value |
|---|---|
| **ID** | GR-PBI-026 |
| **CATEGORY** | Power BI · Audit and performance |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Power BI consultant, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Review the changes between two TMDL versions before accepting them.

**FR.** Relire les changements entre deux versions TMDL avant de les accepter.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{TMDL_DIFF}}` | TMDL diff | Différence TMDL | - measure Sales ... + measure 'Net Sales' ... · - measure Sales ... + measure 'Net Sales' ... |
| `{{CHANGE_REQUEST}}` | Change requested | Changement demandé | Replace Mktg with Marketing · Remplacer Mktg par Marketing |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a senior Power BI consultant who looks at the model before the visuals.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Review the changes between two TMDL versions before accepting them.

# Data supplied
- TMDL diff: {{TMDL_DIFF}}
- Change requested: {{CHANGE_REQUEST}}

# Method
1. Summarise {{TMDL_DIFF}} by object: added, changed, removed.
2. Check that each change matches {{CHANGE_REQUEST}}.
3. Flag side effects on relationships, security and format.
4. Give the tests to run before merging.

# Rules
- Name tables, columns and measures exactly as supplied.
- Separate what belongs in the source, Power Query, the model, DAX or the visual.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Change table, gaps against the request, tests, opinion.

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
Relire les changements entre deux versions TMDL avant de les accepter.

# Données fournies
- Différence TMDL : {{TMDL_DIFF}}
- Changement demandé : {{CHANGE_REQUEST}}

# Méthode
1. Résume {{TMDL_DIFF}} par objet : ajouté, modifié, supprimé.
2. Vérifie que chaque changement correspond à {{CHANGE_REQUEST}}.
3. Signale les effets de bord sur relations, sécurité et format.
4. Donne les tests à lancer avant fusion.

# Règles
- Nomme tables, colonnes et mesures exactement comme dans les données fournies.
- Distingue ce qui se règle dans la source, Power Query, le modèle, DAX ou le visuel.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau des changements, écarts à la demande, tests, avis.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Change table, gaps against the request, tests, opinion.

**FR.** Tableau des changements, écarts à la demande, tests, avis.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Requested: one measure. Found: one measure and a relationship switched to both directions. Justify or revert.

**FR.** Demandé : une mesure. Trouvé : une mesure et une relation passée en bidirectionnel. À justifier ou annuler.

## VALIDATION · VALIDATION

**EN.** Reference totals are identical in both versions.

**FR.** Les totaux de référence sont identiques sur les deux versions.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Accepting because "it opens".
- Ignoring massive formatting changes that hide the rest.

**FR**

- Accepter parce que « ça s'ouvre ».
- Ignorer les changements de formatage massifs qui cachent le reste.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** One change, one commit. That is what makes rollback possible.
>
> **FR.** Un changement, un commit. C'est la condition pour pouvoir revenir en arrière.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-075](../../04-Excel/prompts/GR-XLS-075.md) · Compare two versions of a file · Comparer deux versions d'un fichier
- [GR-PRJ-006](../../22-Project-Management/prompts/GR-PRJ-006.md) · Analyse a change request · Analyser une demande de changement
- [GR-GEN-002](../../01-General-AI/prompts/GR-GEN-002.md) · Compare two contracts clause by clause · Comparer deux contrats clause par clause

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
