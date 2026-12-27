# GR-DAT-010 · Analyse survey results

### Analyser les résultats d'un questionnaire

[Data Analysis](../README.md) · [Analyse de données](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-DAT-010)

| Field | Value |
|---|---|
| **ID** | GR-DAT-010 |
| **CATEGORY** | Data Analysis · Advanced analyses |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Data analyst, Data scientist, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Draw careful conclusions from a survey.

**FR.** Tirer des conclusions prudentes d'une enquête.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{SURVEY_DATA}}` | Survey results | Résultats du questionnaire | question;score;count · question;note;effectif |
| `{{RESPONSE_RATE}}` | Response rate | Taux de réponse | 64 answers out of 160 · 64 réponses sur 160 |
| `{{BUSINESS_QUESTIONS}}` | Business questions | Questions métier | Which region is declining and why? · Quelle région recule et pourquoi ? |
| `{{THRESHOLD}}` | Threshold | Seuil | 10,000 · 10 000 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a careful data analyst who separates fact from hypothesis.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Draw careful conclusions from a survey.

# Data supplied
- Survey results: {{SURVEY_DATA}}
- Response rate: {{RESPONSE_RATE}}
- Business questions: {{BUSINESS_QUESTIONS}}
- Threshold: {{THRESHOLD}}

# Method
1. Assess who answered and who is missing.
2. Show the distribution of answers, not just the average.
3. Compare only large enough groups.
4. Separate what is shown from what is suggested.

# Rules
- Do not publish any group with fewer than {{THRESHOLD}} respondents.
- State the size of the groups compared.
- Present a correlation as an association, never as a proven cause.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Participation, distribution, allowed comparisons, graded conclusions.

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
Tirer des conclusions prudentes d'une enquête.

# Données fournies
- Résultats du questionnaire : {{SURVEY_DATA}}
- Taux de réponse : {{RESPONSE_RATE}}
- Questions métier : {{BUSINESS_QUESTIONS}}
- Seuil : {{THRESHOLD}}

# Méthode
1. Évalue qui a répondu et qui manque.
2. Présente la répartition des réponses, pas seulement la moyenne.
3. Compare les groupes assez grands seulement.
4. Sépare ce qui est démontré et ce qui est suggéré.

# Règles
- Ne publie aucun groupe de moins de {{THRESHOLD}} répondants.
- Indique la taille des groupes comparés.
- Présente une corrélation comme une association, jamais comme une cause prouvée.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Participation, répartition, comparaisons permises, conclusions graduées.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Participation, distribution, allowed comparisons, graded conclusions.

**FR.** Participation, répartition, comparaisons permises, conclusions graduées.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Average 3.4 out of 5: half very satisfied, half very unhappy. The average describes nobody.

**FR.** Moyenne de 3,4 sur 5 : une moitié très satisfaite, l'autre très mécontente. La moyenne ne décrit personne.

## VALIDATION · VALIDATION

**EN.** The number of respondents appears beside each result.

**FR.** Le nombre de répondants figure à côté de chaque résultat.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Concluding for everyone with an 18% response rate.
- Comparing a group of 6 with one of 200.

**FR**

- Conclure pour tous avec 18 % de réponses.
- Comparer un groupe de 6 à un groupe de 200.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Show non-responses. Silence is a result.
>
> **FR.** Montrez les non-réponses. Le silence est un résultat.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-059](../../04-Excel/prompts/GR-XLS-059.md) · Analyse a survey · Analyser une enquête
- [GR-VIZ-012](../../20-Data-Visualization/prompts/GR-VIZ-012.md) · Rewrite descriptive titles as conclusions · Réécrire des titres descriptifs en titres de conclusion
- [GR-PRO-006](../../13-Procurement/prompts/GR-PRO-006.md) · Analyse actual delivery lead times · Analyser les délais de livraison réels

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
