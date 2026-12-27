# GR-DAX-014 · Measure customer retention and churn

### Mesurer la rétention et l'attrition clients

[DAX](../README.md) · [DAX](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-DAX-014)

| Field | Value |
|---|---|
| **ID** | GR-DAX-014 |
| **CATEGORY** | DAX · Intelligent DAX |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Power BI |
| **ESTIMATED TIME** | 10 min |
| **FOR** | Power BI consultant, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Count retained, new, lost and reactivated customers with rules that do not overlap.

**FR.** Compter clients conservés, nouveaux, perdus et réactivés avec des règles sans chevauchement.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{MODEL_SCHEMA}}` | Model schema | Schéma du modèle | Sales (*) → (1) Customer, Date, Product · Sales (*) → (1) Customer, Date, Product |
| `{{INACTIVITY_RULE}}` | Inactivity rule | Règle d'inactivité | No movement for 180 days · Aucun mouvement depuis 180 jours |
| `{{DATE_TABLE}}` | Date table | Table de dates | 'Date'[Date] · 'Date'[Date] |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a DAX expert who reasons in filter context before writing code.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Count retained, new, lost and reactivated customers with rules that do not overlap.

# Data supplied
- Model schema: {{MODEL_SCHEMA}}
- Inactivity rule: {{INACTIVITY_RULE}}
- Date table: {{DATE_TABLE}}

# Method
1. Write a mutually exclusive definition of each status from {{INACTIVITY_RULE}}.
2. Turn each status into a measure with EXCEPT and INTERSECT.
3. Check the equation: active = retained + new + reactivated.
4. Flag the effect of a history that is too short.

# Rules
- Prefix columns with their table and leave measures unprefixed.
- Use variables and DIVIDE, and explain behaviour at total level.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Definitions table, four measures, control equation.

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
Compter clients conservés, nouveaux, perdus et réactivés avec des règles sans chevauchement.

# Données fournies
- Schéma du modèle : {{MODEL_SCHEMA}}
- Règle d'inactivité : {{INACTIVITY_RULE}}
- Table de dates : {{DATE_TABLE}}

# Méthode
1. Écris une définition exclusive de chaque statut à partir de {{INACTIVITY_RULE}}.
2. Traduis chaque statut en mesure avec EXCEPT et INTERSECT.
3. Vérifie l'équation : actifs = conservés + nouveaux + réactivés.
4. Signale l'effet d'un historique trop court.

# Règles
- Préfixe les colonnes par leur table et laisse les mesures sans préfixe.
- Utilise des variables et DIVIDE, et explique le comportement au niveau du total.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau des définitions, quatre mesures, équation de contrôle.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Definitions table, four measures, control equation.

**FR.** Tableau des définitions, quatre mesures, équation de contrôle.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Active in March: 120. Retained 90, new 20, reactivated 10. Total 120, the equation holds.

**FR.** Actifs en mars : 120. Conservés 90, nouveaux 20, réactivés 10. Total 120, l'équation tient.

## VALIDATION · VALIDATION

**EN.** Test the equation on three months, including the first in the history.

**FR.** Testez l'équation sur trois mois, dont le premier de l'historique.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Calling a yearly buyer "lost" after 30 days.
- Counting a reactivated customer as new.

**FR**

- Appeler « perdu » un client à achat annuel après 30 jours.
- Compter un réactivé comme nouveau.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Sales.xlsx](../../datasets/Sales.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Have sales approve the inactivity rule before writing a single line of DAX.
>
> **FR.** Faites valider la règle d'inactivité par le commerce avant d'écrire une ligne de DAX.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-DAX-012](GR-DAX-012.md) · Analyse customer cohorts · Analyser les cohortes de clients
- [GR-SAL-005](../../12-Sales-Marketing/prompts/GR-SAL-005.md) · Find relevant cross-sales · Trouver des ventes complémentaires pertinentes
- [GR-XPB-031](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-031.md) · Create an Excel vs Power BI control page · Créer une page de contrôle Excel contre Power BI

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
