# GR-ADV-005 · Write a reproducible Python analysis script

### Écrire un script Python reproductible d'analyse

[Advanced Use Cases](../README.md) · [Cas avancés](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-ADV-005)

| Field | Value |
|---|---|
| **ID** | GR-ADV-005 |
| **CATEGORY** | Advanced Use Cases · Advanced cases |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini |
| **ESTIMATED TIME** | 10 min |
| **FOR** | Data scientist, Developer, Power BI consultant |

## OBJECTIVE · OBJECTIF

**EN.** Get a readable, checked and rerunnable script.

**FR.** Obtenir un script lisible, vérifié et réexécutable.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{BUSINESS_REQUEST}}` | Business request | Demande métier | Sales by region, returns deducted, year 2025 · Ventes par région, retours déduits, année 2025 |
| `{{TABLE_STRUCTURE}}` | Table structure | Structure de la table | sales(order_id, order_date, customer_id, net_amount) · sales(order_id, order_date, customer_id, net_amount) |
| `{{KEY_OUTPUTS}}` | Key outputs | Résultats essentiels | Total margin, closing cash · Marge totale, trésorerie finale |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an applied AI engineer who measures before deploying.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Get a readable, checked and rerunnable script.

# Data supplied
- Business request: {{BUSINESS_REQUEST}}
- Table structure: {{TABLE_STRUCTURE}}
- Key outputs: {{KEY_OUTPUTS}}

# Method
1. Structure in steps: read, check, transform, compute, export.
2. Add checks that stop the script.
3. Fix versions and random seed.
4. Explain how to run and verify it.

# Rules
- No password or personal path in the code; never overwrite input files.
- Separate calculation, done by code, from writing, done by the model.
- Plan human review of uncertain cases.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Commented script, library list, checks, command.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es ingénieur IA appliquée qui mesure avant de déployer.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Obtenir un script lisible, vérifié et réexécutable.

# Données fournies
- Demande métier : {{BUSINESS_REQUEST}}
- Structure de la table : {{TABLE_STRUCTURE}}
- Résultats essentiels : {{KEY_OUTPUTS}}

# Méthode
1. Structure en étapes : lire, contrôler, transformer, calculer, exporter.
2. Ajoute des contrôles qui arrêtent le script.
3. Fixe versions et graine aléatoire.
4. Explique comment le lancer et vérifier.

# Règles
- Aucun mot de passe ni chemin personnel dans le code ; n'écrase pas les fichiers d'entrée.
- Sépare le calcul, fait par du code, et la rédaction, faite par le modèle.
- Prévois une revue humaine des cas incertains.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Script commenté, liste des bibliothèques, contrôles, commande.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Commented script, library list, checks, command.

**FR.** Script commenté, liste des bibliothèques, contrôles, commande.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `assert df["order_id"].is_unique, "duplicate orders"` stops on the Sales file: 12 duplicates.

**FR.** `assert df["order_id"].is_unique, "duplicate orders"` s'arrête sur le fichier Sales : 12 doublons.

## VALIDATION · VALIDATION

**EN.** Two runs produce the same file.

**FR.** Deux exécutions produisent le même fichier.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Asking for a 400-line script at once.
- Running unread code.

**FR**

- Demander un script de 400 lignes d'un coup.
- Exécuter un code non lu.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Sales.xlsx](../../datasets/Sales.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Require a check that fails loudly. Silence is the worst bug.
>
> **FR.** Exigez un contrôle qui échoue bruyamment. Le silence est le pire des bugs.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-AUT-010](../../17-Automation/prompts/GR-AUT-010.md) · Write a Python script to process files · Écrire un script Python pour traiter des fichiers
- [GR-DAX-026](../../06-DAX/prompts/GR-DAX-026.md) · Write DAX control queries · Écrire des requêtes DAX de contrôle
- [GR-SQL-014](../../07-SQL/prompts/GR-SQL-014.md) · Generate a SQL test dataset · Générer un jeu de données SQL de test

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
