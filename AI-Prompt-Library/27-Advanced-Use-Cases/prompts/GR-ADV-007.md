# GR-ADV-007 · Evaluate an AI assistant before go-live

### Évaluer un assistant IA avant sa mise en service

[Advanced Use Cases](../README.md) · [Cas avancés](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-ADV-007)

| Field | Value |
|---|---|
| **ID** | GR-ADV-007 |
| **CATEGORY** | Advanced Use Cases · Advanced cases |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini |
| **ESTIMATED TIME** | 11 min |
| **FOR** | Data scientist, Developer, Power BI consultant |

## OBJECTIVE · OBJECTIF

**EN.** Decide on go-live based on written tests.

**FR.** Décider d'une mise en service sur la base de tests écrits.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{ASSISTANT_MISSION}}` | Assistant's mission | Mission de l'assistant | Answer questions about expenses · Répondre aux questions sur les frais |
| `{{TEST_CASES}}` | Test cases | Cas de test | Common, incomplete, off-topic · Courant, incomplet, hors sujet |
| `{{RISK_PRIORITIES}}` | Priority risks | Risques prioritaires | Confidentiality, wrong figure · Confidentialité, erreur de chiffre |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an applied AI engineer who measures before deploying.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Decide on go-live based on written tests.

# Data supplied
- Assistant's mission: {{ASSISTANT_MISSION}}
- Test cases: {{TEST_CASES}}
- Priority risks: {{RISK_PRIORITIES}}

# Method
1. Build a test set: common, edge, off-topic, malicious.
2. Define expected answer and severe failure per case.
3. Set thresholds before testing.
4. Prepare follow-up: feedback, incidents, new tests.

# Rules
- Separate calculation, done by code, from writing, done by the model.
- Plan human review of uncertain cases.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Test set, thresholds, result sheet, decision rule.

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
Décider d'une mise en service sur la base de tests écrits.

# Données fournies
- Mission de l'assistant : {{ASSISTANT_MISSION}}
- Cas de test : {{TEST_CASES}}
- Risques prioritaires : {{RISK_PRIORITIES}}

# Méthode
1. Construis un jeu de test : courant, limite, hors sujet, malveillant.
2. Définis par cas la réponse attendue et l'échec grave.
3. Fixe les seuils avant de tester.
4. Prépare le suivi : retours, incidents, nouveaux tests.

# Règles
- Sépare le calcul, fait par du code, et la rédaction, faite par le modèle.
- Prévois une revue humaine des cas incertains.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Jeu de test, seuils, feuille de résultats, règle de décision.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Test set, thresholds, result sheet, decision rule.

**FR.** Jeu de test, seuils, feuille de résultats, règle de décision.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** 60 cases: 0 severe failure required, at least 52 passes. Result to be filled after real runs.

**FR.** 60 cas : 0 échec grave exigé, 52 réussites au moins. Résultat à remplir après essais réels.

## VALIDATION · VALIDATION

**EN.** Someone who did not build the assistant runs the tests.

**FR.** Une personne qui n'a pas construit l'assistant exécute les tests.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Setting the threshold after seeing the result.
- Counting a wrong but polite answer as a pass.

**FR**

- Fixer le seuil après avoir vu le résultat.
- Compter une réponse fausse mais polie comme réussie.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Every real incident becomes a test. Your test set must age with the assistant.
>
> **FR.** Chaque incident réel devient un test. Votre jeu de test doit vieillir avec l'assistant.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-AGT-019](../../16-AI-Agents/prompts/GR-AGT-019.md) · Build a test set for an agent · Construire un jeu de tests pour un agent
- [GR-PBI-025](../../03-Power-BI/prompts/GR-PBI-025.md) · Check a report before go-live · Vérifier un rapport avant la mise en production
- [GR-XPB-014](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-014.md) · Prepare acceptance testing for a migration · Préparer la recette fonctionnelle d'une migration

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
