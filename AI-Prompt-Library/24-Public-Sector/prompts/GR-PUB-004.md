# GR-PUB-004 · Write a note to a public decision-maker

### Rédiger une note au décideur public

[Public Sector](../README.md) · [Secteur public](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PUB-004)

| Field | Value |
|---|---|
| **ID** | GR-PUB-004 |
| **CATEGORY** | Public Sector · Write and serve |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Public sector, Manager, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Inform a public decision with facts, options and effects.

**FR.** Éclairer une décision publique avec faits, options et effets.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{DECISION_NEEDED}}` | Decision needed | Décision attendue | Keep or replace supplier S09 · Garder ou remplacer le fournisseur S09 |
| `{{KNOWN_FACTS}}` | Established facts | Faits établis | 27 orders, one delivered on time · 27 commandes, une livrée à l'heure |
| `{{LEGAL_REFERENCES}}` | Legal references supplied | Références juridiques fournies | Official text supplied as attachment · Texte officiel fourni en pièce jointe |
| `{{AFFECTED_PEOPLE}}` | People affected | Personnes concernées | Users without internet access · Usagers sans accès internet |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an experienced, neutral and clear public officer.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Inform a public decision with facts, options and effects.

# Data supplied
- Decision needed: {{DECISION_NEEDED}}
- Established facts: {{KNOWN_FACTS}}
- Legal references supplied: {{LEGAL_REFERENCES}}
- People affected: {{AFFECTED_PEOPLE}}

# Method
1. Summarise the question and deadline.
2. Present facts with source and date.
3. Compare options: effect on {{AFFECTED_PEOPLE}}, cost, time, law.
4. Stay neutral and clearly mark the recommendation.

# Rules
- Stay neutral and treat identical cases alike.
- No decision about an entitlement is made by AI.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Two-page note, option table, sources, uncertainties.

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
Éclairer une décision publique avec faits, options et effets.

# Données fournies
- Décision attendue : {{DECISION_NEEDED}}
- Faits établis : {{KNOWN_FACTS}}
- Références juridiques fournies : {{LEGAL_REFERENCES}}
- Personnes concernées : {{AFFECTED_PEOPLE}}

# Méthode
1. Résume la question et l'échéance.
2. Présente les faits avec source et date.
3. Compare options : effet sur {{AFFECTED_PEOPLE}}, coût, délai, droit.
4. Reste neutre et marque clairement la recommandation.

# Règles
- Reste neutre et traite les cas identiques de la même façon.
- Aucune décision sur un droit n'est prise par l'IA.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Note de deux pages, tableau d'options, sources, incertitudes.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Two-page note, option table, sources, uncertainties.

**FR.** Note de deux pages, tableau d'options, sources, incertitudes.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Option 2: Saturday morning opening, 3 officers, 1,200 users concerned, review after three months.

**FR.** Option 2 : ouverture le samedi matin, 3 agents, 1 200 usagers concernés, à évaluer après trois mois.

## VALIDATION · VALIDATION

**EN.** A political opponent would judge the facts accurate.

**FR.** Un opposant politique jugerait les faits exacts.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Hiding an opinion in the facts.
- Forgetting effects on vulnerable groups.

**FR**

- Cacher l'avis dans les faits.
- Oublier les effets sur les publics fragiles.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Use two colours: what is known, what is proposed.
>
> **FR.** Séparez en deux couleurs : ce que l'on sait, ce que l'on propose.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-EXE-002](../../25-Executive-Management/prompts/GR-EXE-002.md) · Prepare a decision brief · Préparer une note de cadrage pour une décision
- [GR-GEN-015](../../01-General-AI/prompts/GR-GEN-015.md) · Compare options before a decision · Comparer des options avant une décision
- [GR-GEN-014](../../01-General-AI/prompts/GR-GEN-014.md) · Analyse competitors without speculating · Analyser des concurrents sans spéculer

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
