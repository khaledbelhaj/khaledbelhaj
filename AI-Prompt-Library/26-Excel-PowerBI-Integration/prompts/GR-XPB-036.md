# GR-XPB-036 · Generate a shared Excel and Power BI test set

### Générer un jeu de test commun Excel et Power BI

[Excel + Power BI](../README.md) · [Excel + Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XPB-036)

| Field | Value |
|---|---|
| **ID** | GR-XPB-036 |
| **CATEGORY** | Excel + Power BI · Control and reliability |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Power BI consultant, Data analyst, Management controller, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Create few rows covering many cases to test both tools.

**FR.** Créer peu de lignes qui couvrent beaucoup de cas pour tester les deux outils.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{TABLE_STRUCTURE}}` | Table structure | Structure de la table | sales(order_id, order_date, customer_id, net_amount) · sales(order_id, order_date, customer_id, net_amount) |
| `{{BUSINESS_RULES}}` | Business rules | Règles métier | A return has a negative quantity · Un retour a une quantité négative |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a consultant skilled in moving from Excel to Power BI and reconciling figures.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Create few rows covering many cases to test both tools.

# Data supplied
- Table structure: {{TABLE_STRUCTURE}}
- Business rules: {{BUSINESS_RULES}}

# Method
1. List normal and edge cases of {{BUSINESS_RULES}}.
2. Write twenty fictitious rows covering them.
3. Compute expected results by hand.
4. Prepare checks in both tools.

# Rules
- State for each step whether it happens in Excel, Power Query, Power BI Desktop or the service.
- Plan a numeric reconciliation between Excel and Power BI.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Row table, coverage, expected results.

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
Créer peu de lignes qui couvrent beaucoup de cas pour tester les deux outils.

# Données fournies
- Structure de la table : {{TABLE_STRUCTURE}}
- Règles métier : {{BUSINESS_RULES}}

# Méthode
1. Liste les cas normaux et limites de {{BUSINESS_RULES}}.
2. Écris vingt lignes fictives qui les couvrent.
3. Calcule les résultats attendus à la main.
4. Prépare les vérifications dans les deux outils.

# Règles
- Précise pour chaque étape si elle se fait dans Excel, Power Query, Power BI Desktop ou le service.
- Prévois un rapprochement chiffré entre Excel et Power BI.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau de lignes, couverture, résultats attendus.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Row table, coverage, expected results.

**FR.** Tableau de lignes, couverture, résultats attendus.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Rows: normal sale, return, zero amount, unknown customer, 29 February, duplicate.

**FR.** Lignes : vente normale, retour, montant nul, client inconnu, 29 février, doublon.

## VALIDATION · VALIDATION

**EN.** Each rule is covered by at least one row.

**FR.** Chaque règle est couverte par au moins une ligne.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Testing with 100,000 rows nobody can check.
- Using real customer data.

**FR**

- Tester avec 100 000 lignes que personne ne peut vérifier.
- Utiliser de vraies données clients.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Twenty chosen rows find more errors than a million ordinary ones.
>
> **FR.** Vingt lignes choisies trouvent plus d'erreurs qu'un million de lignes ordinaires.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XPB-007](GR-XPB-007.md) · Compare Excel and Power BI results · Comparer les résultats d'Excel et de Power BI
- [GR-XPB-031](GR-XPB-031.md) · Create an Excel vs Power BI control page · Créer une page de contrôle Excel contre Power BI
- [GR-SQL-014](../../07-SQL/prompts/GR-SQL-014.md) · Generate a SQL test dataset · Générer un jeu de données SQL de test

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
