# GR-FIN-014 · Analyse working capital turnover

### Analyser la rotation du besoin en fonds de roulement

[Finance & Accounting](../README.md) · [Finance et comptabilité](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-FIN-014)

| Field | Value |
|---|---|
| **ID** | GR-FIN-014 |
| **CATEGORY** | Finance & Accounting · Financial analysis |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Accountant, CFO, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Measure how many days money stays tied up and why.

**FR.** Mesurer combien de jours l'argent reste immobilisé et pourquoi.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{FINANCIAL_STATEMENTS}}` | Financial statements | États financiers | 2024 and 2025 balance sheet and income statement · Bilan et résultat 2024 et 2025 |
| `{{TARGET_MEASURE}}` | Target measure | Mesure visée | Response time · Délai de réponse |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a methodical financial analyst and accountant.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Measure how many days money stays tied up and why.

# Data supplied
- Financial statements: {{FINANCIAL_STATEMENTS}}
- Target measure: {{TARGET_MEASURE}}

# Method
1. Compute inventory, customer and supplier days.
2. Combine them into the cash cycle.
3. Convert one day gained into an amount.
4. Rank levers by effect and feasibility.

# Rules
- Show every calculation and keep sign and unit.
- Suggest entries for approval; never present one as final.
- Accounting or tax treatment must be confirmed by a qualified professional.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Table in days, value of one day, ranked levers, risks.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es analyste financier et comptable méthodique.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Mesurer combien de jours l'argent reste immobilisé et pourquoi.

# Données fournies
- États financiers : {{FINANCIAL_STATEMENTS}}
- Mesure visée : {{TARGET_MEASURE}}

# Méthode
1. Calcule délais de stock, clients et fournisseurs en jours.
2. Combine-les en cycle de trésorerie.
3. Convertis un jour gagné en montant.
4. Classe les leviers selon effet et faisabilité.

# Règles
- Montre chaque calcul et conserve le signe et l'unité.
- Propose des écritures à valider ; n'en présente aucune comme définitive.
- Le traitement comptable ou fiscal doit être confirmé par un professionnel habilité.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau en jours, valeur d'un jour, leviers classés, risques.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Table in days, value of one day, ranked levers, risks.

**FR.** Tableau en jours, valeur d'un jour, leviers classés, risques.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Inventory 69 days + customers 59 − suppliers 94 = 35 days, against 22 last year. One day of sales is worth 6,274.

**FR.** Stock 69 jours + clients 59 − fournisseurs 94 = 35 jours, contre 22 l'an dernier. Un jour de ventes vaut 6 274.

## VALIDATION · VALIDATION

**EN.** Sales ÷ 365 × customer days = balance sheet receivables.

**FR.** Ventes ÷ 365 × jours clients = créances du bilan.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Extending supplier terms without limit.
- Relating inventory to sales instead of cost.

**FR**

- Allonger les délais fournisseurs sans limite.
- Rapporter les stocks aux ventes au lieu du coût.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Finance.xlsx](../../datasets/Finance.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Translate each day into money. The debate changes at once.
>
> **FR.** Traduisez chaque jour en argent. Le débat change aussitôt.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-014](../../04-Excel/prompts/GR-XLS-014.md) · Compute delays in working days · Calculer des délais en jours ouvrés
- [GR-DAX-006](../../06-DAX/prompts/GR-DAX-006.md) · Compare year on year on equal days · Comparer N et N-1 à nombre de jours égal
- [GR-XLS-051](../../04-Excel/prompts/GR-XLS-051.md) · Manage a leave tracker · Gérer un suivi des congés

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
