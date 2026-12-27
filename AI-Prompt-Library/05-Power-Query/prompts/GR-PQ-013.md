# GR-PQ-013 · Parameterise sources to move from test to production

### Paramétrer les sources pour passer de test à production

[Power Query](../README.md) · [Power Query](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PQ-013)

| Field | Value |
|---|---|
| **ID** | GR-PQ-013 |
| **CATEGORY** | Power Query · Power Query |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Power BI consultant, Data analyst, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Switch environments without editing every query.

**FR.** Changer d'environnement sans modifier chaque requête.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{M_QUERY}}` | M query | Requête M | let Source = Csv.Document(...) in Source · let Source = Csv.Document(...) in Source |
| `{{ENVIRONMENTS}}` | Environments | Environnements | Development, test, production · Développement, test, production |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a Power Query specialist who writes clear, robust M code.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Switch environments without editing every query.

# Data supplied
- M query: {{M_QUERY}}
- Environments: {{ENVIRONMENTS}}

# Method
1. Find hard-coded paths, servers and databases in {{M_QUERY}}.
2. Create parameters and their values for {{ENVIRONMENTS}}.
3. Rewrite the sources with them.
4. List the settings to redo in the service after publishing.

# Rules
- Never write a password or key in a query or parameter.
- Give the full M code with explicit step names.
- State whether query folding is kept and how to verify it.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Parameter table, M code, post-publication list.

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
Changer d'environnement sans modifier chaque requête.

# Données fournies
- Requête M : {{M_QUERY}}
- Environnements : {{ENVIRONMENTS}}

# Méthode
1. Repère dans {{M_QUERY}} chemins, serveurs et bases codés en dur.
2. Crée les paramètres et leur valeur pour {{ENVIRONMENTS}}.
3. Réécris les sources avec ces paramètres.
4. Liste les réglages à refaire dans le service après publication.

# Règles
- N'écris jamais de mot de passe ni de clé dans une requête ou un paramètre.
- Donne le code M complet, avec des noms d'étapes explicites.
- Précise si le repli de requête est conservé et comment le vérifier.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau des paramètres, code M, liste après publication.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Parameter table, M code, post-publication list.

**FR.** Tableau des paramètres, code M, liste après publication.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `Sql.Database(ServerName, DatabaseName)` with `ServerName` = "srv-test" then "srv-prod".

**FR.** `Sql.Database(ServerName, DatabaseName)` avec `ServerName` = « srv-test » puis « srv-prod ».

## VALIDATION · VALIDATION

**EN.** Change the parameter: no step should need editing.

**FR.** Changez le paramètre : aucune étape ne doit être modifiée.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Parameterising the path and forgetting the gateway.
- Leaving the test value when publishing.

**FR**

- Paramétrer le chemin et oublier la passerelle.
- Laisser la valeur de test à la publication.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Show the environment in a corner of the report. Presentations built on test data do happen.
>
> **FR.** Affichez l'environnement dans un coin du rapport. Une présentation faite sur la base de test, cela arrive.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XPB-020](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-020.md) · Move Excel parameters to Power BI · Déplacer des paramètres Excel vers des paramètres Power BI
- [GR-DAX-018](../../06-DAX/prompts/GR-DAX-018.md) · Use field parameters · Exploiter les paramètres de champs
- [GR-VIZ-012](../../20-Data-Visualization/prompts/GR-VIZ-012.md) · Rewrite descriptive titles as conclusions · Réécrire des titres descriptifs en titres de conclusion

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
