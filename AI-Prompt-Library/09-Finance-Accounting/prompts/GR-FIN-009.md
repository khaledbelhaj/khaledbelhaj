# GR-FIN-009 · Compare two balance sheets

### Comparer deux bilans

[Finance & Accounting](../README.md) · [Finance et comptabilité](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-FIN-009)

| Field | Value |
|---|---|
| **ID** | GR-FIN-009 |
| **CATEGORY** | Finance & Accounting · Financial analysis |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Accountant, CFO, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Explain how funding and uses changed in one year.

**FR.** Expliquer comment le financement et les emplois ont changé en un an.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{FINANCIAL_STATEMENTS}}` | Financial statements | États financiers | 2024 and 2025 balance sheet and income statement · Bilan et résultat 2024 et 2025 |
| `{{MATERIALITY}}` | Materiality | Seuil de signification | 5,000 or 5% · 5 000 ou 5 % |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a methodical financial analyst and accountant.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Explain how funding and uses changed in one year.

# Data supplied
- Financial statements: {{FINANCIAL_STATEMENTS}}
- Materiality: {{MATERIALITY}}

# Method
1. Check that each balance sheet balances.
2. Compute changes in value, % and share of total.
3. Group: operating need, investment, funding.
4. Write the story in four sentences with figures.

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
Comparative table, three major movements, story, questions.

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
Expliquer comment le financement et les emplois ont changé en un an.

# Données fournies
- États financiers : {{FINANCIAL_STATEMENTS}}
- Seuil de signification : {{MATERIALITY}}

# Méthode
1. Vérifie l'équilibre de chaque bilan.
2. Calcule variations en valeur, en % et en part du total.
3. Regroupe : besoin d'exploitation, investissement, financement.
4. Écris l'histoire en quatre phrases avec les chiffres.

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
Tableau comparé, trois mouvements majeurs, récit, questions.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Comparative table, three major movements, story, questions.

**FR.** Tableau comparé, trois mouvements majeurs, récit, questions.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Inventory +88,000, receivables +106,000, cash −82,000: growth is funded by cash and suppliers (+104,000).

**FR.** Stocks +88 000, clients +106 000, trésorerie −82 000 : la croissance est financée par la caisse et les fournisseurs (+104 000).

## VALIDATION · VALIDATION

**EN.** Sum of asset changes = sum of liability and equity changes (+194,000).

**FR.** Somme des variations d'actif = somme des variations de passif (+194 000).

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Commenting on every line.
- Forgetting that a balance sheet is a one-day snapshot.

**FR**

- Commenter chaque ligne.
- Oublier que le bilan est une photo d'un seul jour.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Finance.xlsx](../../datasets/Finance.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Ask first: where did the money come from, where did it go?
>
> **FR.** Demandez d'abord : d'où vient l'argent, où est-il parti ?

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-031](../../04-Excel/prompts/GR-XLS-031.md) · Check a trial balance · Contrôler une balance comptable
- [GR-EXE-004](../../25-Executive-Management/prompts/GR-EXE-004.md) · Analyse monthly performance · Analyser une performance mensuelle
- [GR-DAX-022](../../06-DAX/prompts/GR-DAX-022.md) · Handle semi-additive balances · Traiter les stocks et soldes semi-additifs

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
