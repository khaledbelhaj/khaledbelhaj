# GR-ENG-020 · Document a prompt for a team

### Documenter un prompt pour une équipe

[Prompt Engineering](../README.md) · [Ingénierie de prompts](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-ENG-020)

| Field | Value |
|---|---|
| **ID** | GR-ENG-020 |
| **CATEGORY** | Prompt Engineering · Methods and tests |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 6 min |
| **FOR** | Digital transformation, Trainer, Microsoft 365 user |

## OBJECTIVE · OBJECTIF

**EN.** Create a prompt's card so that others use it properly.

**FR.** Créer la fiche d'un prompt pour que d'autres l'utilisent correctement.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{ORIGINAL_PROMPT}}` | Original prompt | Prompt d'origine | Analyse my sales · Analyse mes ventes |
| `{{USAGE_SITUATION}}` | Situation of use | Situation d'usage | Every Monday, for the 9 am meeting · Chaque lundi, pour la réunion de 9 h |
| `{{KNOWN_ISSUES}}` | Known issues | Problèmes connus | September file often late · Fichier de septembre souvent en retard |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a prompt engineering specialist who tests before concluding.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Create a prompt's card so that others use it properly.

# Data supplied
- Original prompt: {{ORIGINAL_PROMPT}}
- Situation of use: {{USAGE_SITUATION}}
- Known issues: {{KNOWN_ISSUES}}

# Method
1. Write goal, use cases and cases to avoid.
2. Describe inputs, output and fictitious example.
3. Add check, common errors and forbidden data.
4. Record version, date, author and tested tool.

# Rules
- Keep the prompt author's intent.
- Never claim that a prompt guarantees an accurate answer.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
One-page card ready to share.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es spécialiste de l'ingénierie de prompts qui teste avant de conclure.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Créer la fiche d'un prompt pour que d'autres l'utilisent correctement.

# Données fournies
- Prompt d'origine : {{ORIGINAL_PROMPT}}
- Situation d'usage : {{USAGE_SITUATION}}
- Problèmes connus : {{KNOWN_ISSUES}}

# Méthode
1. Écris objectif, cas d'usage et cas à éviter.
2. Décris entrées, sortie et exemple fictif.
3. Ajoute contrôle, erreurs fréquentes et données interdites.
4. Note version, date, auteur et outil testé.

# Règles
- Conserve l'intention de l'auteur du prompt.
- N'affirme jamais qu'un prompt garantit une réponse exacte.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Fiche d'une page prête à partager.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** One-page card ready to share.

**FR.** Fiche d'une page prête à partager.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Avoid: customer contracts. Tested on 12 March on a single tool. Next review: June.

**FR.** À éviter : contrats clients. Testé le 12 mars sur un seul outil. Prochaine révision : juin.

## VALIDATION · VALIDATION

**EN.** A colleague gets a correct result first time.

**FR.** Un collègue obtient un résultat correct du premier coup.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Sharing the prompt without its limits.
- Forgetting the test date.

**FR**

- Partager le prompt sans dire ses limites.
- Oublier la date de test.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Write "when not to use it" first. It is the most useful line.
>
> **FR.** Écrivez « quand ne pas l'utiliser » en premier. C'est la ligne la plus lue.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-ENG-016](GR-ENG-016.md) · Choose the right output format · Choisir le bon format de sortie
- [GR-ENG-013](GR-ENG-013.md) · Test a prompt's stability · Tester la stabilité d'un prompt
- [GR-PAU-009](../../18-Power-Automate/prompts/GR-PAU-009.md) · Add AI to a flow with control · Ajouter l'IA dans un flux avec contrôle

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
