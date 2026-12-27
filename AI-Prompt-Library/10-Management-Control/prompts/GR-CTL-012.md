# GR-CTL-012 · Choose between make and buy

### Choisir entre faire et faire faire

[Management Control](../README.md) · [Contrôle de gestion](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-CTL-012)

| Field | Value |
|---|---|
| **ID** | GR-CTL-012 |
| **CATEGORY** | Management Control · Costs and profitability |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Management controller, CFO, Manager |

## OBJECTIVE · OBJECTIF

**EN.** Compare in-house and outsourced using only costs that change.

**FR.** Comparer production interne et achat avec les seuls coûts qui changent.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{COST_STRUCTURE}}` | Cost structure | Structure des coûts | Fixed 60,000, variable 25 per unit · Fixe 60 000, variable 25 par unité |
| `{{OFFER_TABLE}}` | Offer table | Tableau des offres | supplier;price;lead time;quality;compliant · fournisseur;prix;délai;qualité;conforme |
| `{{DATA_VOLUME}}` | Data volume | Volume de données | 2 million rows, 300 a month · 2 millions de lignes, 300 par mois |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a management controller who links every variance to an action.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Compare in-house and outsourced using only costs that change.

# Data supplied
- Cost structure: {{COST_STRUCTURE}}
- Offer table: {{OFFER_TABLE}}
- Data volume: {{DATA_VOLUME}}

# Method
1. Keep only costs that really disappear.
2. Add transition, control and dependency costs.
3. Compute the volume making options equal.
4. Assess quality, lead time and reversibility.

# Rules
- Check data completeness before computing.
- Separate confirmed cause from hypothesis.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Differential comparison, break-even volume, risks, opinion.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es contrôleur de gestion qui relie chaque écart à une action.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Comparer production interne et achat avec les seuls coûts qui changent.

# Données fournies
- Structure des coûts : {{COST_STRUCTURE}}
- Tableau des offres : {{OFFER_TABLE}}
- Volume de données : {{DATA_VOLUME}}

# Méthode
1. Garde les coûts qui disparaissent vraiment.
2. Ajoute coûts de transition, contrôle et dépendance.
3. Calcule le volume qui rend les options égales.
4. Évalue qualité, délai et retour en arrière.

# Règles
- Contrôle la complétude des données avant de calculer.
- Sépare cause confirmée et hypothèse.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Comparaison différentielle, volume d'équilibre, risques, avis.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Differential comparison, break-even volume, risks, opinion.

**FR.** Comparaison différentielle, volume d'équilibre, risques, avis.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** In-house: 9 variable + 24,000 avoidable. Purchase: 13. Equal at 6,000 units.

**FR.** Interne : 9 variable + 24 000 évitable. Achat : 13. Égalité à 6 000 unités.

## VALIDATION · VALIDATION

**EN.** Remaining overheads are excluded on both sides.

**FR.** Les frais généraux qui restent sont exclus des deux côtés.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Counting rent as a saving.
- Forgetting supplier follow-up time.

**FR**

- Compter le loyer comme une économie.
- Oublier le temps de suivi du prestataire.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** The key question: "which invoice will we no longer receive?".
>
> **FR.** La question clé : « quelle facture ne recevrons-nous plus ? ».

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-GEN-015](../../01-General-AI/prompts/GR-GEN-015.md) · Compare options before a decision · Comparer des options avant une décision
- [GR-XLS-040](../../04-Excel/prompts/GR-XLS-040.md) · Find a break-even point · Trouver un seuil de rentabilité
- [GR-PRJ-010](../../22-Project-Management/prompts/GR-PRJ-010.md) · Estimate an internal project's return · Estimer la rentabilité d'un projet interne

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
