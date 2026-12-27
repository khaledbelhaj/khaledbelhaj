# GR-SQL-012 · Make an update query safe

### Sécuriser une requête de modification

[SQL](../README.md) · [SQL](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-SQL-012)

| Field | Value |
|---|---|
| **ID** | GR-SQL-012 |
| **CATEGORY** | SQL · Analytical queries |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Data analyst, Data scientist, Developer, Power BI consultant |

## OBJECTIVE · OBJECTIF

**EN.** Prepare a controlled, reversible UPDATE or DELETE.

**FR.** Préparer un UPDATE ou un DELETE contrôlé et réversible.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{CHANGE_REQUEST}}` | Change requested | Changement demandé | Replace Mktg with Marketing · Remplacer Mktg par Marketing |
| `{{TABLE_STRUCTURE}}` | Table structure | Structure de la table | sales(order_id, order_date, customer_id, net_amount) · sales(order_id, order_date, customer_id, net_amount) |
| `{{SQL_DIALECT}}` | SQL dialect | Dialecte SQL | SQL Server · SQL Server |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a rigorous SQL analyst who watches the row count.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Prepare a controlled, reversible UPDATE or DELETE.

# Data supplied
- Change requested: {{CHANGE_REQUEST}}
- Table structure: {{TABLE_STRUCTURE}}
- SQL dialect: {{SQL_DIALECT}}

# Method
1. Write the SELECT showing targeted rows and their count first.
2. Prepare a backup of current values.
3. Write the change in a transaction with a count check.
4. Provide the rollback script.

# Rules
- Do not run anything: this script must be reviewed by the database administrator.
- Strictly follow the stated dialect.
- Provide read queries; any change remains a proposal to review.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Four blocks: preview, backup, change, rollback.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es analyste SQL rigoureux qui surveille le nombre de lignes.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Préparer un UPDATE ou un DELETE contrôlé et réversible.

# Données fournies
- Changement demandé : {{CHANGE_REQUEST}}
- Structure de la table : {{TABLE_STRUCTURE}}
- Dialecte SQL : {{SQL_DIALECT}}

# Méthode
1. Écris d'abord le SELECT qui montre les lignes visées et leur nombre.
2. Prépare la sauvegarde des valeurs actuelles.
3. Écris la modification dans une transaction avec contrôle du nombre.
4. Fournis le script de retour arrière.

# Règles
- N'exécute rien : ce script est à relire par l'administrateur de la base.
- Respecte strictement le dialecte indiqué.
- Fournis des requêtes de lecture ; toute modification reste une proposition à relire.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Quatre blocs : aperçu, sauvegarde, modification, retour arrière.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Four blocks: preview, backup, change, rollback.

**FR.** Quatre blocs : aperçu, sauvegarde, modification, retour arrière.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Expected: 8 "Mktg" rows. If the count differs, ROLLBACK.

**FR.** Attendu : 8 lignes « Mktg ». Si le nombre diffère, ROLLBACK.

## VALIDATION · VALIDATION

**EN.** The rollback has been tried on a copy.

**FR.** Le retour arrière a été essayé sur une copie.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Running UPDATE without WHERE.
- Testing in production.

**FR**

- Lancer l'UPDATE sans WHERE.
- Tester en production.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Budget_vs_Actual.xlsx](../../datasets/Budget_vs_Actual.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Write the expected row count before running. If it does not match, stop everything.
>
> **FR.** Écrivez le nombre de lignes attendu avant de lancer. S'il ne tombe pas juste, arrêtez tout.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-AUT-001](../../17-Automation/prompts/GR-AUT-001.md) · Write a safe, commented VBA macro · Écrire une macro VBA sûre et commentée
- [GR-PUB-008](../../24-Public-Sector/prompts/GR-PUB-008.md) · Publish useful open data · Publier des données ouvertes utiles
- [GR-AUT-010](../../17-Automation/prompts/GR-AUT-010.md) · Write a Python script to process files · Écrire un script Python pour traiter des fichiers

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
