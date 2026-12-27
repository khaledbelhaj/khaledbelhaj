# GR-SQL-013 · Analyse a funnel or an event sequence

### Analyser un entonnoir ou une séquence d'événements

[SQL](../README.md) · [SQL](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-SQL-013)

| Field | Value |
|---|---|
| **ID** | GR-SQL-013 |
| **CATEGORY** | SQL · Analytical queries |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Data analyst, Data scientist, Developer, Power BI consultant |

## OBJECTIVE · OBJECTIF

**EN.** Measure how many items move from one step to the next and how fast.

**FR.** Mesurer combien d'éléments passent d'une étape à la suivante et en combien de temps.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{TABLE_STRUCTURE}}` | Table structure | Structure de la table | sales(order_id, order_date, customer_id, net_amount) · sales(order_id, order_date, customer_id, net_amount) |
| `{{PROCESS_STEPS}}` | Process steps | Étapes du processus | Request, check, approval, payment · Demande, contrôle, accord, paiement |
| `{{SQL_DIALECT}}` | SQL dialect | Dialecte SQL | SQL Server · SQL Server |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a rigorous SQL analyst who watches the row count.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Measure how many items move from one step to the next and how fast.

# Data supplied
- Table structure: {{TABLE_STRUCTURE}}
- Process steps: {{PROCESS_STEPS}}
- SQL dialect: {{SQL_DIALECT}}

# Method
1. Define the event marking each of {{PROCESS_STEPS}}.
2. Choose strict or loose order and justify.
3. Write the query: volume, pass rate, median delay.
4. Exclude journeys still in progress.

# Rules
- Strictly follow the stated dialect.
- Provide read queries; any change remains a proposal to review.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Query, table by step, reading, limits.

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
Mesurer combien d'éléments passent d'une étape à la suivante et en combien de temps.

# Données fournies
- Structure de la table : {{TABLE_STRUCTURE}}
- Étapes du processus : {{PROCESS_STEPS}}
- Dialecte SQL : {{SQL_DIALECT}}

# Méthode
1. Définis l'événement qui marque chaque étape de {{PROCESS_STEPS}}.
2. Choisis ordre strict ou souple et justifie.
3. Écris la requête : volume, taux de passage, délai médian.
4. Exclus les parcours encore en cours.

# Règles
- Respecte strictement le dialecte indiqué.
- Fournis des requêtes de lecture ; toute modification reste une proposition à relire.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Requête, tableau par étape, lecture, limites.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Query, table by step, reading, limits.

**FR.** Requête, tableau par étape, lecture, limites.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Order 500, delivery 468, invoice 455: 13 deliveries without invoice, so missed revenue.

**FR.** Commande 500, livraison 468, facture 455 : 13 livraisons sans facture, donc du chiffre d'affaires oublié.

## VALIDATION · VALIDATION

**EN.** Follow five items by hand from start to finish.

**FR.** Suivez cinq éléments à la main du début à la fin.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Counting twice an item that went back.
- Concluding on yesterday's orders.

**FR**

- Compter deux fois un élément revenu en arrière.
- Conclure sur les commandes d'hier.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Look at skipped steps first. They cost more than slow ones.
>
> **FR.** Regardez d'abord les étapes sautées. Elles coûtent plus que les étapes lentes.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-EXE-004](../../25-Executive-Management/prompts/GR-EXE-004.md) · Analyse monthly performance · Analyser une performance mensuelle
- [GR-XPB-016](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-016.md) · Analyse a Power BI model from Excel · Analyser un modèle Power BI depuis Excel
- [GR-PQ-015](../../05-Power-Query/prompts/GR-PQ-015.md) · Explain an inherited M query · Expliquer une requête M héritée

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
