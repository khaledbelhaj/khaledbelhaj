# GR-BIN-005 · Build a data quality plan

### Construire un plan de qualité des données

[Business Intelligence](../README.md) · [Informatique décisionnelle](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-BIN-005)

| Field | Value |
|---|---|
| **ID** | GR-BIN-005 |
| **CATEGORY** | Business Intelligence · Quality and adoption |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Power BI consultant, Data analyst, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Choose a few useful checks with owner and correction time.

**FR.** Choisir quelques contrôles utiles, avec responsable et délai de correction.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{SOURCE_TABLES}}` | Source tables | Tables sources | Sales, Customers, Products · Sales, Customers, Products |
| `{{KNOWN_ISSUES}}` | Known issues | Problèmes connus | September file often late · Fichier de septembre souvent en retard |
| `{{DECISION_LIST}}` | Decisions to inform | Décisions à éclairer | Hire, change supplier · Recruter, changer de fournisseur |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a BI architect who chooses the simplest solution.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Choose a few useful checks with owner and correction time.

# Data supplied
- Source tables: {{SOURCE_TABLES}}
- Known issues: {{KNOWN_ISSUES}}
- Decisions to inform: {{DECISION_LIST}}

# Method
1. Start from decisions hurt by wrong data.
2. Write one measurable rule per risk.
3. Place the check as close to entry as possible.
4. Plan who corrects, where and when.

# Rules
- Start from decisions to be made, not tools.
- Refer to dated official pages for prices, limits and licences.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of risk, rule, threshold, place, owner, time.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es architecte décisionnel qui choisit la solution la plus simple.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Choisir quelques contrôles utiles, avec responsable et délai de correction.

# Données fournies
- Tables sources : {{SOURCE_TABLES}}
- Problèmes connus : {{KNOWN_ISSUES}}
- Décisions à éclairer : {{DECISION_LIST}}

# Méthode
1. Pars des décisions qui souffrent d'une donnée fausse.
2. Écris une règle mesurable par risque.
3. Place le contrôle au plus près de la saisie.
4. Prévois qui corrige, où et quand.

# Règles
- Pars des décisions à prendre, pas des outils.
- Renvoie aux pages officielles datées pour les prix, limites et licences.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Table risque, règle, seuil, lieu, responsable, délai.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of risk, rule, threshold, place, owner, time.

**FR.** Table risque, règle, seuil, lieu, responsable, délai.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** 14 empty or invalid e-mails in 300 rows: check in the form, not in the report.

**FR.** 14 e-mails vides ou invalides sur 300 lignes : contrôle dans le formulaire, pas dans le rapport.

## VALIDATION · VALIDATION

**EN.** The error rate falls at the source, not just in the report.

**FR.** Le taux d'erreur baisse à la source, pas seulement dans le rapport.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Fixing in Power BI what returns daily.
- Measuring a hundred rules.

**FR**

- Corriger dans Power BI ce qui revient chaque jour.
- Mesurer cent règles.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Data_Quality.xlsx](../../datasets/Data_Quality.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Fixing downstream is bailing water without closing the tap.
>
> **FR.** Corriger en aval, c'est vider l'eau sans fermer le robinet.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-AGT-011](../../16-AI-Agents/prompts/GR-AGT-011.md) · Data quality agent · Agent de contrôle qualité des données
- [GR-SQL-007](../../07-SQL/prompts/GR-SQL-007.md) · Write SQL data quality tests · Écrire des tests de qualité de données en SQL
- [GR-CTL-013](../../10-Management-Control/prompts/GR-CTL-013.md) · Design a management dashboard · Concevoir un tableau de bord de gestion

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
