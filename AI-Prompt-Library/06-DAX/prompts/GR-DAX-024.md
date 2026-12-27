# GR-DAX-024 · Use an inactive relationship at the right time

### Utiliser une relation inactive au bon moment

[DAX](../README.md) · [DAX](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-DAX-024)

| Field | Value |
|---|---|
| **ID** | GR-DAX-024 |
| **CATEGORY** | DAX · Intelligent DAX |
| **LEVEL** | Expert · Expert |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Power BI |
| **ESTIMATED TIME** | 9 min |
| **FOR** | Power BI consultant, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Analyse the same facts by order date, delivery date or payment date.

**FR.** Analyser les mêmes faits par date de commande, de livraison ou de paiement.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{MODEL_SCHEMA}}` | Model schema | Schéma du modèle | Sales (*) → (1) Customer, Date, Product · Sales (*) → (1) Customer, Date, Product |
| `{{DATE_ROLES}}` | Date roles | Rôles de dates | Order (active), delivery, invoice · Commande (active), livraison, facture |
| `{{BASE_MEASURE}}` | Base measure | Mesure de base | [Net Sales] · [Net Sales] |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a DAX expert who reasons in filter context before writing code.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Analyse the same facts by order date, delivery date or payment date.

# Data supplied
- Model schema: {{MODEL_SCHEMA}}
- Date roles: {{DATE_ROLES}}
- Base measure: {{BASE_MEASURE}}

# Method
1. Describe the date roles in {{DATE_ROLES}} and the recommended active relationship.
2. Write one measure per role with USERELATIONSHIP.
3. Compare with the multiple date tables option.
4. Flag the possible conflict with row-level security.

# Rules
- Prefix columns with their table and leave measures unprefixed.
- Use variables and DIVIDE, and explain behaviour at total level.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
One measure per role, choice table, warnings.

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
Analyser les mêmes faits par date de commande, de livraison ou de paiement.

# Données fournies
- Schéma du modèle : {{MODEL_SCHEMA}}
- Rôles de dates : {{DATE_ROLES}}
- Mesure de base : {{BASE_MEASURE}}

# Méthode
1. Décris les rôles de dates de {{DATE_ROLES}} et la relation active conseillée.
2. Écris une mesure par rôle avec USERELATIONSHIP.
3. Compare avec la solution à plusieurs tables de dates.
4. Signale le conflit possible avec la sécurité au niveau des lignes.

# Règles
- Préfixe les colonnes par leur table et laisse les mesures sans préfixe.
- Utilise des variables et DIVIDE, et explique le comportement au niveau du total.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Mesures par rôle, tableau de choix, avertissements.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** One measure per role, choice table, warnings.

**FR.** Mesures par rôle, tableau de choix, avertissements.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** `Delivered = CALCULATE([Sales], USERELATIONSHIP(Sales[delivery_date], 'Date'[Date]))` shows in January sales ordered in December.

**FR.** `Delivered = CALCULATE([Sales], USERELATIONSHIP(Sales[delivery_date], 'Date'[Date]))` montre en janvier des ventes commandées en décembre.

## VALIDATION · VALIDATION

**EN.** Over the whole period both measures share the same total, apart from missing dates.

**FR.** Sur toute la période, les deux mesures ont le même total, sauf dates manquantes.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Writing USERELATIONSHIP when the relationship does not exist in the model.
- Mixing both dates in one visual without a legend.

**FR**

- Écrire USERELATIONSHIP sans que la relation existe dans le modèle.
- Mélanger les deux dates dans un même visuel sans légende.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** One measure per role: inactive relationship. Dozens of them: duplicate the date table.
>
> **FR.** Une seule mesure par rôle : mesures inactives. Des dizaines : dupliquez la table de dates.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PBI-021](../../03-Power-BI/prompts/GR-PBI-021.md) · Design and test row-level security · Concevoir et tester la sécurité au niveau des lignes
- [GR-VIZ-016](../../20-Data-Visualization/prompts/GR-VIZ-016.md) · Choose colours that carry meaning · Choisir des couleurs qui portent un sens
- [GR-PBI-004](../../03-Power-BI/prompts/GR-PBI-004.md) · Resolve an ambiguous relationship · Résoudre une relation ambiguë

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
