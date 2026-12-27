# GR-DAX-015 · Detect stock-outs in DAX

### Détecter les ruptures de stock en DAX

[DAX](../README.md) · [DAX](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-DAX-015)

| Field | Value |
|---|---|
| **ID** | GR-DAX-015 |
| **CATEGORY** | DAX · Intelligent DAX |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Power BI |
| **ESTIMATED TIME** | 10 min |
| **FOR** | Power BI consultant, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Compute stock on hand at any date and count stock-out days per item.

**FR.** Calculer le stock à date et compter les jours de rupture par article.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{MODEL_SCHEMA}}` | Model schema | Schéma du modèle | Sales (*) → (1) Customer, Date, Product · Sales (*) → (1) Customer, Date, Product |
| `{{OPENING_STOCK}}` | Opening stock | Stock d'ouverture | item;quantity · article;quantité |
| `{{DATE_TABLE}}` | Date table | Table de dates | 'Date'[Date] · 'Date'[Date] |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a DAX expert who reasons in filter context before writing code.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Compute stock on hand at any date and count stock-out days per item.

# Data supplied
- Model schema: {{MODEL_SCHEMA}}
- Opening stock: {{OPENING_STOCK}}
- Date table: {{DATE_TABLE}}

# Method
1. Write stock on hand as {{OPENING_STOCK}} plus cumulative movements.
2. Count days when stock is zero or below.
3. Separate a real stock-out from negative stock, which is a posting error.
4. Compute days of cover.

# Rules
- Prefix columns with their table and leave measures unprefixed.
- Use variables and DIVIDE, and explain behaviour at total level.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Four measures, performance note, sample alert page.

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
Calculer le stock à date et compter les jours de rupture par article.

# Données fournies
- Schéma du modèle : {{MODEL_SCHEMA}}
- Stock d'ouverture : {{OPENING_STOCK}}
- Table de dates : {{DATE_TABLE}}

# Méthode
1. Écris le stock à date comme {{OPENING_STOCK}} plus le cumul des mouvements.
2. Compte les jours où le stock est inférieur ou égal à zéro.
3. Distingue rupture réelle et stock négatif, qui est une erreur de saisie.
4. Calcule les jours de couverture.

# Règles
- Préfixe les colonnes par leur table et laisse les mesures sans préfixe.
- Utilise des variables et DIVIDE, et explique le comportement au niveau du total.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Quatre mesures, note de performance, exemple de page d'alerte.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Four measures, performance note, sample alert page.

**FR.** Quatre mesures, note de performance, exemple de page d'alerte.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Stock 60, average use 15 per day: 4 days of cover, alert if supplier lead time is 10.

**FR.** Stock 60, consommation moyenne 15 par jour : couverture 4 jours, alerte si le délai fournisseur est de 10.

## VALIDATION · VALIDATION

**EN.** Replay one item's movements by hand in Excel.

**FR.** Rejouez à la main les mouvements d'un article dans Excel.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Summing stock over time.
- Ignoring movements in another unit.

**FR**

- Sommer un stock dans le temps.
- Ignorer les mouvements dans une autre unité.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Inventory.xlsx](../../datasets/Inventory.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Negative stock is never a stock-out. It is a missed movement: take it to the warehouse, not to purchasing.
>
> **FR.** Un stock négatif n'est jamais une rupture. C'est un mouvement oublié : traitez-le avec le magasin, pas avec l'approvisionnement.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-SCM-003](../../14-Supply-Chain/prompts/GR-SCM-003.md) · Analyse stock-outs · Analyser les ruptures de stock
- [GR-XLS-049](../../04-Excel/prompts/GR-XLS-049.md) · Track stock and reorder points · Suivre un stock et ses seuils de commande
- [GR-XPB-040](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-040.md) · Migrate a stock tracker to Power BI · Migrer un suivi de stock vers Power BI

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
