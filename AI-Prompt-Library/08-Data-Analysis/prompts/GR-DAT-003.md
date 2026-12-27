# GR-DAT-003 · Spot outliers and interpret them

### Repérer des valeurs aberrantes et les interpréter

[Data Analysis](../README.md) · [Analyse de données](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-DAT-003)

| Field | Value |
|---|---|
| **ID** | GR-DAT-003 |
| **CATEGORY** | Data Analysis · Explore and understand |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Data analyst, Data scientist, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Tell entry errors, rare cases and important signals apart.

**FR.** Distinguer erreur de saisie, cas rare et signal important.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{DATA_COLUMN}}` | Column studied | Colonne étudiée | unit_price · unit_price |
| `{{DATA_DESCRIPTION}}` | Data description | Description des données | 3,000 orders, 8 columns, 2024-2025 · 3 000 commandes, 8 colonnes, 2024-2025 |
| `{{BUSINESS_RULES}}` | Business rules | Règles métier | A return has a negative quantity · Un retour a une quantité négative |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a careful data analyst who separates fact from hypothesis.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Tell entry errors, rare cases and important signals apart.

# Data supplied
- Column studied: {{DATA_COLUMN}}
- Data description: {{DATA_DESCRIPTION}}
- Business rules: {{BUSINESS_RULES}}

# Method
1. Choose a method suited to the shape of the distribution.
2. Compare within the same group, not overall.
3. Classify each case: likely error, rare but true, to review.
4. State the effect of removing them on the conclusion.

# Rules
- State the size of the groups compared.
- Present a correlation as an association, never as a proven cause.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Method, classified cases, removal effect, questions to ask.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es analyste de données prudent, qui sépare fait et hypothèse.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Distinguer erreur de saisie, cas rare et signal important.

# Données fournies
- Colonne étudiée : {{DATA_COLUMN}}
- Description des données : {{DATA_DESCRIPTION}}
- Règles métier : {{BUSINESS_RULES}}

# Méthode
1. Choisis une méthode adaptée à la forme de la distribution.
2. Compare au sein du même groupe, pas au total.
3. Classe chaque cas : erreur probable, rare mais vrai, à examiner.
4. Indique l'effet de leur retrait sur la conclusion.

# Règles
- Indique la taille des groupes comparés.
- Présente une corrélation comme une association, jamais comme une cause prouvée.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Méthode, cas classés, effet du retrait, questions à poser.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Method, classified cases, removal effect, questions to ask.

**FR.** Méthode, cas classés, effet du retrait, questions à poser.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** A price of 184.30 instead of about 320 on 21 orders, all for P11: not a typo, a discount below cost (204.80).

**FR.** Un prix de 184,30 au lieu d'environ 320 dans 21 commandes, toutes sur P11 : pas une faute de frappe, une remise sous le coût (204,80).

## VALIDATION · VALIDATION

**EN.** Go back to the source document for three cases.

**FR.** Retournez au document d'origine pour trois cas.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Deleting everything beyond three standard deviations.
- Looking for high values and forgetting low ones.

**FR**

- Supprimer tout ce qui dépasse trois écarts types.
- Chercher les valeurs hautes et oublier les basses.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Sales.xlsx](../../datasets/Sales.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** The odd value is often the most interesting one in the file.
>
> **FR.** La valeur étrange est souvent la plus intéressante du fichier.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-061](../../04-Excel/prompts/GR-XLS-061.md) · Analyse a series with quartiles and outliers · Analyser une série par quartiles et valeurs extrêmes
- [GR-SCM-006](../../14-Supply-Chain/prompts/GR-SCM-006.md) · Forecast an item's consumption · Prévoir la consommation d'un article
- [GR-XLS-043](../../04-Excel/prompts/GR-XLS-043.md) · Spot unusual journal entries · Repérer des écritures atypiques

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
