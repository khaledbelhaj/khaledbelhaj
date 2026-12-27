# GR-PRJ-006 · Analyse a change request

### Analyser une demande de changement

[Project Management](../README.md) · [Gestion de projet](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PRJ-006)

| Field | Value |
|---|---|
| **ID** | GR-PRJ-006 |
| **CATEGORY** | Project Management · Run and close |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Manager, Power BI consultant, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Measure a request's effect on time, cost and quality, then decide.

**FR.** Mesurer l'effet d'une demande sur délai, coût, qualité et décider.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{CHANGE_REQUEST}}` | Change requested | Changement demandé | Replace Mktg with Marketing · Remplacer Mktg par Marketing |
| `{{PROJECT_BASELINE}}` | Project baseline | Référence du projet | 7 deliverables, end on 12 May, 18,000 · 7 livrables, fin le 12 mai, 18 000 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an experienced project manager who makes risks visible.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Measure a request's effect on time, cost and quality, then decide.

# Data supplied
- Change requested: {{CHANGE_REQUEST}}
- Project baseline: {{PROJECT_BASELINE}}

# Method
1. Restate the need behind the request.
2. Assess the effect on time, cost, quality and risks.
3. Suggest three answers: accept, trade, postpone.
4. Write the message to the requester.

# Rules
- Name an owner and a date for each action, or write "to be specified".
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Impact sheet, options, recommendation, message.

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
Mesurer l'effet d'une demande sur délai, coût, qualité et décider.

# Données fournies
- Changement demandé : {{CHANGE_REQUEST}}
- Référence du projet : {{PROJECT_BASELINE}}

# Méthode
1. Reformule le besoin derrière la demande.
2. Évalue l'effet sur délai, coût, qualité et risques.
3. Propose trois réponses : accepter, échanger, reporter.
4. Écris le message au demandeur.

# Règles
- Nomme un responsable et une date pour chaque action, ou écris « à préciser ».
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Fiche d'impact, options, recommandation, message.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Impact sheet, options, recommendation, message.

**FR.** Fiche d'impact, options, recommandation, message.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "Just one more filter": 3 days, because the data does not exist in the source.

**FR.** « Juste un filtre de plus » : 3 jours, car la donnée n'existe pas dans la source.

## VALIDATION · VALIDATION

**EN.** The decision and its author are written down.

**FR.** La décision et son auteur sont écrits.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Saying yes in the corridor.
- Refusing without offering a trade.

**FR**

- Dire oui dans le couloir.
- Refuser sans proposer d'échange.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Answer "yes, and here is what we remove".
>
> **FR.** Répondez « oui, et voici ce que nous retirons ».

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XPB-012](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-012.md) · Audit data quality before migration · Auditer la qualité des données avant migration
- [GR-PRO-005](../../13-Procurement/prompts/GR-PRO-005.md) · Score supplier performance · Noter la performance des fournisseurs
- [GR-PRO-002](../../13-Procurement/prompts/GR-PRO-002.md) · Write a purchasing specification · Rédiger un cahier des charges d'achat

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
