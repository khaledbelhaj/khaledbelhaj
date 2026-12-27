# GR-XPB-031 · Create an Excel vs Power BI control page

### Créer une page de contrôle Excel contre Power BI

[Excel + Power BI](../README.md) · [Excel + Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XPB-031)

| Field | Value |
|---|---|
| **ID** | GR-XPB-031 |
| **CATEGORY** | Excel + Power BI · Control and reliability |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Power BI consultant, Data analyst, Management controller, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Permanently display gaps between source and report.

**FR.** Afficher en permanence les écarts entre source et rapport.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{REFERENCE_TOTALS}}` | Reference totals | Totaux de référence | 2025 sales: 3,208,524 · Ventes 2025 : 3 208 524 |
| `{{CONTROL_POINTS}}` | Control points | Points de contrôle | Total equal to accounting · Total égal à la comptabilité |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a consultant skilled in moving from Excel to Power BI and reconciling figures.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Permanently display gaps between source and report.

# Data supplied
- Reference totals: {{REFERENCE_TOTALS}}
- Control points: {{CONTROL_POINTS}}

# Method
1. Choose five totals from {{REFERENCE_TOTALS}} covering the essentials.
2. Load them through a path different from the model.
3. Write gap and status measures.
4. Define who is notified.

# Rules
- State for each step whether it happens in Excel, Power Query, Power BI Desktop or the service.
- Plan a numeric reconciliation between Excel and Power BI.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Structure, measures, mock-up, alert rule.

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
Afficher en permanence les écarts entre source et rapport.

# Données fournies
- Totaux de référence : {{REFERENCE_TOTALS}}
- Points de contrôle : {{CONTROL_POINTS}}

# Méthode
1. Choisis cinq totaux de {{REFERENCE_TOTALS}} qui couvrent l'essentiel.
2. Charge-les par un circuit différent du modèle.
3. Écris les mesures d'écart et de statut.
4. Définis qui est prévenu.

# Règles
- Précise pour chaque étape si elle se fait dans Excel, Power Query, Power BI Desktop ou le service.
- Prévois un rapprochement chiffré entre Excel et Power BI.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Structure, mesures, maquette, règle d'alerte.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Structure, measures, mock-up, alert rule.

**FR.** Structure, mesures, maquette, règle d'alerte.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `Status = IF(ABS([Gap]) <= 1, "OK", "Check")`: five rows, one glance.

**FR.** `Status = IF(ABS([Gap]) <= 1, "OK", "À vérifier")` : cinq lignes, un seul coup d'œil.

## VALIDATION · VALIDATION

**EN.** Change a reference total: the page reacts.

**FR.** Modifiez un total de référence : la page réagit.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Checking the model with its own data.
- Hiding the page from users.

**FR**

- Contrôler le modèle avec ses propres données.
- Cacher la page aux utilisateurs.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Finance.xlsx](../../datasets/Finance.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Show this page to users. Trust comes from what you are willing to show.
>
> **FR.** Montrez cette page aux utilisateurs. La confiance vient de ce que l'on accepte de montrer.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XPB-009](GR-XPB-009.md) · Build a full Budget vs Actual solution · Construire une solution Budget contre Réalisé complète
- [GR-XLS-026](../../04-Excel/prompts/GR-XLS-026.md) · Build a Power Pivot model · Construire un modèle Power Pivot
- [GR-COP-008](../../15-Microsoft-Copilot/prompts/GR-COP-008.md) · Ask Copilot in Power BI for a report page · Demander une page de rapport à Copilot Power BI

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
