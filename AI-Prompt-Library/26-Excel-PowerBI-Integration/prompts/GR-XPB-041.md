# GR-XPB-041 · Prepare a migration with AI without sharing your data

### Faire préparer une migration par une IA sans lui donner vos données

[Excel + Power BI](../README.md) · [Excel + Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XPB-041)

| Field | Value |
|---|---|
| **ID** | GR-XPB-041 |
| **CATEGORY** | Excel + Power BI · AI and automation |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Power BI consultant, Data analyst, Management controller, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Get AI help from structure alone.

**FR.** Obtenir l'aide de l'IA à partir de la structure seulement.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{TABLE_STRUCTURE}}` | Table structure | Structure de la table | sales(order_id, order_date, customer_id, net_amount) · sales(order_id, order_date, customer_id, net_amount) |
| `{{EXCEL_FORMULAS}}` | Excel formulas | Formules Excel | =VLOOKUP(A2,Prices!A:C,3,FALSE) · =VLOOKUP(A2,Prix!A:C,3,FALSE) |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a consultant skilled in moving from Excel to Power BI and reconciling figures.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Get AI help from structure alone.

# Data supplied
- Table structure: {{TABLE_STRUCTURE}}
- Excel formulas: {{EXCEL_FORMULAS}}

# Method
1. Describe what is needed: headers, types, formulas, volumes.
2. Generate a fictitious sample of the same shape.
3. Ask migration questions on that sample.
4. List what must be checked on real data internally.

# Rules
- State for each step whether it happens in Excel, Power Query, Power BI Desktop or the service.
- Plan a numeric reconciliation between Excel and Power BI.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Structure sheet, fictitious sample, questions, internal checks.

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
Obtenir l'aide de l'IA à partir de la structure seulement.

# Données fournies
- Structure de la table : {{TABLE_STRUCTURE}}
- Formules Excel : {{EXCEL_FORMULAS}}

# Méthode
1. Décris ce qui est nécessaire : en-têtes, types, formules, volumes.
2. Génère un échantillon fictif de même forme.
3. Pose les questions de migration sur cet échantillon.
4. Liste ce qu'il faudra vérifier sur les vraies données, en interne.

# Règles
- Précise pour chaque étape si elle se fait dans Excel, Power Query, Power BI Desktop ou le service.
- Prévois un rapprochement chiffré entre Excel et Power BI.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Fiche de structure, échantillon fictif, questions, vérifications internes.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Structure sheet, fictitious sample, questions, internal checks.

**FR.** Fiche de structure, échantillon fictif, questions, vérifications internes.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `customer_name` replaced by "Customer 001"; amounts drawn at random in the same range.

**FR.** `customer_name` remplacé par « Customer 001 » ; montants tirés au hasard dans la même plage.

## VALIDATION · VALIDATION

**EN.** No name, real amount or free comment in the message sent.

**FR.** Aucun nom, montant réel ou commentaire libre dans le message envoyé.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Pasting "just ten" real rows.
- Leaving a customer name inside a formula.

**FR**

- Coller « juste dix lignes » réelles.
- Laisser un nom de client dans une formule.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Structure is enough in most cases. Data often adds nothing but risk.
>
> **FR.** La structure suffit dans la plupart des cas. Les données n'apportent souvent que du risque.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-GOV-001](../../21-AI-Governance/prompts/GR-GOV-001.md) · Check a document before sharing it with AI · Vérifier un document avant de le partager avec une IA
- [GR-XPB-043](GR-XPB-043.md) · Have a second AI review a migration · Faire relire une migration par une seconde IA
- [GR-GOV-008](../../21-AI-Governance/prompts/GR-GOV-008.md) · React to a data leak to an AI tool · Réagir à une fuite de données vers une IA

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
