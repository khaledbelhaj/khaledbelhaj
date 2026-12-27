# GR-BIN-002 · Create a shared indicator glossary

### Créer un glossaire d'indicateurs partagé

[Business Intelligence](../README.md) · [Informatique décisionnelle](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-BIN-002)

| Field | Value |
|---|---|
| **ID** | GR-BIN-002 |
| **CATEGORY** | Business Intelligence · Strategy and organisation |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Power BI consultant, Data analyst, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Give each indicator a single definition and an owner.

**FR.** Donner à chaque indicateur une définition unique et un responsable.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{KPI_LIST}}` | Indicator list | Liste d'indicateurs | Net sales, margin, active customers · Ventes nettes, marge, clients actifs |
| `{{BUSINESS_RULES}}` | Business rules | Règles métier | A return has a negative quantity · Un retour a une quantité négative |
| `{{STAKEHOLDERS}}` | Stakeholders (roles) | Parties prenantes (rôles) | Management, accounting, branches · Direction, comptabilité, agences |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a BI architect who chooses the simplest solution.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Give each indicator a single definition and an owner.

# Data supplied
- Indicator list: {{KPI_LIST}}
- Business rules: {{BUSINESS_RULES}}
- Stakeholders (roles): {{STAKEHOLDERS}}

# Method
1. List existing definitions and their gaps.
2. Quantify each gap's effect on an example.
3. Suggest a definition, exclusions and source.
4. Name an owner and a change rule.

# Rules
- Start from decisions to be made, not tools.
- Refer to dated official pages for prices, limits and licences.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Sheet per indicator, quantified gaps, decisions to take.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es architecte décisionnel qui choisit la solution la plus simple.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Donner à chaque indicateur une définition unique et un responsable.

# Données fournies
- Liste d'indicateurs : {{KPI_LIST}}
- Règles métier : {{BUSINESS_RULES}}
- Parties prenantes (rôles) : {{STAKEHOLDERS}}

# Méthode
1. Recense les définitions existantes et leurs écarts.
2. Chiffre l'effet de chaque écart sur un exemple.
3. Propose une définition, ses exclusions et sa source.
4. Désigne un responsable et une règle de modification.

# Règles
- Pars des décisions à prendre, pas des outils.
- Renvoie aux pages officielles datées pour les prix, limites et licences.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Fiche par indicateur, écarts chiffrés, décisions à prendre.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Sheet per indicator, quantified gaps, decisions to take.

**FR.** Fiche par indicateur, écarts chiffrés, décisions à prendre.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** 2025 sales: 3,213,201 with duplicates, 3,208,524 without. Definition kept: unique orders, returns deducted.

**FR.** Ventes 2025 : 3 213 201 avec doublons, 3 208 524 sans. Définition retenue : commandes uniques, retours déduits.

## VALIDATION · VALIDATION

**EN.** Two teams compute and find the same number.

**FR.** Deux équipes calculent et trouvent le même nombre.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Writing "revenue: total sales".
- Letting IT settle a business question.

**FR**

- Écrire « chiffre d'affaires : total des ventes ».
- Laisser l'informatique trancher une question métier.

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Sales.xlsx](../../datasets/Sales.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Quantify the disagreement. People decide fast when they see the gap.
>
> **FR.** Chiffrez le désaccord. Les gens tranchent vite quand ils voient l'écart.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PBI-007](../../03-Power-BI/prompts/GR-PBI-007.md) · Create dimensions shared across reports · Créer des dimensions communes à plusieurs rapports
- [GR-XPB-049](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-049.md) · Build a shared KPI catalogue · Bâtir un catalogue d'indicateurs commun
- [GR-CTL-013](../../10-Management-Control/prompts/GR-CTL-013.md) · Design a management dashboard · Concevoir un tableau de bord de gestion

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
