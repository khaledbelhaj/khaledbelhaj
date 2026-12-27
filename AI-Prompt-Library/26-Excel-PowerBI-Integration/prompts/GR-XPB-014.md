# GR-XPB-014 · Prepare acceptance testing for a migration

### Préparer la recette fonctionnelle d'une migration

[Excel + Power BI](../README.md) · [Excel + Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XPB-014)

| Field | Value |
|---|---|
| **ID** | GR-XPB-014 |
| **CATEGORY** | Excel + Power BI · Workbook migration |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Power BI consultant, Data analyst, Management controller, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Organise business tests that allow a yes or no.

**FR.** Organiser des tests métier qui permettent de dire oui ou non.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{BUSINESS_QUESTIONS}}` | Business questions | Questions métier | Which region is declining and why? · Quelle région recule et pourquoi ? |
| `{{REFERENCE_TOTALS}}` | Reference totals | Totaux de référence | 2025 sales: 3,208,524 · Ventes 2025 : 3 208 524 |
| `{{USER_PROFILES}}` | User profiles | Profils d'utilisateurs | Reader, analyst, administrator · Lecteur, analyste, administrateur |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a consultant skilled in moving from Excel to Power BI and reconciling figures.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Organise business tests that allow a yes or no.

# Data supplied
- Business questions: {{BUSINESS_QUESTIONS}}
- Reference totals: {{REFERENCE_TOTALS}}
- User profiles: {{USER_PROFILES}}

# Method
1. Turn each question into a test case with data, action and expected result.
2. Split tests between {{USER_PROFILES}}.
3. Define severity and acceptance rule.
4. Draft the sign-off report.

# Rules
- State for each step whether it happens in Excel, Power Query, Power BI Desktop or the service.
- Plan a numeric reconciliation between Excel and Power BI.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Test book, severity grid, sign-off report.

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
Organiser des tests métier qui permettent de dire oui ou non.

# Données fournies
- Questions métier : {{BUSINESS_QUESTIONS}}
- Totaux de référence : {{REFERENCE_TOTALS}}
- Profils d'utilisateurs : {{USER_PROFILES}}

# Méthode
1. Transforme chaque question en cas de test avec donnée, action et résultat attendu.
2. Répartis les tests entre {{USER_PROFILES}}.
3. Définis gravité et règle d'acceptation.
4. Rédige le procès-verbal.

# Règles
- Précise pour chaque étape si elle se fait dans Excel, Power Query, Power BI Desktop ou le service.
- Prévois un rapprochement chiffré entre Excel et Power BI.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Cahier de tests, grille de gravité, procès-verbal.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Test book, severity grid, sign-off report.

**FR.** Cahier de tests, grille de gravité, procès-verbal.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Case 07: filter Export and 2025, expected 516,375. Actual: 516,375. Accepted.

**FR.** Cas 07 : filtrer Export et 2025, attendu 516 375. Obtenu : 516 375. Accepté.

## VALIDATION · VALIDATION

**EN.** Tests are run by users, not by the developer.

**FR.** Les tests sont réalisés par les utilisateurs, pas par le développeur.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Writing "check that it works".
- Accepting with undated reservations.

**FR**

- Écrire « vérifier que ça marche ».
- Accepter avec des réserves sans date.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Sales.xlsx](../../datasets/Sales.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Slip a deliberate error into the test version. If nobody sees it, testing did not happen.
>
> **FR.** Glissez une erreur volontaire dans la version de test. Si personne ne la voit, la recette n'a pas eu lieu.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XPB-011](GR-XPB-011.md) · Generate migration documentation · Générer la documentation d'une migration
- [GR-ADV-007](../../27-Advanced-Use-Cases/prompts/GR-ADV-007.md) · Evaluate an AI assistant before go-live · Évaluer un assistant IA avant sa mise en service
- [GR-PBI-025](../../03-Power-BI/prompts/GR-PBI-025.md) · Check a report before go-live · Vérifier un rapport avant la mise en production

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
