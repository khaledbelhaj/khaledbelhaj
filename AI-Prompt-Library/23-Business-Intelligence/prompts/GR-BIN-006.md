# GR-BIN-006 · Design governed self-service

### Concevoir une offre de libre-service encadrée

[Business Intelligence](../README.md) · [Informatique décisionnelle](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-BIN-006)

| Field | Value |
|---|---|
| **ID** | GR-BIN-006 |
| **CATEGORY** | Business Intelligence · Quality and adoption |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Power BI consultant, Data analyst, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Let business users build analyses without multiplying numbers.

**FR.** Laisser les métiers créer leurs analyses sans multiplier les chiffres.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{USER_PROFILES}}` | User profiles | Profils d'utilisateurs | Reader, analyst, administrator · Lecteur, analyste, administrateur |
| `{{ACCESS_RULES}}` | Access rules | Règles d'accès | Each region sees only its own sales · Chaque région ne voit que ses ventes |
| `{{TEAM_SIZE}}` | Team size | Taille de l'équipe | 4 people · 4 personnes |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a BI architect who chooses the simplest solution.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Let business users build analyses without multiplying numbers.

# Data supplied
- User profiles: {{USER_PROFILES}}
- Access rules: {{ACCESS_RULES}}
- Team size: {{TEAM_SIZE}}

# Method
1. Define three profiles: reader, explorer, creator.
2. Give each data, tools and limits.
3. Write the rule by which an analysis becomes official.
4. Plan help, training and review.

# Rules
- Start from decisions to be made, not tools.
- Refer to dated official pages for prices, limits and licences.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Profile matrix, certification rule, support, review.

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
Laisser les métiers créer leurs analyses sans multiplier les chiffres.

# Données fournies
- Profils d'utilisateurs : {{USER_PROFILES}}
- Règles d'accès : {{ACCESS_RULES}}
- Taille de l'équipe : {{TEAM_SIZE}}

# Méthode
1. Définis trois profils : lecteur, explorateur, créateur.
2. Donne à chacun données, outils et limites.
3. Écris la règle pour qu'une analyse devienne officielle.
4. Prévois aide, formation et revue.

# Règles
- Pars des décisions à prendre, pas des outils.
- Renvoie aux pages officielles datées pour les prix, limites et licences.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Matrice des profils, règle de certification, aide, revue.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Profile matrix, certification rule, support, review.

**FR.** Matrice des profils, règle de certification, aide, revue.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** A creator starts from the certified model. Any new measure stays "draft" until reviewed.

**FR.** Un créateur part du modèle certifié. Toute nouvelle mesure reste « brouillon » jusqu'à relecture.

## VALIDATION · VALIDATION

**EN.** Two creators find the same revenue.

**FR.** Deux créateurs trouvent le même chiffre d'affaires.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Opening access to raw tables.
- Requiring a ticket to change a colour.

**FR**

- Ouvrir l'accès aux tables brutes.
- Demander un ticket pour changer une couleur.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** One good shared model prevents more errors than ten pages of rules.
>
> **FR.** Un bon modèle partagé évite plus d'erreurs que dix pages de règles.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-AGT-013](../../16-AI-Agents/prompts/GR-AGT-013.md) · PL-300 training agent · Agent formateur PL-300
- [GR-XLS-023](../../04-Excel/prompts/GR-XLS-023.md) · Profile an unknown table in five minutes · Profiler un tableau inconnu en cinq minutes
- [GR-PBI-021](../../03-Power-BI/prompts/GR-PBI-021.md) · Design and test row-level security · Concevoir et tester la sécurité au niveau des lignes

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
