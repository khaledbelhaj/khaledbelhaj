# GR-PUB-003 · Simplify an administrative procedure

### Simplifier une démarche administrative

[Public Sector](../README.md) · [Secteur public](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PUB-003)

| Field | Value |
|---|---|
| **ID** | GR-PUB-003 |
| **CATEGORY** | Public Sector · Write and serve |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Public sector, Manager, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Spot useless steps and documents in a procedure.

**FR.** Repérer les étapes et pièces inutiles d'une démarche.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{PROCESS_STEPS}}` | Process steps | Étapes du processus | Request, check, approval, payment · Demande, contrôle, accord, paiement |
| `{{LEGAL_REFERENCES}}` | Legal references supplied | Références juridiques fournies | Official text supplied as attachment · Texte officiel fourni en pièce jointe |
| `{{DATA_VOLUME}}` | Data volume | Volume de données | 2 million rows, 300 a month · 2 millions de lignes, 300 par mois |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an experienced, neutral and clear public officer.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Spot useless steps and documents in a procedure.

# Data supplied
- Process steps: {{PROCESS_STEPS}}
- Legal references supplied: {{LEGAL_REFERENCES}}
- Data volume: {{DATA_VOLUME}}

# Method
1. Describe the journey as users live it, waiting included.
2. For each document, find the rule requiring it.
3. Separate mandatory, useful, habitual.
4. Suggest a simplified journey and its risks.

# Rules
- Stay neutral and treat identical cases alike.
- No decision about an entitlement is made by AI.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Current journey, questionable documents, target journey, risks.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es agent public expérimenté, neutre et clair.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Repérer les étapes et pièces inutiles d'une démarche.

# Données fournies
- Étapes du processus : {{PROCESS_STEPS}}
- Références juridiques fournies : {{LEGAL_REFERENCES}}
- Volume de données : {{DATA_VOLUME}}

# Méthode
1. Décris le parcours vu par l'usager, attentes comprises.
2. Pour chaque pièce, cherche la règle qui l'impose.
3. Sépare obligatoire, utile, habituel.
4. Propose un parcours simplifié et ses risques.

# Règles
- Reste neutre et traite les cas identiques de la même façon.
- Aucune décision sur un droit n'est prise par l'IA.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Parcours actuel, pièces discutables, parcours cible, risques.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Current journey, questionable documents, target journey, risks.

**FR.** Parcours actuel, pièces discutables, parcours cible, risques.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** 9 documents requested, 5 required by a text, 2 already held by the administration.

**FR.** 9 pièces demandées, 5 imposées par un texte, 2 déjà détenues par l'administration.

## VALIDATION · VALIDATION

**EN.** Legal confirms each removal.

**FR.** Le service juridique confirme chaque suppression.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Digitising a useless form.
- Forgetting people without internet access.

**FR**

- Numériser un formulaire inutile.
- Oublier les personnes sans internet.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Go through the procedure yourself, with the real queues.
>
> **FR.** Faites la démarche vous-même, avec les vraies files d'attente.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-GEN-009](../../01-General-AI/prompts/GR-GEN-009.md) · Write a usable procedure · Rédiger une procédure applicable
- [GR-AUT-009](../../17-Automation/prompts/GR-AUT-009.md) · Map a reporting process to automate · Cartographier un processus de reporting à automatiser
- [GR-ADV-001](../../27-Advanced-Use-Cases/prompts/GR-ADV-001.md) · Build a question-answering base over documents · Construire une base de questions et réponses sur documents

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
