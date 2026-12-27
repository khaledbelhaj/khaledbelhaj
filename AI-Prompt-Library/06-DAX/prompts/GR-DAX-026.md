# GR-DAX-026 · Write DAX control queries

### Écrire des requêtes DAX de contrôle

[DAX](../README.md) · [DAX](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-DAX-026)

| Field | Value |
|---|---|
| **ID** | GR-DAX-026 |
| **CATEGORY** | DAX · Intelligent DAX |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Power BI |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Power BI consultant, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Check a model with DAX queries, without building visuals.

**FR.** Vérifier un modèle avec des requêtes DAX, sans créer de visuel.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{MODEL_SCHEMA}}` | Model schema | Schéma du modèle | Sales (*) → (1) Customer, Date, Product · Sales (*) → (1) Customer, Date, Product |
| `{{CONTROL_POINTS}}` | Control points | Points de contrôle | Total equal to accounting · Total égal à la comptabilité |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a DAX expert who reasons in filter context before writing code.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Check a model with DAX queries, without building visuals.

# Data supplied
- Model schema: {{MODEL_SCHEMA}}
- Control points: {{CONTROL_POINTS}}

# Method
1. Turn each item of {{CONTROL_POINTS}} into an EVALUATE query.
2. Add a "status" column saying pass or check.
3. Group the checks in one readable script.
4. State the expected result of each.

# Rules
- Prefix columns with their table and leave measures unprefixed.
- Use variables and DIVIDE, and explain behaviour at total level.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Commented DAX script, table of expected results.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es expert DAX qui raisonne en contexte de filtre avant d'écrire du code.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Vérifier un modèle avec des requêtes DAX, sans créer de visuel.

# Données fournies
- Schéma du modèle : {{MODEL_SCHEMA}}
- Points de contrôle : {{CONTROL_POINTS}}

# Méthode
1. Traduis chaque point de {{CONTROL_POINTS}} en requête EVALUATE.
2. Ajoute une colonne « statut » qui dit conforme ou à vérifier.
3. Regroupe les contrôles dans un seul script lisible.
4. Précise le résultat attendu de chacun.

# Règles
- Préfixe les colonnes par leur table et laisse les mesures sans préfixe.
- Utilise des variables et DIVIDE, et explique le comportement au niveau du total.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Script DAX commenté, tableau des attendus.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Commented DAX script, table of expected results.

**FR.** Script DAX commenté, tableau des attendus.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Orphan keys: `EVALUATE ROW("Orphans", COUNTROWS(EXCEPT(VALUES(Sales[product_id]), VALUES(Products[product_id]))))`, expected blank.

**FR.** Clés orphelines : `EVALUATE ROW("Orphans", COUNTROWS(EXCEPT(VALUES(Sales[product_id]), VALUES(Products[product_id]))))`, attendu vide.

## VALIDATION · VALIDATION

**EN.** Plant a deliberate anomaly: the check must find it.

**FR.** Introduisez une anomalie volontaire : le contrôle doit la trouver.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Writing checks that always pass.
- Running the script only once, at delivery.

**FR**

- Écrire des contrôles qui réussissent toujours.
- Lancer le script une fois, à la livraison seulement.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Sales.xlsx](../../datasets/Sales.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** A check that has never failed has not yet proved that it works.
>
> **FR.** Un contrôle qui n'a jamais échoué n'a pas encore prouvé qu'il marche.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-ADV-005](../../27-Advanced-Use-Cases/prompts/GR-ADV-005.md) · Write a reproducible Python analysis script · Écrire un script Python reproductible d'analyse
- [GR-DAX-001](GR-DAX-001.md) · Write a DAX measure together with its tests · Écrire une mesure DAX accompagnée de ses tests
- [GR-AUT-004](../../17-Automation/prompts/GR-AUT-004.md) · Write an Office Script for Excel on the web · Écrire un Office Script pour Excel sur le web

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
