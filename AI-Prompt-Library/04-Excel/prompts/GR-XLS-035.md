# GR-XLS-035 · Build a loan amortisation schedule

### Établir un tableau d'amortissement d'emprunt

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-035)

| Field | Value |
|---|---|
| **ID** | GR-XLS-035 |
| **CATEGORY** | Excel · Accounting and finance in Excel |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Management controller, Accountant, CFO |

## OBJECTIVE · OBJECTIF

**EN.** Compute instalments, interest and outstanding principal with a final check.

**FR.** Calculer échéances, intérêts et capital restant dû, avec contrôle final.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{LOAN_TERMS}}` | Loan terms | Conditions du prêt | 100,000, 6%, 60 months · 100 000, 6 %, 60 mois |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Compute instalments, interest and outstanding principal with a final check.

# Data supplied
- Loan terms: {{LOAN_TERMS}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Extract amount, rate, term, frequency and grace period from {{LOAN_TERMS}}.
2. State whether the periodic rate is proportional or equivalent.
3. Write row formulas.
4. Add rounding and adjust the last instalment.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Assumptions, formulas, first three and last rows, checks.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es expert Excel qui livre des formules testées et lisibles.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Calculer échéances, intérêts et capital restant dû, avec contrôle final.

# Données fournies
- Conditions du prêt : {{LOAN_TERMS}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Extrais de {{LOAN_TERMS}} montant, taux, durée, périodicité et différé.
2. Précise si le taux périodique est proportionnel ou équivalent.
3. Écris les formules ligne à ligne.
4. Ajoute les arrondis et corrige la dernière échéance.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Hypothèses, formules, trois premières et dernière lignes, contrôles.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Assumptions, formulas, first three and last rows, checks.

**FR.** Hypothèses, formules, trois premières et dernière lignes, contrôles.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** 100,000 over 60 months at 9% nominal: `=-PMT(9%/12,60,100000)` = 2,075.84.

**FR.** 100 000 sur 60 mois à 9 % proportionnel : `=-VPM(9%/12;60;100000)` = 2 075,84.

## VALIDATION · VALIDATION

**EN.** Final outstanding principal equals zero.

**FR.** Capital restant dû final égal à zéro.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Dividing the annual rate by 12 when the contract gives an effective rate.
- Forgetting insurance.

**FR**

- Diviser le taux annuel par 12 alors que le contrat donne un taux effectif.
- Oublier l'assurance.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| PMT | VPM | Excel 2016 or earlier | Available · Disponible |

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Compare the first instalment with the contract before unrolling the other 59.
>
> **FR.** Comparez la première échéance au contrat avant de dérouler les 59 suivantes.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-016](GR-XLS-016.md) · Create an automatic calendar or schedule · Créer un calendrier ou planning automatique
- [GR-XLS-045](GR-XLS-045.md) · Convert amounts into several currencies · Convertir des montants en plusieurs devises
- [GR-PRJ-003](../../22-Project-Management/prompts/GR-PRJ-003.md) · Build a schedule with a critical path · Construire un planning avec chemin critique

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
