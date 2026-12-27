# GR-VIZ-002 · Design a dashboard for one specific meeting

### Concevoir un tableau de bord pour une réunion précise

[Data Visualization](../README.md) · [Visualisation de données](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-VIZ-002)

| Field | Value |
|---|---|
| **ID** | GR-VIZ-002 |
| **CATEGORY** | Data Visualization · Design and data storytelling |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Power BI consultant, Data analyst, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Start from the decision to make and derive the page, not the other way round.

**FR.** Partir de la décision à prendre et en déduire la page, pas l'inverse.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{MEETING_DESCRIPTION}}` | Meeting description | Description de la réunion | Supplier review, Tuesday 2 pm, 30 minutes · Revue fournisseur, mardi 14 h, 30 minutes |
| `{{AVAILABLE_KPIS}}` | Available indicators | Indicateurs disponibles | Sales, margin, response time · Ventes, marge, délai de réponse |
| `{{TARGET_AUDIENCE}}` | Target audience | Public visé | Management committee · Comité de direction |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a data designer who puts the reader's question before decoration.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Start from the decision to make and derive the page, not the other way round.

# Data supplied
- Meeting description: {{MEETING_DESCRIPTION}}
- Available indicators: {{AVAILABLE_KPIS}}
- Target audience: {{TARGET_AUDIENCE}}

# Method
1. List the decisions made during {{MEETING_DESCRIPTION}}.
2. Match each with a single item of {{AVAILABLE_KPIS}} and its alert threshold.
3. Lay out the page as a grid: area, visual, title, interaction.
4. Drop KPIs without a decision and say why.

# Rules
- Justify each visual by the question it answers.
- Never use colour as the only way to convey information.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table of decision, KPI, threshold; 12-column page plan; dropped list.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es designer de données qui place la question du lecteur avant la décoration.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Partir de la décision à prendre et en déduire la page, pas l'inverse.

# Données fournies
- Description de la réunion : {{MEETING_DESCRIPTION}}
- Indicateurs disponibles : {{AVAILABLE_KPIS}}
- Public visé : {{TARGET_AUDIENCE}}

# Méthode
1. Liste les décisions prises pendant {{MEETING_DESCRIPTION}}.
2. Associe à chacune un seul indicateur de {{AVAILABLE_KPIS}} et son seuil d'alerte.
3. Dessine la page en grille : zone, visuel, titre, interaction.
4. Écarte les indicateurs sans décision et dis pourquoi.

# Règles
- Justifie chaque visuel par la question à laquelle il répond.
- N'utilise jamais la couleur comme seul moyen de transmettre une information.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau décision, indicateur, seuil ; plan de page 12 colonnes ; liste écartée.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table of decision, KPI, threshold; 12-column page plan; dropped list.

**FR.** Tableau décision, indicateur, seuil ; plan de page 12 colonnes ; liste écartée.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Weekly delivery meeting: decision = chase a carrier. KPI = on-time rate by carrier and zone, alert below 90%.

**FR.** Réunion hebdomadaire de livraison : décision = relancer un transporteur. Indicateur = taux à l'heure par transporteur et zone, alerte sous 90 %.

## VALIDATION · VALIDATION

**EN.** Run the meeting with the page alone, without any side file.

**FR.** Déroulez la réunion avec la page seule, sans fichier annexe.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Starting from the list of available data.
- Wanting one page for every audience.

**FR**

- Commencer par la liste des données disponibles.
- Vouloir une page pour tous les publics.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Logistics.xlsx](../../datasets/Logistics.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** One page, one meeting, one main decision.
>
> **FR.** Une page, une réunion, une décision principale.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-CTL-013](../../10-Management-Control/prompts/GR-CTL-013.md) · Design a management dashboard · Concevoir un tableau de bord de gestion
- [GR-GEN-003](../../01-General-AI/prompts/GR-GEN-003.md) · Prepare a useful meeting · Préparer une réunion utile
- [GR-HRM-006](../../11-Human-Resources/prompts/GR-HRM-006.md) · Build an HR dashboard · Construire un tableau de bord social

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
