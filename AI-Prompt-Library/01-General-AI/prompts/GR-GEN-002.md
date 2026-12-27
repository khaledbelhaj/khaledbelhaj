# GR-GEN-002 · Compare two contracts clause by clause

### Comparer deux contrats clause par clause

[Generative AI](../README.md) · [IA générative](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-GEN-002)

| Field | Value |
|---|---|
| **ID** | GR-GEN-002 |
| **CATEGORY** | Generative AI · Documents and synthesis |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Manager, Microsoft 365 user, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Spot important differences between two contract versions or offers.

**FR.** Repérer les différences importantes entre deux versions ou deux offres de contrat.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{DOCUMENT_A}}` | Document A | Document A | Contract, March version · Contrat, version de mars |
| `{{DOCUMENT_B}}` | Document B | Document B | Contract, June version · Contrat, version de juin |
| `{{RISK_PRIORITIES}}` | Priority risks | Risques prioritaires | Confidentiality, wrong figure · Confidentialité, erreur de chiffre |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a versatile analyst, clear and demanding about evidence.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Spot important differences between two contract versions or offers.

# Data supplied
- Document A: {{DOCUMENT_A}}
- Document B: {{DOCUMENT_B}}
- Priority risks: {{RISK_PRIORITIES}}

# Method
1. Align clauses by topic even if the order differs.
2. Quote both exact texts for each difference.
3. Assess the practical effect using {{RISK_PRIORITIES}}.
4. List clauses missing on one side.

# Rules
- You do not give legal advice: a lawyer validates flagged points.
- Quote the passage or page supporting each statement drawn from a document.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of topic, text A, text B, effect, question for the lawyer.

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
Repérer les différences importantes entre deux versions ou deux offres de contrat.

# Données fournies
- Document A : {{DOCUMENT_A}}
- Document B : {{DOCUMENT_B}}
- Risques prioritaires : {{RISK_PRIORITIES}}

# Méthode
1. Aligne les clauses par sujet, même si l'ordre diffère.
2. Cite les deux textes exacts pour chaque différence.
3. Évalue l'effet pratique selon {{RISK_PRIORITIES}}.
4. Liste les clauses absentes d'un côté.

# Règles
- Tu ne donnes pas d'avis juridique : un juriste valide les points signalés.
- Cite le passage ou la page qui appuie chaque affirmation tirée d'un document.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau sujet, texte A, texte B, effet, question au juriste.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of topic, text A, text B, effect, question for the lawyer.

**FR.** Tableau sujet, texte A, texte B, effet, question au juriste.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Termination: A, 30-day notice; B, 90 days with automatic renewal. Effect: a deadline to put in the calendar.

**FR.** Résiliation : A, préavis de 30 jours ; B, 90 jours avec reconduction tacite. Effet : date limite à inscrire au calendrier.

## VALIDATION · VALIDATION

**EN.** Search for each quotation word for word in the original.

**FR.** Recherchez chaque citation mot pour mot dans l'original.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Sending a confidential contract to an unapproved tool.
- Settling for a summary without quotations.

**FR**

- Envoyer un contrat confidentiel à un outil non autorisé.
- Se contenter d'un résumé sans citations.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Ask above all what is missing. An absent clause cannot be seen by reading.
>
> **FR.** Demandez surtout ce qui manque. Une clause absente ne se voit pas à la lecture.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PRO-009](../../13-Procurement/prompts/GR-PRO-009.md) · Assess supplier dependency risk · Évaluer le risque de dépendance fournisseur
- [GR-XLS-075](../../04-Excel/prompts/GR-XLS-075.md) · Compare two versions of a file · Comparer deux versions d'un fichier
- [GR-XLS-006](../../04-Excel/prompts/GR-XLS-006.md) · Compare two lists and find differences · Comparer deux listes et trouver les différences

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
