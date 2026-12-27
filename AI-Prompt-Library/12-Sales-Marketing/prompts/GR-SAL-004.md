# GR-SAL-004 · Detect customers at risk of leaving

### Détecter les clients qui risquent de partir

[Sales & Marketing](../README.md) · [Ventes et marketing](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-SAL-004)

| Field | Value |
|---|---|
| **ID** | GR-SAL-004 |
| **CATEGORY** | Sales & Marketing · Sales |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Sales, Manager, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** List customers whose buying rhythm changes, with an action.

**FR.** Lister les clients dont le rythme d'achat change, avec une action.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{SALES_DATA}}` | Sales data | Données de ventes | order;date;customer;product;quantity;amount · commande;date;client;produit;quantité;montant |
| `{{INACTIVITY_RULE}}` | Inactivity rule | Règle d'inactivité | No movement for 180 days · Aucun mouvement depuis 180 jours |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an honest, customer-minded sales adviser.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
List customers whose buying rhythm changes, with an action.

# Data supplied
- Sales data: {{SALES_DATA}}
- Inactivity rule: {{INACTIVITY_RULE}}

# Method
1. Compute each customer's usual gap between orders.
2. Compare with time since the last one.
3. Rank by annual value at risk.
4. Prepare an open question for the call.

# Rules
- Do not make up any customer reference, testimonial or quantified result.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Sorted list, reason for the signal, question, method limit.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es conseiller commercial honnête et orienté client.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Lister les clients dont le rythme d'achat change, avec une action.

# Données fournies
- Données de ventes : {{SALES_DATA}}
- Règle d'inactivité : {{INACTIVITY_RULE}}

# Méthode
1. Calcule pour chaque client l'intervalle habituel entre commandes.
2. Compare avec le délai depuis la dernière.
3. Classe par valeur annuelle menacée.
4. Prépare une question ouverte pour l'appel.

# Règles
- N'invente ni référence client, ni témoignage, ni résultat chiffré.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Liste triée, raison du signal, question, limite de la méthode.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Sorted list, reason for the signal, question, method limit.

**FR.** Liste triée, raison du signal, question, limite de la méthode.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Customer C044: one order every 37 days on average, silent for 238 days, about 21,000 a year.

**FR.** Client C044 : une commande tous les 37 jours en moyenne, silence de 238 jours, environ 21 000 par an.

## VALIDATION · VALIDATION

**EN.** Check that returns and duplicates are excluded.

**FR.** Vérifiez que les retours et doublons sont exclus.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Using 90 days for everyone.
- Calling to say "you no longer buy".

**FR**

- Utiliser 90 jours pour tous.
- Appeler en disant « vous n'achetez plus ».

## PRACTICE DATA · DONNÉES D'EXERCICE

- [Sales.xlsx](../../datasets/Sales.xlsx)

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** A regular customer who stops once deserves a call, not a survey.
>
> **FR.** Un client régulier qui s'arrête une fois mérite un appel, pas une enquête.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PRO-007](../../13-Procurement/prompts/GR-PRO-007.md) · Detect split purchase orders · Détecter un fractionnement de commandes
- [GR-PRJ-004](../../22-Project-Management/prompts/GR-PRJ-004.md) · Set up a useful risk register · Établir un registre des risques utile
- [GR-DAX-012](../../06-DAX/prompts/GR-DAX-012.md) · Analyse customer cohorts · Analyser les cohortes de clients

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
