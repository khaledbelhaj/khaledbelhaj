# GR-VIZ-006 · Organise navigation in a multi-page report

### Organiser la navigation d'un rapport de plusieurs pages

[Data Visualization](../README.md) · [Visualisation de données](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-VIZ-006)

| Field | Value |
|---|---|
| **ID** | GR-VIZ-006 |
| **CATEGORY** | Data Visualization · Design and data storytelling |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Power BI consultant, Data analyst, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Let users go from finding to cause in three clicks at most.

**FR.** Permettre d'aller du constat à la cause en trois clics au plus.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{PAGE_LIST}}` | Page list | Liste des pages | Summary, Customers, Products · Synthèse, Clients, Produits |
| `{{USER_QUESTIONS}}` | User questions | Questions des utilisateurs | How much did we sell in March? · Combien avons-nous vendu en mars ? |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a data designer who puts the reader's question before decoration.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Let users go from finding to cause in three clicks at most.

# Data supplied
- Page list: {{PAGE_LIST}}
- User questions: {{USER_QUESTIONS}}

# Method
1. Group {{PAGE_LIST}} by question, not by data source.
2. Trace the reading path for each item in {{USER_QUESTIONS}}.
3. Choose tabs, menu, drillthrough or tooltip for each step.
4. Define page names, back button and filter state.

# Rules
- Justify each visual by the question it answers.
- Never use colour as the only way to convey information.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Site map in Mermaid, path table, filter rules.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es designer de données qui place la question du lecteur avant la décoration.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Permettre d'aller du constat à la cause en trois clics au plus.

# Données fournies
- Liste des pages : {{PAGE_LIST}}
- Questions des utilisateurs : {{USER_QUESTIONS}}

# Méthode
1. Regroupe {{PAGE_LIST}} par question et non par source de données.
2. Trace le parcours de lecture pour chaque question de {{USER_QUESTIONS}}.
3. Choisis entre onglets, menu, extraction et info-bulle pour chaque passage.
4. Définis noms de pages, retour et état des filtres.

# Règles
- Justifie chaque visuel par la question à laquelle il répond.
- N'utilise jamais la couleur comme seul moyen de transmettre une information.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Plan du site en Mermaid, tableau des parcours, règles de filtre.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Site map in Mermaid, path table, filter rules.

**FR.** Plan du site en Mermaid, tableau des parcours, règles de filtre.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Overview, right-click "Support", drillthrough to "Leavers by team", back button.

**FR.** Vue d'ensemble, clic droit sur « Support », extraction vers « Départs par équipe », bouton retour.

## VALIDATION · VALIDATION

**EN.** A new user finds three answers without help.

**FR.** Un nouvel utilisateur trouve trois réponses sans aide.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Creating a button for every page.
- Losing filters when changing page.

**FR**

- Créer un bouton pour chaque page.
- Perdre les filtres en changeant de page.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Count the clicks to the cause. Beyond three, people go back to Excel.
>
> **FR.** Comptez les clics jusqu'à la cause. Au-delà de trois, on revient à Excel.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XPB-010](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-010.md) · Design an Excel, SharePoint and Power BI architecture · Dessiner l'architecture Excel, SharePoint et Power BI
- [GR-XLS-063](../../04-Excel/prompts/GR-XLS-063.md) · Replace a monthly copy-paste with Power Query · Remplacer un copier-coller mensuel par Power Query
- [GR-XPB-047](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-047.md) · Create a switch guide for a migrated report · Créer un guide de passage pour un rapport migré

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
