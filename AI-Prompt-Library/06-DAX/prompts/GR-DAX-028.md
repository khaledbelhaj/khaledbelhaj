# GR-DAX-028 · Convert currencies without distorting trends

### Convertir des devises sans fausser les tendances

[DAX](../README.md) · [DAX](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-DAX-028)

| Field | Value |
|---|---|
| **ID** | GR-DAX-028 |
| **CATEGORY** | DAX · Intelligent DAX |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Power BI |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Power BI consultant, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Show amounts in the chosen currency with the exchange effect isolated.

**FR.** Afficher les montants dans la devise choisie, avec un effet de change isolé.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{MODEL_SCHEMA}}` | Model schema | Schéma du modèle | Sales (*) → (1) Customer, Date, Product · Sales (*) → (1) Customer, Date, Product |
| `{{EXCHANGE_RATE_TABLE}}` | Exchange rate table | Table des taux de change | date;currency;rate · date;devise;taux |
| `{{CONVERSION_RULE}}` | Conversion rule | Règle de conversion | Average monthly rate · Taux moyen du mois |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a DAX expert who reasons in filter context before writing code.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Show amounts in the chosen currency with the exchange effect isolated.

# Data supplied
- Model schema: {{MODEL_SCHEMA}}
- Exchange rate table: {{EXCHANGE_RATE_TABLE}}
- Conversion rule: {{CONVERSION_RULE}}

# Method
1. State which rate applies under {{CONVERSION_RULE}}: daily, average, closing or budget.
2. Write the conversion iterating at the right grain.
3. Add a constant-rate version to isolate the exchange effect.
4. Handle missing rates in {{EXCHANGE_RATE_TABLE}}.

# Rules
- Prefix columns with their table and leave measures unprefixed.
- Use variables and DIVIDE, and explain behaviour at total level.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Current, constant-rate and exchange-effect measures; missing-rate rule.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es expert DAX qui raisonne en contexte de filtre avant d'écrire du code.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Afficher les montants dans la devise choisie, avec un effet de change isolé.

# Données fournies
- Schéma du modèle : {{MODEL_SCHEMA}}
- Table des taux de change : {{EXCHANGE_RATE_TABLE}}
- Règle de conversion : {{CONVERSION_RULE}}

# Méthode
1. Précise quel cours s'applique selon {{CONVERSION_RULE}} : du jour, moyen, de clôture ou budget.
2. Écris la conversion en itérant au bon grain.
3. Ajoute une version à taux constant pour isoler l'effet de change.
4. Traite les cours manquants dans {{EXCHANGE_RATE_TABLE}}.

# Règles
- Préfixe les colonnes par leur table et laisse les mesures sans préfixe.
- Utilise des variables et DIVIDE, et explique le comportement au niveau du total.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Mesures courante, à taux constant et effet de change ; règle des cours manquants.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Current, constant-rate and exchange-effect measures; missing-rate rule.

**FR.** Mesures courante, à taux constant et effet de change ; règle des cours manquants.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** EUR 1,000 at 3.40 then 3.60 TND: flat sales in EUR, +200 TND exchange effect.

**FR.** 1 000 EUR à 3,40 puis 3,60 TND : ventes stables en EUR, +200 TND d'effet de change.

## VALIDATION · VALIDATION

**EN.** At a constant rate the exchange effect must be zero.

**FR.** À taux constant, l'effet de change doit valoir zéro.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Converting the total with one average rate.
- Replacing a missing rate with 1.

**FR**

- Convertir le total avec un seul cours moyen.
- Remplacer un cours manquant par 1.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Always show real growth and exchange effect separately. Otherwise the currency gets the credit.
>
> **FR.** Présentez toujours croissance réelle et effet de change séparément. Sinon la devise reçoit les félicitations.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-XLS-045](../../04-Excel/prompts/GR-XLS-045.md) · Convert amounts into several currencies · Convertir des montants en plusieurs devises
- [GR-PBI-006](../../03-Power-BI/prompts/GR-PBI-006.md) · Connect two fact tables without distorting totals · Relier deux tables de faits sans fausser les totaux
- [GR-XPB-002](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-002.md) · Convert Excel formulas to DAX · Convertir des formules Excel en DAX

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
