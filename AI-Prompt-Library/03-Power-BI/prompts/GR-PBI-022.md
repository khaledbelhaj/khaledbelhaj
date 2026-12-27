# GR-PBI-022 · Hide sensitive columns with OLS

### Masquer des colonnes sensibles avec l'OLS

[Power BI](../README.md) · [Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PBI-022)

| Field | Value |
|---|---|
| **ID** | GR-PBI-022 |
| **CATEGORY** | Power BI · Audit and performance |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Power BI consultant, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Protect salaries or margins while keeping a single model.

**FR.** Protéger salaires ou marges tout en gardant un seul modèle.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{MODEL_SCHEMA}}` | Model schema | Schéma du modèle | Sales (*) → (1) Customer, Date, Product · Sales (*) → (1) Customer, Date, Product |
| `{{SENSITIVE_FIELDS}}` | Sensitive fields | Champs sensibles | Pay, health, address · Salaire, santé, adresse |
| `{{USER_PROFILES}}` | User profiles | Profils d'utilisateurs | Reader, analyst, administrator · Lecteur, analyste, administrateur |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a senior Power BI consultant who looks at the model before the visuals.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Protect salaries or margins while keeping a single model.

# Data supplied
- Model schema: {{MODEL_SCHEMA}}
- Sensitive fields: {{SENSITIVE_FIELDS}}
- User profiles: {{USER_PROFILES}}

# Method
1. List objects to protect from {{SENSITIVE_FIELDS}} and their dependencies.
2. Say which measures will stop working for restricted roles.
3. Compare OLS, a separate model and aggregation.
4. Write the test plan for {{USER_PROFILES}}.

# Rules
- Name tables, columns and measures exactly as supplied.
- Separate what belongs in the source, Power Query, the model, DAX or the visual.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of object, role, effect on visuals, alternative; test plan.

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
Protéger salaires ou marges tout en gardant un seul modèle.

# Données fournies
- Schéma du modèle : {{MODEL_SCHEMA}}
- Champs sensibles : {{SENSITIVE_FIELDS}}
- Profils d'utilisateurs : {{USER_PROFILES}}

# Méthode
1. Liste les objets à protéger d'après {{SENSITIVE_FIELDS}} et leurs dépendances.
2. Dis quelles mesures cesseront de fonctionner pour les rôles restreints.
3. Compare OLS, modèle séparé et agrégation.
4. Écris le plan de test pour {{USER_PROFILES}}.

# Règles
- Nomme tables, colonnes et mesures exactement comme dans les données fournies.
- Distingue ce qui se règle dans la source, Power Query, le modèle, DAX ou le visuel.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau objet, rôle, effet sur les visuels, alternative ; plan de test.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of object, role, effect on visuals, alternative; test plan.

**FR.** Tableau objet, rôle, effet sur les visuels, alternative ; plan de test.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** The salary column is hidden. Any measure reading it returns an error for restricted roles: plan a dedicated page.

**FR.** La colonne salaire est masquée. Toute mesure qui la lit renvoie une erreur aux rôles restreints : prévoir une page dédiée.

## VALIDATION · VALIDATION

**EN.** Open every page with every role: no visible error.

**FR.** Ouvrez chaque page avec chaque rôle : aucune erreur visible.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Hiding a field in report view and thinking it is protected.
- Letting an average reveal a salary in a group of one.

**FR**

- Masquer un champ dans la vue rapport et croire qu'il est protégé.
- Laisser une moyenne révéler un salaire dans un groupe d'une personne.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Hidden does not mean protected. The crossed-out eye is a convenience, not security.
>
> **FR.** Masqué ne veut pas dire protégé. L'œil barré est une commodité, pas une sécurité.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-074](../../04-Excel/prompts/GR-XLS-074.md) · Protect a shared workbook · Protéger un classeur partagé
- [GR-PBI-021](GR-PBI-021.md) · Design and test row-level security · Concevoir et tester la sécurité au niveau des lignes
- [GR-DAX-019](../../06-DAX/prompts/GR-DAX-019.md) · Map dependencies between measures · Cartographier les dépendances entre mesures

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
