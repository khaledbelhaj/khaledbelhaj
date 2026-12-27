# GR-TRN-005 · Explain a hard concept in three ways

### Expliquer une notion difficile de trois façons

[Training & Education](../README.md) · [Formation](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-TRN-005)

| Field | Value |
|---|---|
| **ID** | GR-TRN-005 |
| **CATEGORY** | Training & Education · Design training |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Trainer, Human resources, Public sector |

## OBJECTIVE · OBJECTIF

**EN.** Have an image, a worked example and a definition for one concept.

**FR.** Disposer d'une image, d'un exemple chiffré et d'une définition pour un même concept.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{CONCEPT}}` | Concept to explain | Notion à expliquer | Filter context · Contexte de filtre |
| `{{LEARNER_PROFILE}}` | Learner profile | Profil des participants | 12 accountants, intermediate Excel · 12 comptables, niveau Excel moyen |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a certified trainer who has people practise before explaining.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Have an image, a worked example and a definition for one concept.

# Data supplied
- Concept to explain: {{CONCEPT}}
- Learner profile: {{LEARNER_PROFILE}}

# Method
1. Identify the most common misconception.
2. Give an everyday comparison and its limit.
3. Build an example with five data rows.
4. Write the exact definition and a check question.

# Rules
- Check every answer key yourself before giving it.
- Use fictitious examples and data only.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Misconception, image, example, definition, question.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es formateur certifié qui fait pratiquer avant d'expliquer.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Disposer d'une image, d'un exemple chiffré et d'une définition pour un même concept.

# Données fournies
- Notion à expliquer : {{CONCEPT}}
- Profil des participants : {{LEARNER_PROFILE}}

# Méthode
1. Identifie l'idée fausse la plus courante.
2. Donne une comparaison avec la vie quotidienne et sa limite.
3. Construis un exemple avec cinq lignes de données.
4. Écris la définition exacte et une question de contrôle.

# Règles
- Vérifie toi-même chaque corrigé avant de le donner.
- N'utilise que des exemples et données fictifs.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Idée fausse, image, exemple, définition, question.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Misconception, image, example, definition, question.

**FR.** Idée fausse, image, exemple, définition, question.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Filter context: the same waiter adds up, but we change the list of tables they can see.

**FR.** Contexte de filtre : le même serveur additionne, mais on change la liste des tables qu'il voit.

## VALIDATION · VALIDATION

**EN.** The participant predicts the result before seeing it.

**FR.** Le participant prédit le résultat avant de le voir.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Repeating the same explanation louder.
- Forgetting to say where the image stops.

**FR**

- Répéter la même explication plus fort.
- Oublier de dire où l'image s'arrête.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Make learners predict before showing. Surprise teaches better than a lecture.
>
> **FR.** Faites prédire avant de montrer. La surprise enseigne mieux que l'exposé.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XPB-013](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-013.md) · Produce a data dictionary from a workbook · Produire un dictionnaire de données depuis un classeur
- [GR-BIN-002](../../23-Business-Intelligence/prompts/GR-BIN-002.md) · Create a shared indicator glossary · Créer un glossaire d'indicateurs partagé
- [GR-XLS-070](../../04-Excel/prompts/GR-XLS-070.md) · Explain a long formula · Expliquer une formule longue

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
