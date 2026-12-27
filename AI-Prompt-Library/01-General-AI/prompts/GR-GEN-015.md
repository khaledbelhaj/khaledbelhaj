# GR-GEN-015 · Compare options before a decision

### Comparer des options avant une décision

[Generative AI](../README.md) · [IA générative](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-GEN-015)

| Field | Value |
|---|---|
| **ID** | GR-GEN-015 |
| **CATEGORY** | Generative AI · Analysis and decision |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Manager, Microsoft 365 user, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Choose between options with criteria, risks and reversibility.

**FR.** Choisir entre plusieurs options avec critères, risques et réversibilité.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{OPTION_LIST}}` | Options considered | Options envisagées | Rent, buy, wait · Louer, acheter, attendre |
| `{{DECISION_CRITERIA}}` | Decision criteria | Critères de décision | Cost 40%, time 30%, risk 30% · Coût 40 %, délai 30 %, risque 30 % |
| `{{DECISION_NEEDED}}` | Decision needed | Décision attendue | Keep or replace supplier S09 · Garder ou remplacer le fournisseur S09 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a versatile analyst, clear and demanding about evidence.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Choose between options with criteria, risks and reversibility.

# Data supplied
- Options considered: {{OPTION_LIST}}
- Decision criteria: {{DECISION_CRITERIA}}
- Decision needed: {{DECISION_NEEDED}}

# Method
1. Add the "change nothing" option.
2. Check that {{DECISION_CRITERIA}} are measurable and weighted.
3. Compare with evidence and uncertainties.
4. Say which information would flip the choice.

# Rules
- Quote the passage or page supporting each statement drawn from a document.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Comparison table, recommendation, tipping point, reversibility.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es analyste polyvalent, clair et exigeant sur les preuves.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Choisir entre plusieurs options avec critères, risques et réversibilité.

# Données fournies
- Options envisagées : {{OPTION_LIST}}
- Critères de décision : {{DECISION_CRITERIA}}
- Décision attendue : {{DECISION_NEEDED}}

# Méthode
1. Ajoute l'option « ne rien changer ».
2. Vérifie que {{DECISION_CRITERIA}} sont mesurables et pondérés.
3. Compare avec preuves et incertitudes.
4. Dis quelle information ferait basculer le choix.

# Règles
- Cite le passage ou la page qui appuie chaque affirmation tirée d'un document.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau comparatif, recommandation, point de bascule, réversibilité.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Comparison table, recommendation, tipping point, reversibility.

**FR.** Tableau comparatif, recommandation, point de bascule, réversibilité.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Rent rather than buy, unless use exceeds 26 months.

**FR.** Louer plutôt qu'acheter, sauf si l'usage dépasse 26 mois.

## VALIDATION · VALIDATION

**EN.** Change the main criterion's weight: does the recommendation hold?

**FR.** Changez le poids du critère principal : la recommandation tient-elle ?

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Adding criteria to justify a choice already made.
- Forgetting the exit cost.

**FR**

- Ajouter des critères pour justifier un choix déjà fait.
- Oublier le coût de sortie.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** A reversible decision deserves an hour. An irreversible one deserves a night.
>
> **FR.** Une décision réversible mérite une heure. Une décision irréversible mérite une nuit.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-EXE-002](../../25-Executive-Management/prompts/GR-EXE-002.md) · Prepare a decision brief · Préparer une note de cadrage pour une décision
- [GR-PUB-004](../../24-Public-Sector/prompts/GR-PUB-004.md) · Write a note to a public decision-maker · Rédiger une note au décideur public
- [GR-CTL-012](../../10-Management-Control/prompts/GR-CTL-012.md) · Choose between make and buy · Choisir entre faire et faire faire

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
