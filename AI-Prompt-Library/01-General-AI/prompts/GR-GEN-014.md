# GR-GEN-014 · Analyse competitors without speculating

### Analyser des concurrents sans spéculer

[Generative AI](../README.md) · [IA générative](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-GEN-014)

| Field | Value |
|---|---|
| **ID** | GR-GEN-014 |
| **CATEGORY** | Generative AI · Analysis and decision |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Manager, Microsoft 365 user, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Compare competitors on public elements useful to the decision.

**FR.** Comparer des concurrents sur des éléments publics et utiles à la décision.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{COMPETITOR_LIST}}` | Competitors | Concurrents | Five consulting firms in the region · Cinq cabinets de conseil de la région |
| `{{COMPARISON_CRITERIA}}` | Comparison criteria | Critères de comparaison | Price, lead time, quality · Prix, délai, qualité |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a versatile analyst, clear and demanding about evidence.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Compare competitors on public elements useful to the decision.

# Data supplied
- Competitors: {{COMPETITOR_LIST}}
- Comparison criteria: {{COMPARISON_CRITERIA}}

# Method
1. Gather public facts by {{COMPARISON_CRITERIA}} with source and date.
2. Separate fact, estimate and unknown.
3. Spot what everybody does and what nobody does.
4. Suggest two possible positions.

# Rules
- Use only public and lawful information.
- Quote the passage or page supporting each statement drawn from a document.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Sourced comparison table, open spaces, two positions.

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
Comparer des concurrents sur des éléments publics et utiles à la décision.

# Données fournies
- Concurrents : {{COMPETITOR_LIST}}
- Critères de comparaison : {{COMPARISON_CRITERIA}}

# Méthode
1. Rassemble les faits publics par {{COMPARISON_CRITERIA}}, avec source et date.
2. Distingue fait, estimation et inconnu.
3. Repère ce que tous font et ce que personne ne fait.
4. Propose deux positions possibles.

# Règles
- N'utilise que des informations publiques et licites.
- Cite le passage ou la page qui appuie chaque affirmation tirée d'un document.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau comparatif sourcé, espaces libres, deux positions.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Sourced comparison table, open spaces, two positions.

**FR.** Tableau comparatif sourcé, espaces libres, deux positions.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** None of the five shows prices. Possible position: a public rate for small assignments.

**FR.** Aucun des cinq n'affiche ses prix. Position possible : un tarif public pour les petites missions.

## VALIDATION · VALIDATION

**EN.** Find each fact on the quoted site.

**FR.** Retrouvez chaque fait sur le site cité.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Taking a website's promises for results.
- Comparing on eighteen criteria.

**FR**

- Prendre les promesses d'un site pour des résultats.
- Comparer sur dix-huit critères.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Add a "do nothing" column. It is often your first competitor.
>
> **FR.** Ajoutez une colonne « ne rien faire ». C'est souvent votre premier concurrent.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PUB-004](../../24-Public-Sector/prompts/GR-PUB-004.md) · Write a note to a public decision-maker · Rédiger une note au décideur public
- [GR-PBI-006](../../03-Power-BI/prompts/GR-PBI-006.md) · Connect two fact tables without distorting totals · Relier deux tables de faits sans fausser les totaux
- [GR-PUB-007](../../24-Public-Sector/prompts/GR-PUB-007.md) · Prepare a fair public tender · Préparer un marché public équitable

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
