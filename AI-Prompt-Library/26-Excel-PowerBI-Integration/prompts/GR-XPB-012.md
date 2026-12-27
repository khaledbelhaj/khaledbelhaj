# GR-XPB-012 · Audit data quality before migration

### Auditer la qualité des données avant migration

[Excel + Power BI](../README.md) · [Excel + Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XPB-012)

| Field | Value |
|---|---|
| **ID** | GR-XPB-012 |
| **CATEGORY** | Excel + Power BI · Workbook migration |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Power BI consultant, Data analyst, Management controller, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Measure the defects to fix before building anything.

**FR.** Mesurer les défauts à corriger avant de construire quoi que ce soit.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{TABLE_STRUCTURE}}` | Table structure | Structure de la table | sales(order_id, order_date, customer_id, net_amount) · sales(order_id, order_date, customer_id, net_amount) |
| `{{SAMPLE_ROWS}}` | Sample rows | Lignes d'exemple | Paste 5 to 10 fictitious rows · Coller 5 à 10 lignes fictives |
| `{{BUSINESS_RULES}}` | Business rules | Règles métier | A return has a negative quantity · Un retour a une quantité négative |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a consultant skilled in moving from Excel to Power BI and reconciling figures.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Measure the defects to fix before building anything.

# Data supplied
- Table structure: {{TABLE_STRUCTURE}}
- Sample rows: {{SAMPLE_ROWS}}
- Business rules: {{BUSINESS_RULES}}

# Method
1. Assess completeness, uniqueness, validity, consistency and freshness.
2. Size each defect in rows and amount.
3. Decide fix at source, treat or accept.
4. Set the threshold that allows migration.

# Rules
- State for each step whether it happens in Excel, Power Query, Power BI Desktop or the service.
- Plan a numeric reconciliation between Excel and Power BI.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of dimension, defect, volume, decision; "ready" or "not ready" opinion.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es consultant qui maîtrise le passage d'Excel à Power BI et la réconciliation des chiffres.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Mesurer les défauts à corriger avant de construire quoi que ce soit.

# Données fournies
- Structure de la table : {{TABLE_STRUCTURE}}
- Lignes d'exemple : {{SAMPLE_ROWS}}
- Règles métier : {{BUSINESS_RULES}}

# Méthode
1. Évalue complétude, unicité, validité, cohérence et fraîcheur.
2. Chiffre chaque défaut en lignes et en montant.
3. Décide corriger à la source, traiter ou accepter.
4. Fixe le seuil qui autorise la migration.

# Règles
- Précise pour chaque étape si elle se fait dans Excel, Power Query, Power BI Desktop ou le service.
- Prévois un rapprochement chiffré entre Excel et Power BI.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau dimension, défaut, volume, décision ; avis « prêt » ou « pas prêt ».

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of dimension, defect, volume, decision; "ready" or "not ready" opinion.

**FR.** Tableau dimension, défaut, volume, décision ; avis « prêt » ou « pas prêt ».

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** 309 rows: 14 invalid e-mails, 9 near-duplicates, 12 spellings for 4 cities. Opinion: not ready, two source fixes.

**FR.** 309 lignes : 14 e-mails invalides, 9 quasi-doublons, 12 écritures pour 4 villes. Avis : pas prêt, deux corrections à la source.

## VALIDATION · VALIDATION

**EN.** The same tests, rerun after fixing, fall under the threshold.

**FR.** Les mêmes tests, relancés après correction, passent sous le seuil.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Fixing in Power Query what the source will recreate tomorrow.
- Aiming for zero defects.

**FR**

- Corriger dans Power Query ce que la source recréera demain.
- Viser zéro défaut.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Data_Quality.xlsx](../../datasets/Data_Quality.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Migrating dirty data makes the error faster and prettier.
>
> **FR.** Migrer des données sales, c'est rendre l'erreur plus rapide et plus jolie.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-SQL-007](../../07-SQL/prompts/GR-SQL-007.md) · Write SQL data quality tests · Écrire des tests de qualité de données en SQL
- [GR-PBI-002](../../03-Power-BI/prompts/GR-PBI-002.md) · Audit a model's relationships · Auditer les relations d'un modèle
- [GR-AGT-011](../../16-AI-Agents/prompts/GR-AGT-011.md) · Data quality agent · Agent de contrôle qualité des données

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
