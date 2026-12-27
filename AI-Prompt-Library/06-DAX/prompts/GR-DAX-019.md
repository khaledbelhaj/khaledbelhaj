# GR-DAX-019 · Map dependencies between measures

### Cartographier les dépendances entre mesures

[DAX](../README.md) · [DAX](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-DAX-019)

| Field | Value |
|---|---|
| **ID** | GR-DAX-019 |
| **CATEGORY** | DAX · Intelligent DAX |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Power BI |
| **ESTIMATED TIME** | 12 min |
| **FOR** | Power BI consultant, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Know which measures break when one is changed.

**FR.** Savoir quelles mesures cassent si l'on en modifie une.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{MEASURE_LIST}}` | Measure list | Liste des mesures | [Net Sales], [Cost], [Margin %] · [Net Sales], [Cost], [Margin %] |
| `{{TARGET_MEASURE}}` | Target measure | Mesure visée | Response time · Délai de réponse |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a DAX expert who reasons in filter context before writing code.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Know which measures break when one is changed.

# Data supplied
- Measure list: {{MEASURE_LIST}}
- Target measure: {{TARGET_MEASURE}}

# Method
1. Extract references between measures and columns from {{MEASURE_LIST}}.
2. Draw the upstream and downstream tree of {{TARGET_MEASURE}}.
3. Spot orphan measures, duplicates and overlong chains.
4. Suggest the test order after a change.

# Rules
- Prefix columns with their table and leave measures unprefixed.
- Use variables and DIVIDE, and explain behaviour at total level.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Mermaid diagram, table of measure, depends on, used by, alert list.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es expert DAX qui raisonne en contexte de filtre avant d'écrire du code.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Savoir quelles mesures cassent si l'on en modifie une.

# Données fournies
- Liste des mesures : {{MEASURE_LIST}}
- Mesure visée : {{TARGET_MEASURE}}

# Méthode
1. Extrais de {{MEASURE_LIST}} les références entre mesures et colonnes.
2. Dessine l'arbre amont et aval de {{TARGET_MEASURE}}.
3. Repère les mesures orphelines, doublons et chaînes trop longues.
4. Propose l'ordre de test après modification.

# Règles
- Préfixe les colonnes par leur table et laisse les mesures sans préfixe.
- Utilise des variables et DIVIDE, et explique le comportement au niveau du total.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Diagramme Mermaid, tableau mesure, dépend de, utilisée par, liste d'alertes.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Mermaid diagram, table of measure, depends on, used by, alert list.

**FR.** Diagramme Mermaid, tableau mesure, dépend de, utilisée par, liste d'alertes.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `Margin %` depends on `Margin` and `Sales`. Changing `Sales` affects 3 downstream measures.

**FR.** `Margin %` dépend de `Margin` et `Sales`. Modifier `Sales` touche 3 mesures en aval.

## VALIDATION · VALIDATION

**EN.** Compare with `INFO.CALCDEPENDENCY()` run in DAX query view.

**FR.** Comparez à la vue DMV `INFO.CALCDEPENDENCY()` exécutée dans la vue Requête DAX.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Forgetting dependencies from visuals and RLS roles.
- Concluding "unused" without checking connected reports.

**FR**

- Oublier les dépendances des visuels et des rôles RLS.
- Conclure « inutilisée » sans regarder les rapports connectés.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Provide the full export of measures. With a partial list the tree is wrong and reassuring.
>
> **FR.** Fournissez l'export complet des mesures. Avec une liste partielle, l'arbre est faux et rassurant.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-EXE-006](../../25-Executive-Management/prompts/GR-EXE-006.md) · Identify strategic risks and opportunities · Identifier risques et opportunités stratégiques
- [GR-XLS-075](../../04-Excel/prompts/GR-XLS-075.md) · Compare two versions of a file · Comparer deux versions d'un fichier
- [GR-TRN-012](../../19-Training-Education/prompts/GR-TRN-012.md) · Measure the real effect of training · Mesurer l'effet réel d'une formation

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
