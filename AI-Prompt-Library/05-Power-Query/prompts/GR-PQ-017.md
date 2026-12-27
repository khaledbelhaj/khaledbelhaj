# GR-PQ-017 · Merge queries without multiplying rows

### Fusionner des requêtes sans multiplier les lignes

[Power Query](../README.md) · [Power Query](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PQ-017)

| Field | Value |
|---|---|
| **ID** | GR-PQ-017 |
| **CATEGORY** | Power Query · Power Query |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Power BI consultant, Data analyst, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Choose the right join and prove that the grain is preserved.

**FR.** Choisir la bonne jointure et prouver que le grain est conservé.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{LIST_A}}` | List A | Liste A | Customers from the sales system · Clients du logiciel de vente |
| `{{LIST_B}}` | List B | Liste B | Customers from accounting · Clients de la comptabilité |
| `{{JOIN_KEYS}}` | Matching keys | Clés de rapprochement | Invoice number + date · Numéro de facture + date |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a Power Query specialist who writes clear, robust M code.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Choose the right join and prove that the grain is preserved.

# Data supplied
- List A: {{LIST_A}}
- List B: {{LIST_B}}
- Matching keys: {{JOIN_KEYS}}

# Method
1. Check the uniqueness of {{JOIN_KEYS}} in {{LIST_B}}.
2. Explain the right join type and what happens to unmatched rows.
3. Write the merge, then the row count check.
4. List keys missing on either side.

# Rules
- Give the full M code with explicit step names.
- State whether query folding is kept and how to verify it.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Reasoned choice, M code, missing-keys table.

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
Choisir la bonne jointure et prouver que le grain est conservé.

# Données fournies
- Liste A : {{LIST_A}}
- Liste B : {{LIST_B}}
- Clés de rapprochement : {{JOIN_KEYS}}

# Méthode
1. Vérifie l'unicité des clés {{JOIN_KEYS}} dans {{LIST_B}}.
2. Explique le type de jointure adapté et ce que deviennent les lignes sans correspondance.
3. Écris la fusion puis le contrôle du nombre de lignes.
4. Liste les clés absentes des deux côtés.

# Règles
- Donne le code M complet, avec des noms d'étapes explicites.
- Précise si le repli de requête est conservé et comment le vérifier.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Choix argumenté, code M, tableau des clés manquantes.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Reasoned choice, M code, missing-keys table.

**FR.** Choix argumenté, code M, tableau des clés manquantes.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Table A: 1,000 rows. After merging: 1,014. Cause: 14 duplicate keys in table B.

**FR.** Table A : 1 000 lignes. Après fusion : 1 014. Cause : 14 clés en double dans la table B.

## VALIDATION · VALIDATION

**EN.** A left outer join on a unique key keeps exactly A's row count.

**FR.** Une jointure externe gauche sur clé unique garde exactement le nombre de lignes de A.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Deduplicating B at random to "fix" it.
- Ignoring case and spaces in keys.

**FR**

- Dédoublonner B au hasard pour « réparer ».
- Ignorer la casse et les espaces dans les clés.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Count before, count after. It is the cheapest check in the whole chain.
>
> **FR.** Comptez avant, comptez après. C'est le contrôle le moins cher de toute la chaîne.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-065](../../04-Excel/prompts/GR-XLS-065.md) · Join two tables without VLOOKUP · Fusionner deux tableaux sans RECHERCHEV
- [GR-SQL-002](../../07-SQL/prompts/GR-SQL-002.md) · Deduplicate a table with a clear rule · Dédoublonner une table avec une règle claire
- [GR-SQL-010](../../07-SQL/prompts/GR-SQL-010.md) · Find missing records between two tables · Trouver les enregistrements manquants entre deux tables

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
