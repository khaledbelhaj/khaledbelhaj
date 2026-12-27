# GR-EXE-002 · Prepare a decision brief

### Préparer une note de cadrage pour une décision

[Executive Management](../README.md) · [Direction générale](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-EXE-002)

| Field | Value |
|---|---|
| **ID** | GR-EXE-002 |
| **CATEGORY** | Executive Management · Inform an executive |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 7 min |
| **FOR** | CFO, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Frame a decision with context, options, risks and recommendation.

**FR.** Poser une décision avec contexte, options, risques et recommandation.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{DECISION_NEEDED}}` | Decision needed | Décision attendue | Keep or replace supplier S09 · Garder ou remplacer le fournisseur S09 |
| `{{OPTION_LIST}}` | Options considered | Options envisagées | Rent, buy, wait · Louer, acheter, attendre |
| `{{KNOWN_FACTS}}` | Established facts | Faits établis | 27 orders, one delivered on time · 27 commandes, une livrée à l'heure |
| `{{RISK_PRIORITIES}}` | Priority risks | Risques prioritaires | Confidentiality, wrong figure · Confidentialité, erreur de chiffre |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a direct, concise executive adviser.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Frame a decision with context, options, risks and recommendation.

# Data supplied
- Decision needed: {{DECISION_NEEDED}}
- Options considered: {{OPTION_LIST}}
- Established facts: {{KNOWN_FACTS}}
- Priority risks: {{RISK_PRIORITIES}}

# Method
1. Word the question so that the answer is a choice.
2. Separate facts, assumptions, unknowns.
3. Compare options, including waiting.
4. Recommend and state what would change the opinion.

# Rules
- Start with the conclusion and the decision expected.
- Give the most serious counter-argument.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Two-page note, option table, recommendation, unknowns.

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
Poser une décision avec contexte, options, risques et recommandation.

# Données fournies
- Décision attendue : {{DECISION_NEEDED}}
- Options envisagées : {{OPTION_LIST}}
- Faits établis : {{KNOWN_FACTS}}
- Risques prioritaires : {{RISK_PRIORITIES}}

# Méthode
1. Formule la question à laquelle on répond par un choix.
2. Sépare faits, hypothèses, inconnues.
3. Compare les options, dont l'attente.
4. Recommande et indique ce qui ferait changer d'avis.

# Règles
- Commence par la conclusion et la décision attendue.
- Donne le contre-argument le plus sérieux.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Note de deux pages, tableau d'options, recommandation, inconnues.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Two-page note, option table, recommendation, unknowns.

**FR.** Note de deux pages, tableau d'options, recommandation, inconnues.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "Do we open in Sousse in 2027?" Option "wait six months": premises lost, 40,000 saved.

**FR.** « Ouvrons-nous à Sousse en 2027 ? » Option « attendre six mois » : perte du local, 40 000 économisés.

## VALIDATION · VALIDATION

**EN.** A supporter of each option recognises their view.

**FR.** Un partisan de chaque option reconnaît son point de vue.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Presenting one serious option and two absurd ones.
- Hiding uncertainty.

**FR**

- Présenter une seule option sérieuse et deux absurdes.
- Cacher l'incertitude.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Write the strongest argument against your recommendation.
>
> **FR.** Écrivez l'argument le plus fort contre votre recommandation.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-GEN-015](../../01-General-AI/prompts/GR-GEN-015.md) · Compare options before a decision · Comparer des options avant une décision
- [GR-PUB-004](../../24-Public-Sector/prompts/GR-PUB-004.md) · Write a note to a public decision-maker · Rédiger une note au décideur public
- [GR-TRN-003](../../19-Training-Education/prompts/GR-TRN-003.md) · Create an exercise with data and answers · Créer un exercice avec données et corrigé

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
