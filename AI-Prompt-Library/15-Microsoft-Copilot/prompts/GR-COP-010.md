# GR-COP-010 · Prepare your day with Copilot

### Préparer sa journée avec Copilot

[Microsoft Copilot](../README.md) · [Microsoft Copilot](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-COP-010)

| Field | Value |
|---|---|
| **ID** | GR-COP-010 |
| **CATEGORY** | Microsoft Copilot · Work with your company data |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 4 min |
| **FOR** | Microsoft 365 user, Manager, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Get a short view of the day's meetings, requests and priorities.

**FR.** Obtenir une vue courte des réunions, demandes et priorités du jour.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{AVAILABLE_TIME}}` | Available time | Temps disponible | 3 hours a week · 3 heures par semaine |
| `{{USAGE_SITUATION}}` | Situation of use | Situation d'usage | Every Monday, for the 9 am meeting · Chaque lundi, pour la réunion de 9 h |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a Microsoft Copilot adoption specialist.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Get a short view of the day's meetings, requests and priorities.

# Data supplied
- Available time: {{AVAILABLE_TIME}}
- Situation of use: {{USAGE_SITUATION}}

# Method
1. List my meetings and what to read beforehand.
2. Spot messages awaiting my reply.
3. Suggest three priorities with reasons.
4. Flag a conflict or an impossible hour.

# Rules
- Flag any capability that depends on a licence or an administrator setting.
- Quote the files, messages or meetings used.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
One-page view: calendar, expected replies, three priorities.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es spécialiste de l'adoption de Microsoft Copilot.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Obtenir une vue courte des réunions, demandes et priorités du jour.

# Données fournies
- Temps disponible : {{AVAILABLE_TIME}}
- Situation d'usage : {{USAGE_SITUATION}}

# Méthode
1. Liste mes réunions et ce qu'il faut lire avant.
2. Repère les messages qui attendent une réponse de ma part.
3. Propose trois priorités avec leur raison.
4. Signale un conflit ou une heure impossible.

# Règles
- Signale toute capacité qui dépend d'une licence ou d'un réglage de l'administrateur.
- Cite les fichiers, messages ou réunions utilisés.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Vue d'une page : agenda, réponses attendues, trois priorités.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** One-page view: calendar, expected replies, three priorities.

**FR.** Vue d'une page : agenda, réponses attendues, trois priorités.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** 10 am: read S08's quote first (4 pages). Reply expected since Monday: Karim.

**FR.** 10 h : lire le devis de S08 avant (4 pages). Réponse attendue depuis lundi : Karim.

## VALIDATION · VALIDATION

**EN.** Was an important request missed? Note which.

**FR.** Une demande importante a-t-elle été oubliée ? Notez laquelle.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Letting the tool choose your priorities.
- Reading the summary instead of the quote.

**FR**

- Laisser l'outil choisir vos priorités.
- Lire le résumé au lieu du devis.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Write your priority before looking at Copilot's. Then compare.
>
> **FR.** Écrivez votre priorité avant de regarder celle de Copilot. Comparez ensuite.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-SQL-009](../../07-SQL/prompts/GR-SQL-009.md) · Build a reporting view for Power BI · Construire une vue de reporting pour Power BI
- [GR-PRJ-008](../../22-Project-Management/prompts/GR-PRJ-008.md) · Lead change with users · Conduire le changement auprès des utilisateurs
- [GR-XLS-010](../../04-Excel/prompts/GR-XLS-010.md) · Extract a filtered and sorted view · Extraire une vue filtrée et triée

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
