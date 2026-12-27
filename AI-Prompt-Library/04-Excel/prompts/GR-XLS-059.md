# GR-XLS-059 · Analyse a survey

### Analyser une enquête

[Excel](../README.md) · [Excel](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-XLS-059)

| Field | Value |
|---|---|
| **ID** | GR-XLS-059 |
| **CATEGORY** | Excel · Operational management |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Data analyst, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Turn survey answers into careful findings.

**FR.** Transformer des réponses d'enquête en constats prudents.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{SURVEY_DATA}}` | Survey results | Résultats du questionnaire | question;score;count · question;note;effectif |
| `{{RESPONSE_RATE}}` | Response rate | Taux de réponse | 64 answers out of 160 · 64 réponses sur 160 |
| `{{EXCEL_VERSION}}` | Excel version and language | Version et langue d'Excel | Excel 2016, English interface · Excel 2016, interface en français |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an Excel expert who delivers tested, readable formulas.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Turn survey answers into careful findings.

# Data supplied
- Survey results: {{SURVEY_DATA}}
- Response rate: {{RESPONSE_RATE}}
- Excel version and language: {{EXCEL_VERSION}}

# Method
1. Check duplicates, incomplete forms and reversed scales.
2. Compute distribution and score by question and group.
3. Discuss representativeness with {{RESPONSE_RATE}}.
4. Sort comments by theme with a neutral example.

# Rules
- Publish no group with fewer than five respondents.
- Give each formula in the stated interface language and specify the argument separator.
- If a function does not exist in the stated version, provide the compatible alternative, starting with Excel 2016.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table by question, themes, limits, three findings.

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
Transformer des réponses d'enquête en constats prudents.

# Données fournies
- Résultats du questionnaire : {{SURVEY_DATA}}
- Taux de réponse : {{RESPONSE_RATE}}
- Version et langue d'Excel : {{EXCEL_VERSION}}

# Méthode
1. Vérifie doublons, questionnaires incomplets et échelles inversées.
2. Calcule répartition et note par question et par groupe.
3. Discute la représentativité avec {{RESPONSE_RATE}}.
4. Classe les commentaires par thème avec un exemple neutre.

# Règles
- Ne publie aucun groupe de moins de cinq répondants.
- Donne chaque formule dans la langue de l'interface indiquée et précise le séparateur d'arguments.
- Si une fonction n'existe pas dans la version indiquée, fournis l'alternative compatible, à commencer par Excel 2016.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau par question, thèmes, limites, trois constats.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table by question, themes, limits, three findings.

**FR.** Tableau par question, thèmes, limites, trois constats.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Average 3.0 everywhere, but one question splits between 1 and 5: the team is divided, not indifferent.

**FR.** Moyenne 3,0 partout, mais une question se partage entre 1 et 5 : l'équipe est divisée, pas indifférente.

## VALIDATION · VALIDATION

**EN.** Reread ten comments and compare your sorting.

**FR.** Relisez dix commentaires et comparez votre classement.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Summarising a scale by its average alone.
- Trying to find who wrote a comment.

**FR**

- Résumer une échelle par sa seule moyenne.
- Chercher qui a écrit un commentaire.

## EXCEL COMPATIBILITY · COMPATIBILITÉ EXCEL

| English | Français | Since · Depuis | Excel 2016 |
|---|---|---|---|
| COUNTIFS | NB.SI.ENS | Excel 2016 or earlier | Available · Disponible |
| AVERAGEIFS | MOYENNE.SI.ENS | Excel 2016 or earlier | Available · Disponible |

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Show the distribution. The average hides disagreement.
>
> **FR.** Montrez la répartition. La moyenne cache les désaccords.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-DAT-010](../../08-Data-Analysis/prompts/GR-DAT-010.md) · Analyse survey results · Analyser les résultats d'un questionnaire
- [GR-DAT-009](../../08-Data-Analysis/prompts/GR-DAT-009.md) · Analyse free-text comments · Analyser des commentaires libres
- [GR-AGT-006](../../16-AI-Agents/prompts/GR-AGT-006.md) · Financial analyst agent · Agent analyste financier

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
