# GR-XPB-040 · Migrate a stock tracker to Power BI

### Migrer un suivi de stock vers Power BI

[Excel + Power BI](../README.md) · [Excel + Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XPB-040)

| Field | Value |
|---|---|
| **ID** | GR-XPB-040 |
| **CATEGORY** | Excel + Power BI · Control and reliability |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Power BI consultant, Data analyst, Management controller, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Move from a stock sheet to a reliable movement model.

**FR.** Passer d'une feuille de stock à un modèle de mouvements fiable.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{TABLE_STRUCTURE}}` | Table structure | Structure de la table | sales(order_id, order_date, customer_id, net_amount) · sales(order_id, order_date, customer_id, net_amount) |
| `{{OPENING_STOCK}}` | Opening stock | Stock d'ouverture | item;quantity · article;quantité |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a consultant skilled in moving from Excel to Power BI and reconciling figures.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Move from a stock sheet to a reliable movement model.

# Data supplied
- Table structure: {{TABLE_STRUCTURE}}
- Opening stock: {{OPENING_STOCK}}

# Method
1. Separate stock snapshots from movements.
2. Rebuild stock at date from {{OPENING_STOCK}}.
3. Handle units and count adjustments.
4. Compare with three known snapshots.

# Rules
- State for each step whether it happens in Excel, Power Query, Power BI Desktop or the service.
- Plan a numeric reconciliation between Excel and Power BI.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Model, measures, anomalies, three-date check.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es consultant qui maîtrise le passage d'Excel à Power BI et la réconciliation des chiffres.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Passer d'une feuille de stock à un modèle de mouvements fiable.

# Données fournies
- Structure de la table : {{TABLE_STRUCTURE}}
- Stock d'ouverture : {{OPENING_STOCK}}

# Méthode
1. Distingue photos de stock et mouvements.
2. Reconstruis le stock à date depuis {{OPENING_STOCK}}.
3. Traite unités et corrections d'inventaire.
4. Compare à trois photos connues.

# Règles
- Précise pour chaque étape si elle se fait dans Excel, Power Query, Power BI Desktop ou le service.
- Prévois un rapprochement chiffré entre Excel et Power BI.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Modèle, mesures, anomalies, contrôle à trois dates.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Model, measures, anomalies, three-date check.

**FR.** Modèle, mesures, anomalies, contrôle à trois dates.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** I063 drops to -37 on 18 December: the model reveals what the sheet had set to zero.

**FR.** I063 passe à -37 le 18/12 : le modèle révèle ce que la feuille avait mis à zéro.

## VALIDATION · VALIDATION

**EN.** Computed stock = counted stock on ten items.

**FR.** Stock calculé = stock compté sur dix articles.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Migrating the "current stock" column alone.
- Fixing a negative with an unexplained adjustment.

**FR**

- Migrer la colonne « stock actuel » seule.
- Corriger un négatif par un ajustement sans cause.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Inventory.xlsx](../../datasets/Inventory.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Snapshots say how much, movements say why. Keep both.
>
> **FR.** Les photos disent combien, les mouvements disent pourquoi. Gardez les deux.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-SCM-005](../../14-Supply-Chain/prompts/GR-SCM-005.md) · Check stock movements · Contrôler les mouvements de stock
- [GR-DAX-015](../../06-DAX/prompts/GR-DAX-015.md) · Detect stock-outs in DAX · Détecter les ruptures de stock en DAX
- [GR-XLS-049](../../04-Excel/prompts/GR-XLS-049.md) · Track stock and reorder points · Suivre un stock et ses seuils de commande

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
