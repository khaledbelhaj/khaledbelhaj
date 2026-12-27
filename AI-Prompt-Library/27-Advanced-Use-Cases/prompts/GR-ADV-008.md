# GR-ADV-008 · Combine several sources to investigate a gap

### Combiner plusieurs sources pour enquêter sur un écart

[Advanced Use Cases](../README.md) · [Cas avancés](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-ADV-008)

| Field | Value |
|---|---|
| **ID** | GR-ADV-008 |
| **CATEGORY** | Advanced Use Cases · Advanced cases |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini |
| **ESTIMATED TIME** | 10 min |
| **FOR** | Data scientist, Developer, Power BI consultant |

## OBJECTIVE · OBJECTIF

**EN.** Run a quantified investigation across several files.

**FR.** Mener une enquête chiffrée à travers plusieurs fichiers.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{PROBLEM_DESCRIPTION}}` | Problem description | Description du problème | The total has been wrong since Monday · Le total est faux depuis lundi |
| `{{SOURCE_TABLES}}` | Source tables | Tables sources | Sales, Customers, Products · Sales, Customers, Products |
| `{{JOIN_KEYS}}` | Matching keys | Clés de rapprochement | Invoice number + date · Numéro de facture + date |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an applied AI engineer who measures before deploying.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Run a quantified investigation across several files.

# Data supplied
- Problem description: {{PROBLEM_DESCRIPTION}}
- Source tables: {{SOURCE_TABLES}}
- Matching keys: {{JOIN_KEYS}}

# Method
1. State three hypotheses and what each predicts.
2. Pick the data that separates them fastest.
3. Cross sources with {{JOIN_KEYS}} and record losses.
4. Keep a log: hypothesis, test, result, next step.

# Rules
- Separate calculation, done by code, from writing, done by the model.
- Plan human review of uncertain cases.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Investigation log, conclusion, confidence, check to run.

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
Mener une enquête chiffrée à travers plusieurs fichiers.

# Données fournies
- Description du problème : {{PROBLEM_DESCRIPTION}}
- Tables sources : {{SOURCE_TABLES}}
- Clés de rapprochement : {{JOIN_KEYS}}

# Méthode
1. Formule trois hypothèses et ce que chacune prédit.
2. Choisis la donnée qui les départage le plus vite.
3. Croise les sources avec {{JOIN_KEYS}} et note les pertes.
4. Tiens un journal : hypothèse, test, résultat, suite.

# Règles
- Sépare le calcul, fait par du code, et la rédaction, faite par le modèle.
- Prévois une revue humaine des cas incertains.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Journal d'enquête, conclusion, confiance, vérification à faire.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Investigation log, conclusion, confidence, check to run.

**FR.** Journal d'enquête, conclusion, confiance, vérification à faire.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Falling margin. Price hypothesis: rejected. Freight hypothesis: carrier B has billed 15% extra weight since July 2025.

**FR.** Marge en baisse. Hypothèse prix : rejetée. Hypothèse transport : le transporteur B facture 15 % de poids en plus depuis juillet 2025.

## VALIDATION · VALIDATION

**EN.** The cause found explains the amount, not just the direction.

**FR.** La cause retrouvée explique le montant, pas seulement la direction.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Falling in love with the first hypothesis.
- Forgetting rows lost in the join.

**FR**

- S'attacher à la première hypothèse.
- Oublier les lignes perdues au croisement.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Logistics.xlsx](../../datasets/Logistics.xlsx)
- [Sales.xlsx](../../datasets/Sales.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Ask each hypothesis what it forbids. That is where it falls.
>
> **FR.** Demandez à chaque hypothèse ce qu'elle interdit. C'est là qu'elle tombe.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-EXE-012](../../25-Executive-Management/prompts/GR-EXE-012.md) · Keep a decision log · Tenir un journal de décisions
- [GR-AUT-010](../../17-Automation/prompts/GR-AUT-010.md) · Write a Python script to process files · Écrire un script Python pour traiter des fichiers
- [GR-XPB-007](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-007.md) · Compare Excel and Power BI results · Comparer les résultats d'Excel et de Power BI

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
