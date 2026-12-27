# GR-XLS-043 · Spot unusual journal entries

### Repérer des écritures atypiques

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-043)

| Field | Value |
|---|---|
| **ID** | GR-XLS-043 |
| **CATEGORY** | Excel · Accounting and finance in Excel |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Management controller, Accountant, CFO |

## OBJECTIVE · OBJECTIF

**EN.** Select entries to review first in a large journal.

**FR.** Sélectionner les écritures à examiner en priorité dans un journal volumineux.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{JOURNAL_LINES}}` | Journal lines | Lignes du journal | entry;date;account;debit;credit · écriture;date;compte;débit;crédit |
| `{{CONTROL_POINTS}}` | Control points | Points de contrôle | Total equal to accounting · Total égal à la comptabilité |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Select entries to review first in a large journal.

# Data supplied
- Journal lines: {{JOURNAL_LINES}}
- Control points: {{CONTROL_POINTS}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Turn {{CONTROL_POINTS}} into tests: weekend, time, round amount, just under a threshold, rare account.
2. Write one column per test and a total score.
3. Sort by score and amount.
4. Write the question to ask for each selected entry.

# Rules
- An unusual entry is not fraud: stay factual.
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Formulas, sorted table, neutral questions.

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
Sélectionner les écritures à examiner en priorité dans un journal volumineux.

# Données fournies
- Lignes du journal : {{JOURNAL_LINES}}
- Points de contrôle : {{CONTROL_POINTS}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Traduis {{CONTROL_POINTS}} en tests : week-end, horaire, montant rond, juste sous un seuil, compte rare.
2. Écris une colonne par test et un score total.
3. Trie par score et montant.
4. Rédige la question à poser pour chaque écriture retenue.

# Règles
- Une écriture atypique n'est pas une fraude : reste factuel.
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Formules, tableau trié, questions neutres.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Formulas, sorted table, neutral questions.

**FR.** Formules, tableau trié, questions neutres.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** E0177 to E0179: Saturday, 11 pm, 9,900 each, same user. Three signals out of five.

**FR.** E0177 à E0179 : samedi, 23 h, 9 900 chacune, même utilisateur. Trois signaux sur cinq.

## VALIDATION · VALIDATION

**EN.** Add a known normal entry: it must not come out.

**FR.** Ajoutez une écriture normale connue : elle ne doit pas ressortir.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Accusing someone from a score.
- Dismissing small repeated amounts.

**FR**

- Accuser sur la base d'un score.
- Écarter les petits montants répétés.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| WEEKDAY | JOURSEM | Excel 2016 or earlier | Available · Disponible |
| COUNTIFS | NB.SI.ENS | Excel 2016 or earlier | Available · Disponible |
| MOD | MOD | Excel 2016 or earlier | Available · Disponible |

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Finance.xlsx](../../datasets/Finance.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Ask first whether there is a Saturday closing procedure. The explanation is often there.
>
> **FR.** Demandez d'abord s'il existe une procédure de clôture le samedi. L'explication est souvent là.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-FIN-002](../../09-Finance-Accounting/prompts/GR-FIN-002.md) · Check that journal entries balance · Contrôler l'équilibre des écritures comptables
- [GR-FIN-006](../../09-Finance-Accounting/prompts/GR-FIN-006.md) · Prepare accrual and prepayment entries · Préparer les écritures de régularisation
- [GR-PRO-005](../../13-Procurement/prompts/GR-PRO-005.md) · Score supplier performance · Noter la performance des fournisseurs

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
