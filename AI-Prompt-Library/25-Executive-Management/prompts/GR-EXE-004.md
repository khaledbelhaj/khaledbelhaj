# GR-EXE-004 · Analyse monthly performance

### Analyser une performance mensuelle

[Executive Management](../README.md) · [Direction générale](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-EXE-004)

| Field | Value |
|---|---|
| **ID** | GR-EXE-004 |
| **CATEGORY** | Executive Management · Inform an executive |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 7 min |
| **FOR** | CFO, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Explain performance with few figures and a real cause.

**FR.** Expliquer la performance avec peu de chiffres et une vraie cause.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{KPI_VALUES}}` | Indicator values | Valeurs des indicateurs | Sales 3,208,524; margin 38.1% · Ventes 3 208 524 ; marge 38,1 % |
| `{{PERIOD_REFERENCE}}` | Reference period | Période de référence | 2024 · 2024 |
| `{{KNOWN_EVENTS}}` | Known events | Événements connus | One-week closure in August · Fermeture d'une semaine en août |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a direct, concise executive adviser.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Explain performance with few figures and a real cause.

# Data supplied
- Indicator values: {{KPI_VALUES}}
- Reference period: {{PERIOD_REFERENCE}}
- Known events: {{KNOWN_EVENTS}}

# Method
1. Check that figures are complete and comparable.
2. Choose the three movements that matter.
3. Link them: does one event explain them?
4. Say what will continue and what will stop.

# Rules
- Start with the conclusion and the decision expected.
- Give the most serious counter-argument.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
150-word story, three figures, likely next step, open question.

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
Expliquer la performance avec peu de chiffres et une vraie cause.

# Données fournies
- Valeurs des indicateurs : {{KPI_VALUES}}
- Période de référence : {{PERIOD_REFERENCE}}
- Événements connus : {{KNOWN_EVENTS}}

# Méthode
1. Vérifie que les chiffres sont complets et comparables.
2. Choisis les trois mouvements qui comptent.
3. Relie-les : un même événement les explique-t-il ?
4. Dis ce qui se poursuivra et ce qui s'arrêtera.

# Règles
- Commence par la conclusion et la décision attendue.
- Donne le contre-argument le plus sérieux.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Récit de 150 mots, trois chiffres, suite probable, question ouverte.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** 150-word story, three figures, likely next step, open question.

**FR.** Récit de 150 mots, trois chiffres, suite probable, question ouverte.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Technical tickets: 87.8% within target before September, 50.0% after. The total, 83.1%, hid the drop.

**FR.** Tickets techniques : 87,8 % dans le délai avant septembre, 50,0 % ensuite. Le total, 83,1 %, cachait la chute.

## VALIDATION · VALIDATION

**EN.** Does the month have the same number of working days?

**FR.** Le mois compte-t-il le même nombre de jours ouvrés ?

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Commenting on every indicator.
- Calling two points a "trend".

**FR**

- Commenter chaque indicateur.
- Appeler « tendance » deux points.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Customer_Service.xlsx](../../datasets/Customer_Service.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Find the figure that bothers you. The others can wait.
>
> **FR.** Trouvez le chiffre qui dérange. Les autres peuvent attendre.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-085](../../04-Excel/prompts/GR-XLS-085.md) · Write the monthly comment for an Excel report · Rédiger le commentaire mensuel d'un reporting Excel
- [GR-FIN-009](../../09-Finance-Accounting/prompts/GR-FIN-009.md) · Compare two balance sheets · Comparer deux bilans
- [GR-SQL-013](../../07-SQL/prompts/GR-SQL-013.md) · Analyse a funnel or an event sequence · Analyser un entonnoir ou une séquence d'événements

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
