# GR-PQ-014 · Read a paginated API properly

### Lire une API paginée proprement

[Power Query](../README.md) · [Power Query](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PQ-014)

| Field | Value |
|---|---|
| **ID** | GR-PQ-014 |
| **CATEGORY** | Power Query · Power Query |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Power BI consultant, Data analyst, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Retrieve every page of an API without duplicates or an endless loop.

**FR.** Récupérer toutes les pages d'une API sans doublon ni boucle infinie.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{API_DESCRIPTION}}` | API description | Description de l'API | GET /orders, JSON response, key in header · GET /orders, réponse JSON, clé dans l'en-tête |
| `{{PAGINATION_RULE}}` | Pagination rule | Règle de pagination | page parameter, 100 rows, stop when empty · Paramètre page, 100 lignes, arrêt si vide |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a Power Query specialist who writes clear, robust M code.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Retrieve every page of an API without duplicates or an endless loop.

# Data supplied
- API description: {{API_DESCRIPTION}}
- Pagination rule: {{PAGINATION_RULE}}

# Method
1. Summarise {{API_DESCRIPTION}}: address, parameters, limits, authentication.
2. Write a function reading one page, then a loop following {{PAGINATION_RULE}}.
3. Add a safety stop and error code handling.
4. Use RelativePath and Query so that it refreshes in the service.

# Rules
- Give the full M code with explicit step names.
- State whether query folding is kept and how to verify it.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Function, query, item count check, credential setting.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es spécialiste Power Query qui écrit un code M clair et robuste.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Récupérer toutes les pages d'une API sans doublon ni boucle infinie.

# Données fournies
- Description de l'API : {{API_DESCRIPTION}}
- Règle de pagination : {{PAGINATION_RULE}}

# Méthode
1. Résume {{API_DESCRIPTION}} : adresse, paramètres, limites, authentification.
2. Écris une fonction qui lit une page puis une boucle conforme à {{PAGINATION_RULE}}.
3. Ajoute un arrêt de sécurité et une gestion des codes d'erreur.
4. Utilise RelativePath et Query pour rester actualisable dans le service.

# Règles
- Donne le code M complet, avec des noms d'étapes explicites.
- Précise si le repli de requête est conservé et comment le vérifier.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Fonction, requête, contrôle du nombre d'éléments, réglage des informations d'identification.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Function, query, item count check, credential setting.

**FR.** Fonction, requête, contrôle du nombre d'éléments, réglage des informations d'identification.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `List.Generate(() => [p = 1, r = GetPage(1)], each List.Count([r]) > 0 and [p] <= 200, each [p = [p] + 1, r = GetPage([p] + 1)], each [r])`

**FR.** `List.Generate(() => [p = 1, r = GetPage(1)], each List.Count([r]) > 0 and [p] <= 200, each [p = [p] + 1, r = GetPage([p] + 1)], each [r])`

## VALIDATION · VALIDATION

**EN.** Compare with the total count announced by the API.

**FR.** Comparez au nombre total annoncé par l'API.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Putting the API key in the address.
- Building a dynamic URL that the service refuses to refresh.

**FR**

- Mettre la clé d'API dans l'adresse.
- Construire une URL dynamique que le service refuse d'actualiser.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Limit to three pages while developing. The API and your patience will thank you.
>
> **FR.** Limitez à trois pages pendant le développement. L'API et votre patience vous remercieront.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PQ-006](GR-PQ-006.md) · Write a documented custom M function · Écrire une fonction M personnalisée et documentée
- [GR-SQL-011](../../07-SQL/prompts/GR-SQL-011.md) · Walk a hierarchy with a recursive query · Parcourir une hiérarchie avec une requête récursive
- [GR-XPB-023](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-023.md) · Export properly from Power BI to Excel · Exporter proprement de Power BI vers Excel

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
