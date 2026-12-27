# GR-EXE-008 · Prioritise strategic initiatives

### Prioriser les initiatives stratégiques

[Executive Management](../README.md) · [Direction générale](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-EXE-008)

| Field | Value |
|---|---|
| **ID** | GR-EXE-008 |
| **CATEGORY** | Executive Management · Decide |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 8 min |
| **FOR** | CFO, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Choose a few initiatives by value, capacity and dependency.

**FR.** Choisir quelques initiatives selon valeur, capacité et dépendances.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{INITIATIVE_LIST}}` | Initiative list | Liste des initiatives | New site, price redesign, training · Nouveau site, refonte des prix, formation |
| `{{AVAILABLE_BUDGET}}` | Available budget | Budget disponible | 18 000 · 18 000 |
| `{{TEAM_SIZE}}` | Team size | Taille de l'équipe | 4 people · 4 personnes |
| `{{STRATEGIC_QUESTION}}` | Strategic question | Question stratégique | How do we depend less on two customers? · Comment dépendre moins de deux clients ? |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a direct, concise executive adviser.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Choose a few initiatives by value, capacity and dependency.

# Data supplied
- Initiative list: {{INITIATIVE_LIST}}
- Available budget: {{AVAILABLE_BUDGET}}
- Team size: {{TEAM_SIZE}}
- Strategic question: {{STRATEGIC_QUESTION}}

# Method
1. Check that each initiative answers {{STRATEGIC_QUESTION}}.
2. Compare value, effort, time and risk.
3. Add up requested resources and compare with reality.
4. Suggest: launch, prepare, stop.

# Rules
- Start with the conclusion and the decision expected.
- Give the most serious counter-argument.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table, cumulative load, three lists, what is given up.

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
Choisir quelques initiatives selon valeur, capacité et dépendances.

# Données fournies
- Liste des initiatives : {{INITIATIVE_LIST}}
- Budget disponible : {{AVAILABLE_BUDGET}}
- Taille de l'équipe : {{TEAM_SIZE}}
- Question stratégique : {{STRATEGIC_QUESTION}}

# Méthode
1. Vérifie que chaque initiative répond à {{STRATEGIC_QUESTION}}.
2. Compare valeur, effort, délai et risque.
3. Additionne les ressources demandées et confronte au réel.
4. Propose : lancer, préparer, arrêter.

# Règles
- Commence par la conclusion et la décision attendue.
- Donne le contre-argument le plus sérieux.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau, charge cumulée, trois listes, ce que l'on renonce à faire.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table, cumulative load, three lists, what is given up.

**FR.** Tableau, charge cumulée, trois listes, ce que l'on renonce à faire.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** 11 initiatives need 34 person-months. Available: 14. Four kept.

**FR.** 11 initiatives demandent 34 mois-personnes. Disponibles : 14. Quatre retenues.

## VALIDATION · VALIDATION

**EN.** The same three people do not carry everything.

**FR.** Les mêmes trois personnes ne portent pas tout.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Launching everything halfway.
- Forgetting daily work in capacity.

**FR**

- Tout lancer à moitié.
- Oublier le travail quotidien dans la capacité.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Publish the list of what you stop. It is what proves a strategy.
>
> **FR.** Publiez la liste de ce que vous arrêtez. C'est elle qui prouve une stratégie.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PRJ-007](../../22-Project-Management/prompts/GR-PRJ-007.md) · Prioritise a request list · Prioriser une liste de demandes
- [GR-EXE-006](GR-EXE-006.md) · Identify strategic risks and opportunities · Identifier risques et opportunités stratégiques
- [GR-PRO-009](../../13-Procurement/prompts/GR-PRO-009.md) · Assess supplier dependency risk · Évaluer le risque de dépendance fournisseur

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
