# GR-EXE-001 · Write a one-page executive summary

### Rédiger une synthèse d'une page pour la direction

[Executive Management](../README.md) · [Direction générale](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-EXE-001)

| Field | Value |
|---|---|
| **ID** | GR-EXE-001 |
| **CATEGORY** | Executive Management · Inform an executive |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 6 min |
| **FOR** | CFO, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Give an executive the answer, evidence and decision on one page.

**FR.** Donner à un dirigeant la réponse, les preuves et la décision en une page.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{DOCUMENT}}` | Document | Document | Annual report, 48 pages · Rapport annuel, 48 pages |
| `{{DECISION_NEEDED}}` | Decision needed | Décision attendue | Keep or replace supplier S09 · Garder ou remplacer le fournisseur S09 |
| `{{TARGET_AUDIENCE}}` | Target audience | Public visé | Management committee · Comité de direction |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a direct, concise executive adviser.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Give an executive the answer, evidence and decision on one page.

# Data supplied
- Document: {{DOCUMENT}}
- Decision needed: {{DECISION_NEEDED}}
- Target audience: {{TARGET_AUDIENCE}}

# Method
1. Write the conclusion first.
2. Keep three quantified pieces of evidence with source.
3. Show options and recommendation.
4. End with the decision, its date and cost.

# Rules
- Start with the conclusion and the decision expected.
- Give the most serious counter-argument.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
One 250-word page, understandable without an appendix.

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
Donner à un dirigeant la réponse, les preuves et la décision en une page.

# Données fournies
- Document : {{DOCUMENT}}
- Décision attendue : {{DECISION_NEEDED}}
- Public visé : {{TARGET_AUDIENCE}}

# Méthode
1. Écris la conclusion en premier.
2. Garde trois preuves chiffrées et leur source.
3. Montre options et recommandation.
4. Termine par la décision, sa date et son coût.

# Règles
- Commence par la conclusion et la décision attendue.
- Donne le contre-argument le plus sérieux.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Une page de 250 mots, sans annexe nécessaire pour comprendre.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** One 250-word page, understandable without an appendix.

**FR.** Une page de 250 mots, sans annexe nécessaire pour comprendre.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "We propose leaving S09 before June. One delivery on time out of 27 in 2025. Estimated transition cost: 6,000."

**FR.** « Nous proposons de quitter S09 avant juin. Une livraison à l'heure sur 27 en 2025. Coût de transition estimé : 6 000. »

## VALIDATION · VALIDATION

**EN.** Read only the first sentence: is the decision clear?

**FR.** Lisez seulement la première phrase : la décision est-elle claire ?

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Telling the approach before the result.
- Writing "consideration should be given".

**FR**

- Raconter la démarche avant le résultat.
- Écrire « il convient d'envisager ».

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Procurement.xlsx](../../datasets/Procurement.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** An executive reads the first line and the bold figures. Put everything there.
>
> **FR.** Un dirigeant lit la première ligne et les chiffres en gras. Placez tout là.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-VIZ-005](../../20-Data-Visualization/prompts/GR-VIZ-005.md) · Design an executive summary page · Dessiner une page de synthèse pour dirigeants
- [GR-DAT-011](../../08-Data-Analysis/prompts/GR-DAT-011.md) · Write a defensible analysis conclusion · Rédiger une conclusion d'analyse défendable
- [GR-VIZ-011](../../20-Data-Visualization/prompts/GR-VIZ-011.md) · Build a story from data · Construire un récit à partir de données

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
