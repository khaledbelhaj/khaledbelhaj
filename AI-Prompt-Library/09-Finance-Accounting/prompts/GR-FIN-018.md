# GR-FIN-018 · Check the fixed asset register

### Contrôler le registre des immobilisations

[Finance & Accounting](../README.md) · [Finance et comptabilité](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-FIN-018)

| Field | Value |
|---|---|
| **ID** | GR-FIN-018 |
| **CATEGORY** | Finance & Accounting · Financial analysis |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Accountant, CFO, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Check existence, life, depreciation and missed disposals.

**FR.** Vérifier existence, durée, amortissement et sorties oubliées.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{ASSET_LIST}}` | Fixed asset list | Liste des immobilisations | asset;date;value;life · bien;date;valeur;durée |
| `{{DEPRECIATION_RULES}}` | Depreciation rules | Règles d'amortissement | Straight line, 5 years, daily pro rata · Linéaire, 5 ans, prorata en jours |
| `{{CLOSING_DATE}}` | Closing date | Date de clôture | 2025-12-31 · 2025-12-31 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a methodical financial analyst and accountant.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Check existence, life, depreciation and missed disposals.

# Data supplied
- Fixed asset list: {{ASSET_LIST}}
- Depreciation rules: {{DEPRECIATION_RULES}}
- Closing date: {{CLOSING_DATE}}

# Method
1. Recompute depreciation on a sample.
2. Spot fully depreciated items, duplicates and negative values.
3. Compare with the ledger.
4. Prepare the list of items to see physically.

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
Recomputations, anomalies, ledger gap, physical list.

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
Vérifier existence, durée, amortissement et sorties oubliées.

# Données fournies
- Liste des immobilisations : {{ASSET_LIST}}
- Règles d'amortissement : {{DEPRECIATION_RULES}}
- Date de clôture : {{CLOSING_DATE}}

# Méthode
1. Recalcule l'amortissement d'un échantillon.
2. Repère biens totalement amortis, doublons et valeurs négatives.
3. Compare avec la comptabilité.
4. Prépare la liste des biens à voir physiquement.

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
Recalculs, anomalies, écart comptable, liste d'inventaire.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Recomputations, anomalies, ledger gap, physical list.

**FR.** Recalculs, anomalies, écart comptable, liste d'inventaire.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Vehicle of 24,000 over 5 years, acquired on 1 July: 2,400 in the first year, not 4,800.

**FR.** Véhicule de 24 000 sur 5 ans, acquis le 1er juillet : 2 400 la première année, pas 4 800.

## VALIDATION · VALIDATION

**EN.** Gross value − depreciation = net book value.

**FR.** Valeur brute − amortissements = valeur nette comptable.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Keeping scrapped equipment as an asset.
- Forgetting the pro rata.

**FR**

- Garder à l'actif un matériel jeté.
- Oublier le prorata.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Go and see five random items. Register and reality soon diverge.
>
> **FR.** Allez voir cinq biens au hasard. Le registre et la réalité divergent vite.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-036](../../04-Excel/prompts/GR-XLS-036.md) · Compute a fixed asset depreciation plan · Calculer un plan d'amortissement des immobilisations
- [GR-GOV-005](../../21-AI-Governance/prompts/GR-GOV-005.md) · Keep a register of AI uses · Tenir un registre des usages d'IA
- [GR-SCM-005](../../14-Supply-Chain/prompts/GR-SCM-005.md) · Check stock movements · Contrôler les mouvements de stock

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
