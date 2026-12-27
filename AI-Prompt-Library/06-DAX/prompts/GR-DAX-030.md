# GR-DAX-030 · Convert measures into reusable DAX functions

### Convertir des mesures en fonctions DAX réutilisables

[DAX](../README.md) · [DAX](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-DAX-030)

| Field | Value |
|---|---|
| **ID** | GR-DAX-030 |
| **CATEGORY** | DAX · Intelligent DAX |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 10 min |
| **FOR** | Power BI consultant, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Factor repeated logic into a DAX user-defined function.

**FR.** Factoriser une logique répétée dans une fonction DAX définie par l'utilisateur.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{MEASURE_LIST}}` | Measure list | Liste des mesures | [Net Sales], [Cost], [Margin %] · [Net Sales], [Cost], [Margin %] |
| `{{REPEATED_LOGIC}}` | Repeated logic | Logique répétée | Same text cleaning in 9 queries · Même nettoyage de texte dans 9 requêtes |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a DAX expert who reasons in filter context before writing code.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Factor repeated logic into a DAX user-defined function.

# Data supplied
- Measure list: {{MEASURE_LIST}}
- Repeated logic: {{REPEATED_LOGIC}}

# Method
1. Find repeated fragments of {{REPEATED_LOGIC}} in {{MEASURE_LIST}}.
2. Propose the signature: name, parameters, passing by value or by expression.
3. Write the function and two measures calling it.
4. List the availability conditions to check in Microsoft documentation.

# Rules
- State whether the feature is still in preview in the user's version.
- Prefix columns with their table and leave measures unprefixed.
- Use variables and DIVIDE, and explain behaviour at total level.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Function, calling measures, equality tests, prerequisites.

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
Factoriser une logique répétée dans une fonction DAX définie par l'utilisateur.

# Données fournies
- Liste des mesures : {{MEASURE_LIST}}
- Logique répétée : {{REPEATED_LOGIC}}

# Méthode
1. Repère dans {{MEASURE_LIST}} les fragments répétés de {{REPEATED_LOGIC}}.
2. Propose la signature : nom, paramètres, mode de passage par valeur ou par expression.
3. Écris la fonction et deux mesures qui l'appellent.
4. Indique les conditions de disponibilité à vérifier dans la documentation Microsoft.

# Règles
- Précise si la fonctionnalité est encore en préversion dans la version de l'utilisateur.
- Préfixe les colonnes par leur table et laisse les mesures sans préfixe.
- Utilise des variables et DIVIDE, et explique le comportement au niveau du total.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Fonction, mesures appelantes, tests d'égalité, conditions préalables.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Function, calling measures, equality tests, prerequisites.

**FR.** Fonction, mesures appelantes, tests d'égalité, conditions préalables.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `DEFINE FUNCTION SafeRatio = (n, d) => IF(d > 0, n / d) EVALUATE ROW("Test", SafeRatio(50, 200))` returns 0.25.

**FR.** `DEFINE FUNCTION SafeRatio = (n, d) => IF(d > 0, n / d) EVALUATE ROW("Test", SafeRatio(50, 200))` renvoie 0,25.

## VALIDATION · VALIDATION

**EN.** Every rewritten measure must equal the old one at three levels of detail.

**FR.** Chaque mesure réécrite doit égaler l'ancienne sur trois niveaux de détail.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Using a recent feature without checking installed versions.
- Factoring logic that is used only once.

**FR**

- Utiliser une fonctionnalité récente sans vérifier la version du parc.
- Factoriser une logique utilisée une seule fois.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Wait for the third repetition before factoring. With two, copying is still clearer.
>
> **FR.** Attendez la troisième répétition avant de factoriser. À deux, copier reste plus clair.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PQ-006](../../05-Power-Query/prompts/GR-PQ-006.md) · Write a documented custom M function · Écrire une fonction M personnalisée et documentée
- [GR-XLS-009](../../04-Excel/prompts/GR-XLS-009.md) · Create a custom function with LAMBDA · Créer une fonction personnalisée avec LAMBDA
- [GR-XPB-002](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-002.md) · Convert Excel formulas to DAX · Convertir des formules Excel en DAX

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
