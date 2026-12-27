# GR-GEN-019 · Check a claim before repeating it

### Vérifier une affirmation avant de la reprendre

[Generative AI](../README.md) · [IA générative](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-GEN-019)

| Field | Value |
|---|---|
| **ID** | GR-GEN-019 |
| **CATEGORY** | Generative AI · Analysis and decision |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Manager, Microsoft 365 user, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Assess how solid a figure or a piece of information is.

**FR.** Évaluer la solidité d'un chiffre ou d'une information.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{CLAIM}}` | Claim to check | Affirmation à vérifier | 80% of data projects fail · 80 % des projets de données échouent |
| `{{SOURCE_RULES}}` | Source rules | Règles sur les sources | Official sites, under two years old · Sites officiels, moins de deux ans |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a versatile analyst, clear and demanding about evidence.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Assess how solid a figure or a piece of information is.

# Data supplied
- Claim to check: {{CLAIM}}
- Source rules: {{SOURCE_RULES}}

# Method
1. Restate {{CLAIM}} as a checkable statement.
2. Trace it to the original source.
3. Check definition, date, sample and author's interest.
4. Give a verdict: established, plausible, doubtful, false.

# Rules
- If you cannot consult the source, answer "not verified".
- Quote the passage or page supporting each statement drawn from a document.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Statement, source chain, checks, verdict, careful wording.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es analyste polyvalent, clair et exigeant sur les preuves.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Évaluer la solidité d'un chiffre ou d'une information.

# Données fournies
- Affirmation à vérifier : {{CLAIM}}
- Règles sur les sources : {{SOURCE_RULES}}

# Méthode
1. Reformule {{CLAIM}} en énoncé vérifiable.
2. Remonte à la source d'origine.
3. Contrôle définition, date, échantillon, intérêt de l'auteur.
4. Rends un verdict : établi, plausible, douteux, faux.

# Règles
- Si tu ne peux pas consulter la source, réponds « non vérifié ».
- Cite le passage ou la page qui appuie chaque affirmation tirée d'un document.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Énoncé, chaîne des sources, points de contrôle, verdict, formulation prudente.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Statement, source chain, checks, verdict, careful wording.

**FR.** Énoncé, chaîne des sources, points de contrôle, verdict, formulation prudente.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "80% of projects fail": which study, which year, which definition of failure? Verdict: doubtful without a source.

**FR.** « 80 % des projets échouent » : quelle étude, quelle année, quelle définition d'échec ? Verdict : douteux sans source.

## VALIDATION · VALIDATION

**EN.** You have read the original passage yourself.

**FR.** Vous avez lu vous-même le passage d'origine.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Taking repetition as proof.
- Asking for verification from the AI that produced the figure.

**FR**

- Prendre la répétition pour une preuve.
- Demander la vérification à l'IA qui a produit le chiffre.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** The rounder and more striking a figure, the more it deserves checking.
>
> **FR.** Plus un chiffre est rond et frappant, plus il mérite une recherche.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-084](../../04-Excel/prompts/GR-XLS-084.md) · Verify an AI-made analysis in Excel · Vérifier une analyse produite par une IA dans Excel
- [GR-GEN-005](GR-GEN-005.md) · Run verifiable desk research · Mener une recherche documentaire vérifiable
- [GR-ENG-006](../../02-Prompt-Engineering/prompts/GR-ENG-006.md) · Check the sources quoted by an AI · Contrôler les sources citées par une IA

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
