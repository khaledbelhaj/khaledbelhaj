# GR-EXE-006 · Identify strategic risks and opportunities

### Identifier risques et opportunités stratégiques

[Executive Management](../README.md) · [Direction générale](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-EXE-006)

| Field | Value |
|---|---|
| **ID** | GR-EXE-006 |
| **CATEGORY** | Executive Management · Decide |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 9 min |
| **FOR** | CFO, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Draw up a short list of risks and opportunities tied to signals.

**FR.** Dresser une courte liste de risques et d'opportunités reliés à des signaux.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{ORGANIZATION_CONTEXT}}` | Organisation context | Contexte de l'organisation | 160 people, three sites · 160 personnes, trois sites |
| `{{EVIDENCE}}` | Facts and evidence | Faits et preuves | 2 customers = 41% of revenue · 2 clients = 41 % du chiffre d'affaires |
| `{{TIME_HORIZON}}` | Time horizon | Horizon de temps | 3 years · 3 ans |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a direct, concise executive adviser.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Draw up a short list of risks and opportunities tied to signals.

# Data supplied
- Organisation context: {{ORGANIZATION_CONTEXT}}
- Facts and evidence: {{EVIDENCE}}
- Time horizon: {{TIME_HORIZON}}

# Method
1. Start from what the business depends on: customers, products, people, suppliers.
2. Describe for each dependency what could break and the chance.
3. Measure with available data.
4. Choose three topics and a first step.

# Rules
- Start with the conclusion and the decision expected.
- Give the most serious counter-argument.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Dependency map, ranked list, signals, first steps.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es conseiller de direction direct et concis.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Dresser une courte liste de risques et d'opportunités reliés à des signaux.

# Données fournies
- Contexte de l'organisation : {{ORGANIZATION_CONTEXT}}
- Faits et preuves : {{EVIDENCE}}
- Horizon de temps : {{TIME_HORIZON}}

# Méthode
1. Pars de ce dont l'activité dépend : clients, produits, personnes, fournisseurs.
2. Décris pour chaque dépendance la casse et la chance.
3. Mesure avec les données disponibles.
4. Choisis trois sujets et un premier pas.

# Règles
- Commence par la conclusion et la décision attendue.
- Donne le contre-argument le plus sérieux.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Carte des dépendances, liste classée, signaux, premiers pas.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Dependency map, ranked list, signals, first steps.

**FR.** Carte des dépendances, liste classée, signaux, premiers pas.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** 19 customers out of 80 make 80% of revenue. Risk: losing one. Chance: the 61 other customers, only 20% today.

**FR.** 19 clients sur 80 font 80 % du chiffre. Risque : en perdre un. Chance : les 61 autres clients, qui ne pèsent que 20 %.

## VALIDATION · VALIDATION

**EN.** Each risk has a signal visible before the event.

**FR.** Chaque risque a un signal visible avant l'événement.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Copying a competitor's list.
- Listing thirty risks without choosing.

**FR**

- Copier la liste d'un concurrent.
- Lister trente risques sans choisir.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Sales.xlsx](../../datasets/Sales.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** A risk without a signal is a fear. Find the signal.
>
> **FR.** Un risque sans signal est une peur. Trouvez le signal.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-EXE-008](GR-EXE-008.md) · Prioritise strategic initiatives · Prioriser les initiatives stratégiques
- [GR-PRO-009](../../13-Procurement/prompts/GR-PRO-009.md) · Assess supplier dependency risk · Évaluer le risque de dépendance fournisseur
- [GR-DAX-019](../../06-DAX/prompts/GR-DAX-019.md) · Map dependencies between measures · Cartographier les dépendances entre mesures

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
