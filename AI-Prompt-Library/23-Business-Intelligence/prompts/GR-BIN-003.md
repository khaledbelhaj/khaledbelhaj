# GR-BIN-003 · Choose a BI architecture

### Choisir une architecture décisionnelle

[Business Intelligence](../README.md) · [Informatique décisionnelle](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-BIN-003)

| Field | Value |
|---|---|
| **ID** | GR-BIN-003 |
| **CATEGORY** | Business Intelligence · Strategy and organisation |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Power BI consultant, Data analyst, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Compare architectures by size, skills and cost.

**FR.** Comparer des architectures selon taille, compétences et coût.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{DATA_VOLUME}}` | Data volume | Volume de données | 2 million rows, 300 a month · 2 millions de lignes, 300 par mois |
| `{{SOURCE_TABLES}}` | Source tables | Tables sources | Sales, Customers, Products · Sales, Customers, Products |
| `{{TEAM_SKILLS}}` | Team skills | Compétences de l'équipe | Strong Excel, beginner Power BI · Excel solide, Power BI débutant |
| `{{AVAILABLE_BUDGET}}` | Available budget | Budget disponible | 18 000 · 18 000 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a BI architect who chooses the simplest solution.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Compare architectures by size, skills and cost.

# Data supplied
- Data volume: {{DATA_VOLUME}}
- Source tables: {{SOURCE_TABLES}}
- Team skills: {{TEAM_SKILLS}}
- Available budget: {{AVAILABLE_BUDGET}}

# Method
1. Describe the real need: volume, freshness, users.
2. Compare three levels, from simplest to fullest.
3. Assess total cost, skills and reversibility.
4. Recommend the simplest sufficient one, with the signal to evolve.

# Rules
- Prices and features: refer to the dated official page, do not state them from memory.
- Start from decisions to be made, not tools.
- Refer to dated official pages for prices, limits and licences.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Comparison, recommendation, evolution signal, unknowns.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es architecte décisionnel qui choisit la solution la plus simple.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Comparer des architectures selon taille, compétences et coût.

# Données fournies
- Volume de données : {{DATA_VOLUME}}
- Tables sources : {{SOURCE_TABLES}}
- Compétences de l'équipe : {{TEAM_SKILLS}}
- Budget disponible : {{AVAILABLE_BUDGET}}

# Méthode
1. Décris le besoin réel : volume, fraîcheur, utilisateurs.
2. Compare trois niveaux, du plus simple au plus complet.
3. Évalue coût total, compétences et réversibilité.
4. Recommande le plus simple qui suffit, avec le signal pour évoluer.

# Règles
- Tarifs et fonctions : renvoie à la page officielle datée, ne les donne pas de mémoire.
- Pars des décisions à prendre, pas des outils.
- Renvoie aux pages officielles datées pour les prix, limites et licences.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Comparaison, recommandation, signal d'évolution, inconnues.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Comparison, recommendation, evolution signal, unknowns.

**FR.** Comparaison, recommandation, signal d'évolution, inconnues.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Three sources, 2 million rows, one person: relational database and import model. No data platform.

**FR.** Trois sources, 2 millions de lignes, une personne : base relationnelle et modèle importé. Pas de plateforme de données.

## VALIDATION · VALIDATION

**EN.** The team can run the choice without a contractor.

**FR.** L'équipe sait exploiter le choix sans prestataire.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Choosing a multinational's architecture.
- Forgetting who will maintain it.

**FR**

- Choisir l'architecture d'une multinationale.
- Oublier qui maintiendra.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** The best architecture is one the team can fix on a Friday evening.
>
> **FR.** La meilleure architecture est celle que l'équipe peut réparer un vendredi soir.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-AGT-016](../../16-AI-Agents/prompts/GR-AGT-016.md) · Decide whether an agent is needed · Décider si un agent est nécessaire
- [GR-AUT-005](../../17-Automation/prompts/GR-AUT-005.md) · Choose between VBA, Power Query, Office Scripts and Power Automate · Choisir entre VBA, Power Query, Office Scripts et Power Automate
- [GR-HRM-003](../../11-Human-Resources/prompts/GR-HRM-003.md) · Build a skills map · Établir une cartographie des compétences

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
