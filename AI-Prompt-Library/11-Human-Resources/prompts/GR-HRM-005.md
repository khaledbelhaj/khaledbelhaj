# GR-HRM-005 · Check pay equity between groups

### Vérifier l'équité salariale entre groupes

[Human Resources](../README.md) · [Ressources humaines](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-HRM-005)

| Field | Value |
|---|---|
| **ID** | GR-HRM-005 |
| **CATEGORY** | Human Resources · Measure and understand |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Human resources, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Spot pay gaps to review, with comparable job and experience.

**FR.** Repérer des écarts de salaire à examiner, à poste et expérience comparables.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{PAY_BANDS_DATA}}` | Aggregated pay data | Données salariales agrégées | level;group;median;count · niveau;groupe;médiane;effectif |
| `{{COMPARISON_CRITERIA}}` | Comparison criteria | Critères de comparaison | Price, lead time, quality · Prix, délai, qualité |
| `{{THRESHOLD}}` | Threshold | Seuil | 10,000 · 10 000 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an HR manager attentive to fairness and confidentiality.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Spot pay gaps to review, with comparable job and experience.

# Data supplied
- Aggregated pay data: {{PAY_BANDS_DATA}}
- Comparison criteria: {{COMPARISON_CRITERIA}}
- Threshold: {{THRESHOLD}}

# Method
1. Define what makes two jobs comparable.
2. Compare medians by group and level.
3. Separate explained and unexplained gaps.
4. List cases for an authorised person to review.

# Rules
- Aggregated, anonymous data, no group under {{THRESHOLD}} people, legal review.
- Work on anonymised, aggregated data; decline to assess a named person.
- Any decision about a person stays human and documented.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Method, gaps by level, limits, review plan.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es responsable RH attentif à l'équité et à la confidentialité.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Repérer des écarts de salaire à examiner, à poste et expérience comparables.

# Données fournies
- Données salariales agrégées : {{PAY_BANDS_DATA}}
- Critères de comparaison : {{COMPARISON_CRITERIA}}
- Seuil : {{THRESHOLD}}

# Méthode
1. Définis ce qui rend deux postes comparables.
2. Compare médianes par groupe et par niveau.
3. Sépare écart expliqué et non expliqué.
4. Liste les cas à revoir par une personne habilitée.

# Règles
- Données agrégées et anonymes, aucun groupe sous {{THRESHOLD}} personnes, validation juridique.
- Travaille sur des données anonymisées et agrégées ; refuse d'évaluer une personne nommée.
- Toute décision concernant une personne reste humaine et documentée.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Méthode, écarts par niveau, limites, plan de revue.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Method, gaps by level, limits, review plan.

**FR.** Méthode, écarts par niveau, limites, plan de revue.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Overall gap 11%, 4% for equal jobs. The other 7 points come from job distribution: another topic, just as real.

**FR.** Écart global 11 %, 4 % à poste égal. Les 7 points restants viennent de la répartition des postes : autre sujet, tout aussi réel.

## VALIDATION · VALIDATION

**EN.** The "performance" criterion is not itself biased.

**FR.** Le critère « performance » n'est pas lui-même biaisé.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Concluding "no problem" because the gap is "explained".
- Sharing a named file.

**FR**

- Conclure « pas de problème » car l'écart est « expliqué ».
- Partager un fichier nominatif.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** A gap explained by the job leads to another question: who gets those jobs?
>
> **FR.** Un écart expliqué par le poste mène à une autre question : qui accède à ces postes ?

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-047](../../04-Excel/prompts/GR-XLS-047.md) · Match order, receipt and invoice · Rapprocher commande, réception et facture
- [GR-TRN-008](../../19-Training-Education/prompts/GR-TRN-008.md) · Improve a CV honestly · Améliorer un CV avec honnêteté
- [GR-PUB-006](../../24-Public-Sector/prompts/GR-PUB-006.md) · Evaluate a public service with data · Évaluer un service public avec des données

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
