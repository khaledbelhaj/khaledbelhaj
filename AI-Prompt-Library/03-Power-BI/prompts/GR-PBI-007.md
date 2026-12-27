# GR-PBI-007 · Create dimensions shared across reports

### Créer des dimensions communes à plusieurs rapports

[Power BI](../README.md) · [Power BI](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PBI-007)

| Field | Value |
|---|---|
| **ID** | GR-PBI-007 |
| **CATEGORY** | Power BI · Modelling |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot |
| **ESTIMATED TIME** | 8 min |
| **FOR** | Power BI consultant, Data analyst |

## OBJECTIVE · OBJECTIF

**EN.** Define one customer, product or date dimension that every department accepts.

**FR.** Définir une dimension client, produit ou date unique, acceptée par tous les services.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{SOURCE_TABLES}}` | Source tables | Tables sources | Sales, Customers, Products · Sales, Customers, Products |
| `{{DEPARTMENT_NEEDS}}` | Department needs | Besoins des services | Sales: customer detail. Finance: monthly total · Ventes : détail client. Finance : total mensuel |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are a senior Power BI consultant who looks at the model before the visuals.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Define one customer, product or date dimension that every department accepts.

# Data supplied
- Source tables: {{SOURCE_TABLES}}
- Department needs: {{DEPARTMENT_NEEDS}}

# Method
1. Compare the definitions used in {{SOURCE_TABLES}}.
2. List gaps in attributes, codes and scope against {{DEPARTMENT_NEEDS}}.
3. Propose the shared version and the accepted local attributes.
4. Name an owner and a change rule.

# Rules
- Name tables, columns and measures exactly as supplied.
- Separate what belongs in the source, Power Query, the model, DAX or the visual.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- If the data contains names or confidential information, flag it before any processing and do not repeat it.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Gap table, target structure, governance rules.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es consultant Power BI senior, attentif au modèle avant les visuels.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Définir une dimension client, produit ou date unique, acceptée par tous les services.

# Données fournies
- Tables sources : {{SOURCE_TABLES}}
- Besoins des services : {{DEPARTMENT_NEEDS}}

# Méthode
1. Compare les définitions utilisées dans {{SOURCE_TABLES}}.
2. Relève les écarts d'attribut, de code et de périmètre face à {{DEPARTMENT_NEEDS}}.
3. Propose la version commune et les attributs locaux acceptés.
4. Désigne un propriétaire et une règle de changement.

# Règles
- Nomme tables, colonnes et mesures exactement comme dans les données fournies.
- Distingue ce qui se règle dans la source, Power Query, le modèle, DAX ou le visuel.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Si les données contiennent des noms ou des informations confidentielles, signale-le avant tout traitement et ne les recopie pas.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Tableau des écarts, structure cible, règles de gouvernance.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Gap table, target structure, governance rules.

**FR.** Tableau des écarts, structure cible, règles de gouvernance.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Finance counts 412 invoiced customers, the CRM 530 accounts. The dimension keeps both with a status, and each KPI says which it uses.

**FR.** Finance compte 412 clients facturés, le CRM 530 comptes. La dimension garde les deux avec un statut, et chaque indicateur dit lequel il utilise.

## VALIDATION · VALIDATION

**EN.** The number of members per status is approved by each department.

**FR.** Le nombre de membres par statut est validé par chaque service.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Imposing the version of the oldest system.
- Forgetting the "Unknown" row.

**FR**

- Imposer la version du système le plus ancien.
- Oublier la ligne « Inconnu ».

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** The disagreement is rarely about data. It is about the word "customer".
>
> **FR.** Le désaccord porte rarement sur la donnée. Il porte sur le mot « client ».

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-BIN-002](../../23-Business-Intelligence/prompts/GR-BIN-002.md) · Create a shared indicator glossary · Créer un glossaire d'indicateurs partagé
- [GR-PBI-014](GR-PBI-014.md) · Merge several PBIX files into one shared model · Fusionner plusieurs fichiers PBIX en un modèle partagé
- [GR-XPB-049](../../26-Excel-PowerBI-Integration/prompts/GR-XPB-049.md) · Build a shared KPI catalogue · Bâtir un catalogue d'indicateurs commun

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
