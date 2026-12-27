# GR-ADV-003 · Classify support tickets at scale

### Classer des tickets de support à grande échelle

[Advanced Use Cases](../README.md) · [Cas avancés](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-ADV-003)

| Field | Value |
|---|---|
| **ID** | GR-ADV-003 |
| **CATEGORY** | Advanced Use Cases · Advanced cases |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini |
| **ESTIMATED TIME** | 10 min |
| **FOR** | Data scientist, Developer, Power BI consultant |

## OBJECTIVE · OBJECTIF

**EN.** Assign category and priority with measured quality.

**FR.** Attribuer catégorie et priorité avec une qualité mesurée.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{COMMENT_LIST}}` | Comments to analyse | Commentaires à analyser | Paste 100 comments without names · Coller 100 commentaires sans nom |
| `{{CATEGORY_LIST}}` | Category list | Liste des catégories | Billing, delivery, technical, other · Facturation, livraison, technique, autre |
| `{{EVALUATION_CRITERIA}}` | Evaluation criteria | Critères d'évaluation | Accuracy, clarity, sources · Exactitude, clarté, sources |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an applied AI engineer who measures before deploying.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Assign category and priority with measured quality.

# Data supplied
- Comments to analyse: {{COMMENT_LIST}}
- Category list: {{CATEGORY_LIST}}
- Evaluation criteria: {{EVALUATION_CRITERIA}}

# Method
1. Define each category with an example and a counter-example.
2. Add "uncertain" as a possible output.
3. Write the prompt with one output line per ticket.
4. Measure accuracy per category on a verified sample.

# Rules
- Separate calculation, done by code, from writing, done by the model.
- Plan human review of uncertain cases.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Definitions, prompt, empty error matrix, usage threshold.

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
Attribuer catégorie et priorité avec une qualité mesurée.

# Données fournies
- Commentaires à analyser : {{COMMENT_LIST}}
- Liste des catégories : {{CATEGORY_LIST}}
- Critères d'évaluation : {{EVALUATION_CRITERIA}}

# Méthode
1. Définis chaque catégorie avec un exemple et un contre-exemple.
2. Ajoute « incertain » comme sortie possible.
3. Écris le prompt avec sortie d'une ligne par ticket.
4. Mesure la justesse par catégorie sur un échantillon vérifié.

# Règles
- Sépare le calcul, fait par du code, et la rédaction, faite par le modèle.
- Prévois une revue humaine des cas incertains.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Définitions, prompt, matrice d'erreurs vide, seuil d'usage.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Definitions, prompt, empty error matrix, usage threshold.

**FR.** Définitions, prompt, matrice d'erreurs vide, seuil d'usage.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "Billing" and "Refund" confused: merge or redefine.

**FR.** « Facturation » et « Remboursement » confondus : fusionner ou redéfinir.

## VALIDATION · VALIDATION

**EN.** 200 tickets also classified by a person.

**FR.** 200 tickets classés aussi par une personne.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Announcing overall accuracy hiding a failed category.
- Treating an uncertain result as certain.

**FR**

- Annoncer une justesse globale qui cache une catégorie ratée.
- Traiter comme sûr un résultat incertain.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Customer_Service.xlsx](../../datasets/Customer_Service.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** The "uncertain" output is your best friend. Measure its rate.
>
> **FR.** La sortie « incertain » est votre meilleure amie. Mesurez son taux.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-ENG-016](../../02-Prompt-Engineering/prompts/GR-ENG-016.md) · Choose the right output format · Choisir le bon format de sortie
- [GR-PBI-029](../../03-Power-BI/prompts/GR-PBI-029.md) · Prepare a useful Power BI support ticket · Préparer un ticket de support Power BI utile
- [GR-PAU-009](../../18-Power-Automate/prompts/GR-PAU-009.md) · Add AI to a flow with control · Ajouter l'IA dans un flux avec contrôle

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
