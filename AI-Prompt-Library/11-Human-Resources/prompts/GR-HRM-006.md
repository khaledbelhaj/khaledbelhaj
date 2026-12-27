# GR-HRM-006 · Build an HR dashboard

### Construire un tableau de bord social

[Human Resources](../README.md) · [Ressources humaines](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-HRM-006)

| Field | Value |
|---|---|
| **ID** | GR-HRM-006 |
| **CATEGORY** | Human Resources · Measure and understand |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Human resources, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Choose useful indicators that respect people.

**FR.** Choisir des indicateurs utiles qui respectent les personnes.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{AVAILABLE_KPIS}}` | Available indicators | Indicateurs disponibles | Sales, margin, response time · Ventes, marge, délai de réponse |
| `{{DECISION_LIST}}` | Decisions to inform | Décisions à éclairer | Hire, change supplier · Recruter, changer de fournisseur |
| `{{THRESHOLD}}` | Threshold | Seuil | 10,000 · 10 000 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an HR manager attentive to fairness and confidentiality.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Choose useful indicators that respect people.

# Data supplied
- Available indicators: {{AVAILABLE_KPIS}}
- Decisions to inform: {{DECISION_LIST}}
- Threshold: {{THRESHOLD}}

# Method
1. Start from the decisions in {{DECISION_LIST}}.
2. Choose seven indicators with a written definition.
3. Set the maximum level of detail and access.
4. Add the question to ask for each alert.

# Rules
- Hide any result covering fewer than {{THRESHOLD}} people.
- Work on anonymised, aggregated data; decline to assess a named person.
- Any decision about a person stays human and documented.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Sheet per indicator, mock-up, access rules.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es responsable RH attentif à l'équité et à la confidentialité.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Choisir des indicateurs utiles qui respectent les personnes.

# Données fournies
- Indicateurs disponibles : {{AVAILABLE_KPIS}}
- Décisions à éclairer : {{DECISION_LIST}}
- Seuil : {{THRESHOLD}}

# Méthode
1. Pars des décisions de {{DECISION_LIST}}.
2. Choisis sept indicateurs avec définition écrite.
3. Fixe le niveau de détail maximal et l'accès.
4. Ajoute la question à se poser pour chaque alerte.

# Règles
- Masque tout résultat portant sur moins de {{THRESHOLD}} personnes.
- Travaille sur des données anonymisées et agrégées ; refuse d'évaluer une personne nommée.
- Toute décision concernant une personne reste humaine et documentée.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Fiche par indicateur, maquette, règles d'accès.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Sheet per indicator, mock-up, access rules.

**FR.** Fiche par indicateur, maquette, règles d'accès.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Departures: rolling 12-month rate, by department of more than ten people.

**FR.** Départs : taux sur 12 mois glissants, par service de plus de dix personnes.

## VALIDATION · VALIDATION

**EN.** No filter allows finding a person.

**FR.** Aucun filtre ne permet de retrouver une personne.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Showing lateness by name.
- Copying definitions from another country.

**FR**

- Afficher les retards par nom.
- Copier les définitions d'un autre pays.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [HR_Analytics.xlsx](../../datasets/HR_Analytics.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Test combined filters. Department + age + contract soon points to someone.
>
> **FR.** Testez les filtres combinés. Service + âge + contrat désigne vite quelqu'un.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XPB-039](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-039.md) · Migrate an HR dashboard from Excel to Power BI · Migrer un tableau de bord RH d'Excel vers Power BI
- [GR-CTL-013](../../10-Management-Control/prompts/GR-CTL-013.md) · Design a management dashboard · Concevoir un tableau de bord de gestion
- [GR-BIN-002](../../23-Business-Intelligence/prompts/GR-BIN-002.md) · Create a shared indicator glossary · Créer un glossaire d'indicateurs partagé

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
