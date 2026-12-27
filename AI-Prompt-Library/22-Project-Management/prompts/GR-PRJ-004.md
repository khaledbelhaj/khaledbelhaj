# GR-PRJ-004 · Set up a useful risk register

### Établir un registre des risques utile

[Project Management](../README.md) · [Gestion de projet](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PRJ-004)

| Field | Value |
|---|---|
| **ID** | GR-PRJ-004 |
| **CATEGORY** | Project Management · Launch and plan |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Manager, Power BI consultant, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** List risks worth acting on, with trigger and owner.

**FR.** Lister les risques qui méritent une action, avec déclencheur et responsable.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{PROJECT_IDEA}}` | Project idea | Idée de projet | Close in 4 days instead of 9 · Clôturer en 4 jours au lieu de 9 |
| `{{KNOWN_ISSUES}}` | Known issues | Problèmes connus | September file often late · Fichier de septembre souvent en retard |
| `{{STAKEHOLDERS}}` | Stakeholders (roles) | Parties prenantes (rôles) | Management, accounting, branches · Direction, comptabilité, agences |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an experienced project manager who makes risks visible.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
List risks worth acting on, with trigger and owner.

# Data supplied
- Project idea: {{PROJECT_IDEA}}
- Known issues: {{KNOWN_ISSUES}}
- Stakeholders (roles): {{STAKEHOLDERS}}

# Method
1. Word each risk: cause, event, effect.
2. Assess likelihood and effect with a reason.
3. Choose: avoid, reduce, transfer, accept.
4. Define the signal that triggers the plan.

# Rules
- Name an owner and a date for each action, or write "to be specified".
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Ten risks at most, sorted, with signal, action, owner.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es chef de projet expérimenté qui rend les risques visibles.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Lister les risques qui méritent une action, avec déclencheur et responsable.

# Données fournies
- Idée de projet : {{PROJECT_IDEA}}
- Problèmes connus : {{KNOWN_ISSUES}}
- Parties prenantes (rôles) : {{STAKEHOLDERS}}

# Méthode
1. Formule chaque risque : cause, événement, effet.
2. Évalue probabilité et effet avec une raison.
3. Choisis : éviter, réduire, transférer, accepter.
4. Définis le signal qui déclenche le plan.

# Règles
- Nomme un responsable et une date pour chaque action, ou écris « à préciser ».
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Dix risques au plus, triés, avec signal, action, responsable.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Ten risks at most, sorted, with signal, action, owner.

**FR.** Dix risques au plus, triés, avec signal, action, responsable.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Database access not granted by 1 March: the project switches to CSV extracts.

**FR.** Accès à la base non accordé au 1er mars : le projet passe sur des extraits CSV.

## VALIDATION · VALIDATION

**EN.** Each major risk has a named owner and review date.

**FR.** Chaque risque majeur a un responsable nommé et une date de revue.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Writing "risk of delay".
- Filling the register then forgetting it.

**FR**

- Écrire « risque de retard ».
- Remplir le registre puis l'oublier.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Ask the team: "It is December and we failed. Why?"
>
> **FR.** Demandez à l'équipe : « Nous sommes en décembre et c'est un échec. Pourquoi ? »

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-GOV-005](../../21-AI-Governance/prompts/GR-GOV-005.md) · Keep a register of AI uses · Tenir un registre des usages d'IA
- [GR-SAL-004](../../12-Sales-Marketing/prompts/GR-SAL-004.md) · Detect customers at risk of leaving · Détecter les clients qui risquent de partir
- [GR-GEN-012](../../01-General-AI/prompts/GR-GEN-012.md) · Run a focused PESTEL analysis · Réaliser une analyse PESTEL ciblée

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
