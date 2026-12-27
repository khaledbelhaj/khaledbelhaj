# GR-XLS-053 · Compare supplier offers in Excel

### Comparer des offres fournisseurs dans Excel

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-053)

| Field | Value |
|---|---|
| **ID** | GR-XLS-053 |
| **CATEGORY** | Excel · Operational management |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Procurement, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Score offers with weighted criteria and test how robust the ranking is.

**FR.** Noter des offres avec des critères pondérés et tester la solidité du classement.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{OFFER_TABLE}}` | Offer table | Tableau des offres | supplier;price;lead time;quality;compliant · fournisseur;prix;délai;qualité;conforme |
| `{{SCORING_WEIGHTS}}` | Weights | Pondération | Price 40, lead time 20, quality 30, warranty 10 · Prix 40, délai 20, qualité 30, garantie 10 |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Score offers with weighted criteria and test how robust the ranking is.

# Data supplied
- Offer table: {{OFFER_TABLE}}
- Weights: {{SCORING_WEIGHTS}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Exclude non-compliant offers first.
2. Turn each criterion into a 0-10 score in the right direction.
3. Apply {{SCORING_WEIGHTS}} and rank.
4. Move weights by ±10 points and watch the ranking.

# Rules
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Score table, formulas, ranking, sensitivity test.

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
Noter des offres avec des critères pondérés et tester la solidité du classement.

# Données fournies
- Tableau des offres : {{OFFER_TABLE}}
- Pondération : {{SCORING_WEIGHTS}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Écarte d'abord les offres non conformes.
2. Convertis chaque critère en note de 0 à 10, dans le bon sens.
3. Applique {{SCORING_WEIGHTS}} et classe.
4. Fais varier les poids de ±10 points et observe le classement.

# Règles
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau de notes, formules, classement, test de sensibilité.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Score table, formulas, ranking, sensitivity test.

**FR.** Tableau de notes, formules, classement, test de sensibilité.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Price score: `=10*MIN(price)/B2`. Offer at 100 against a minimum of 93: 9.3.

**FR.** Note de prix : `=10*MIN(prix)/B2`. Offre à 100 contre un minimum de 93 : 9,3.

## VALIDATION · VALIDATION

**EN.** Weights add up to 100% and were set before opening the offers.

**FR.** Les poids totalisent 100 % et ont été fixés avant l'ouverture des offres.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Scoring a non-compliant offer.
- Rewarding a long lead time.

**FR**

- Noter une offre non conforme.
- Récompenser un délai long.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| SUMPRODUCT | SOMMEPROD | Excel 2016 or earlier | Available · Disponible |
| MIN | MIN | Excel 2016 or earlier | Available · Disponible |
| RANK.EQ | EQUATION.RANG | Excel 2016 or earlier | Available · Disponible |

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Procurement.xlsx](../../datasets/Procurement.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** If the winner changes with a small weight shift, you do not have a winner but a negotiation.
>
> **FR.** Si le gagnant change à la moindre variation des poids, vous n'avez pas un gagnant mais une négociation.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PRO-001](../../13-Procurement/prompts/GR-PRO-001.md) · Compare supplier offers · Comparer des offres de fournisseurs
- [GR-AGT-007](../../16-AI-Agents/prompts/GR-AGT-007.md) · Procurement expert agent · Agent expert achats
- [GR-PRO-005](../../13-Procurement/prompts/GR-PRO-005.md) · Score supplier performance · Noter la performance des fournisseurs

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
