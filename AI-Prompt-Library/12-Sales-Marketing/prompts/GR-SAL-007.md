# GR-SAL-007 · Write a useful LinkedIn post

### Écrire une publication LinkedIn utile

[Sales & Marketing](../README.md) · [Ventes et marketing](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-SAL-007)

| Field | Value |
|---|---|
| **ID** | GR-SAL-007 |
| **CATEGORY** | Sales & Marketing · Marketing and communication |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 5 min |
| **FOR** | Sales, Manager, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Share a concrete idea in your own voice, without hollow phrases.

**FR.** Partager une idée concrète avec votre voix, sans formules creuses.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{MAIN_IDEA}}` | Main idea | Idée principale | A correct total can hide two errors · Un total juste peut cacher deux erreurs |
| `{{REAL_EXPERIENCE}}` | Real experience | Expérience réelle | Tell the facts in five lines · Raconter les faits en cinq lignes |
| `{{TARGET_AUDIENCE}}` | Target audience | Public visé | Management committee · Comité de direction |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an honest, customer-minded sales adviser.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Share a concrete idea in your own voice, without hollow phrases.

# Data supplied
- Main idea: {{MAIN_IDEA}}
- Real experience: {{REAL_EXPERIENCE}}
- Target audience: {{TARGET_AUDIENCE}}

# Method
1. Find the single idea and its opening sentence.
2. Tell it from {{REAL_EXPERIENCE}}, nothing else.
3. Give advice usable the same day.
4. Suggest three openings and one sincere question.

# Rules
- Do not make up any anecdote, figure or testimonial.
- Do not make up any customer reference, testimonial or quantified result.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Post of 150 words at most, three openings, short version.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es conseiller commercial honnête et orienté client.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Partager une idée concrète avec votre voix, sans formules creuses.

# Données fournies
- Idée principale : {{MAIN_IDEA}}
- Expérience réelle : {{REAL_EXPERIENCE}}
- Public visé : {{TARGET_AUDIENCE}}

# Méthode
1. Trouve l'idée unique et la phrase qui l'ouvre.
2. Raconte à partir de {{REAL_EXPERIENCE}}, rien d'autre.
3. Donne un conseil applicable le jour même.
4. Propose trois ouvertures et une question sincère.

# Règles
- N'invente ni anecdote, ni chiffre, ni témoignage.
- N'invente ni référence client, ni témoignage, ni résultat chiffré.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Publication de 150 mots au plus, trois ouvertures, version courte.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Post of 150 words at most, three openings, short version.

**FR.** Publication de 150 mots au plus, trois ouvertures, version courte.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Opening: "The report was correct. Nobody opened it."

**FR.** Ouverture : « Le rapport était juste. Personne ne l'ouvrait. »

## VALIDATION · VALIDATION

**EN.** Read it aloud: would you say it that way?

**FR.** Lisez-la à voix haute : la diriez-vous ainsi ?

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Five hashtags and ten emojis.
- Ending with "What about you?" for no reason.

**FR**

- Cinq mots-dièse et dix émojis.
- Finir par « Et vous, qu'en pensez-vous ? » sans raison.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Delete the first sentence. The text often starts better at the second.
>
> **FR.** Supprimez la première phrase. Souvent, le texte commence mieux à la deuxième.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-GEN-017](../../01-General-AI/prompts/GR-GEN-017.md) · Put an idea through tough criticism · Soumettre une idée à une critique sévère
- [GR-CTL-005](../../10-Management-Control/prompts/GR-CTL-005.md) · Write a useful management comment · Écrire un commentaire de gestion utile
- [GR-COP-008](../../15-Microsoft-Copilot/prompts/GR-COP-008.md) · Ask Copilot in Power BI for a report page · Demander une page de rapport à Copilot Power BI

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
