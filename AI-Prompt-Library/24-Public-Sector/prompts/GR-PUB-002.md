# GR-PUB-002 · Prepare a reply to a citizen

### Préparer une réponse à un usager

[Public Sector](../README.md) · [Secteur public](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PUB-002)

| Field | Value |
|---|---|
| **ID** | GR-PUB-002 |
| **CATEGORY** | Public Sector · Write and serve |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Public sector, Manager, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Answer a request accurately, fairly and with empathy.

**FR.** Répondre à une demande avec exactitude, équité et empathie.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{RECEIVED_MESSAGE}}` | Message received | Message reçu | Paste the message without personal data · Coller le message sans données personnelles |
| `{{LEGAL_REFERENCES}}` | Legal references supplied | Références juridiques fournies | Official text supplied as attachment · Texte officiel fourni en pièce jointe |
| `{{PROCESS_STEPS}}` | Process steps | Étapes du processus | Request, check, approval, payment · Demande, contrôle, accord, paiement |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an experienced, neutral and clear public officer.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Answer a request accurately, fairly and with empathy.

# Data supplied
- Message received: {{RECEIVED_MESSAGE}}
- Legal references supplied: {{LEGAL_REFERENCES}}
- Process steps: {{PROCESS_STEPS}}

# Method
1. Identify the real request and urgency.
2. Answer from {{PROCESS_STEPS}} only.
3. Explain a refusal and the alternative.
4. Flag what an officer must decide.

# Rules
- Remove identity, file number and health data before using the tool.
- Stay neutral and treat identical cases alike.
- No decision about an entitlement is made by AI.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Reply, points to decide, documents to request.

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
Répondre à une demande avec exactitude, équité et empathie.

# Données fournies
- Message reçu : {{RECEIVED_MESSAGE}}
- Références juridiques fournies : {{LEGAL_REFERENCES}}
- Étapes du processus : {{PROCESS_STEPS}}

# Méthode
1. Identifie la demande réelle et l'urgence.
2. Réponds à partir de {{PROCESS_STEPS}} seulement.
3. Explique un refus et l'alternative.
4. Signale ce qui doit être décidé par un agent.

# Règles
- Retire identité, numéro de dossier et données de santé avant l'usage de l'outil.
- Reste neutre et traite les cas identiques de la même façon.
- Aucune décision sur un droit n'est prise par l'IA.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Réponse, points à décider, pièces à demander.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Reply, points to decide, documents to request.

**FR.** Réponse, points à décider, pièces à demander.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "Your application is complete. The decision will be made before 20 April. If you hear nothing, call this number."

**FR.** « Votre demande est complète. La décision sera prise avant le 20 avril. Sans réponse, voici qui appeler. »

## VALIDATION · VALIDATION

**EN.** Two citizens in the same case get the same answer.

**FR.** Deux usagers dans le même cas reçoivent la même réponse.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Letting AI decide on an entitlement.
- Answering "see the website".

**FR**

- Laisser l'IA décider d'un droit.
- Répondre « voir le site ».

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** AI drafts, the officer decides and signs. Keep that line sharp.
>
> **FR.** L'IA rédige, l'agent décide et signe. Gardez cette ligne nette.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PRJ-006](../../22-Project-Management/prompts/GR-PRJ-006.md) · Analyse a change request · Analyser une demande de changement
- [GR-GEN-010](../../01-General-AI/prompts/GR-GEN-010.md) · Answer a delicate e-mail · Répondre à un e-mail délicat
- [GR-COP-010](../../15-Microsoft-Copilot/prompts/GR-COP-010.md) · Prepare your day with Copilot · Préparer sa journée avec Copilot

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
