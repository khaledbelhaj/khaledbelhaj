# GR-PRO-002 · Write a purchasing specification

### Rédiger un cahier des charges d'achat

[Procurement](../README.md) · [Achats](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PRO-002)

| Field | Value |
|---|---|
| **ID** | GR-PRO-002 |
| **CATEGORY** | Procurement · Source and select |
| **LEVEL** | Beginner · Débutant |
| **TOOLS** | ChatGPT, Claude, Gemini, Copilot in Excel |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Procurement, Management controller |

## OBJECTIVE · OBJECTIF

**EN.** Describe a need by results without favouring a supplier.

**FR.** Décrire un besoin par ses résultats, sans favoriser un fournisseur.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{DEPARTMENT_NEEDS}}` | Department needs | Besoins des services | Sales: customer detail. Finance: monthly total · Ventes : détail client. Finance : total mensuel |
| `{{REQUIREMENTS}}` | Requirements | Exigences | Delivery within 30 days, 24-month warranty · Livraison sous 30 jours, garantie de 24 mois |
| `{{AVAILABLE_BUDGET}}` | Available budget | Budget disponible | 18 000 · 18 000 |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an experienced, fair and factual buyer.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Describe a need by results without favouring a supplier.

# Data supplied
- Department needs: {{DEPARTMENT_NEEDS}}
- Requirements: {{REQUIREMENTS}}
- Available budget: {{AVAILABLE_BUDGET}}

# Method
1. Turn each request into a verifiable result.
2. Separate mandatory and desired.
3. Remove brands and wording that exclude without reason.
4. Add criteria, timeline and answer format.

# Rules
- Never reveal one supplier's offer to another.
- Present facts, not accusations.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Structured document, answer table, questions to the requester.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es acheteur expérimenté, loyal et factuel.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Décrire un besoin par ses résultats, sans favoriser un fournisseur.

# Données fournies
- Besoins des services : {{DEPARTMENT_NEEDS}}
- Exigences : {{REQUIREMENTS}}
- Budget disponible : {{AVAILABLE_BUDGET}}

# Méthode
1. Traduis chaque demande en résultat vérifiable.
2. Sépare obligatoire et souhaité.
3. Retire marques et formules qui excluent sans raison.
4. Ajoute critères, calendrier et format de réponse.

# Règles
- Ne révèle jamais l'offre d'un fournisseur à un autre.
- Présente des faits, pas des accusations.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Document structuré, tableau de réponse, questions au demandeur.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Structured document, answer table, questions to the requester.

**FR.** Document structuré, tableau de réponse, questions au demandeur.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** Instead of "brand X": "prints 30 pages a minute, double-sided, parts available for 5 years".

**FR.** Au lieu de « marque X » : « imprime 30 pages par minute, recto verso, pièces disponibles 5 ans ».

## VALIDATION · VALIDATION

**EN.** Three suppliers can answer.

**FR.** Trois fournisseurs peuvent répondre.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Copying the current supplier's data sheet.
- Disclosing the budget by accident.

**FR**

- Copier la fiche technique du fournisseur actuel.
- Publier le budget par accident.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Ask of each need: "how will we know it was delivered properly?".
>
> **FR.** Demandez au besoin : « comment saurons-nous que c'est bien livré ? ».

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-PRJ-006](../../22-Project-Management/prompts/GR-PRJ-006.md) · Analyse a change request · Analyser une demande de changement
- [GR-PUB-007](../../24-Public-Sector/prompts/GR-PUB-007.md) · Prepare a fair public tender · Préparer un marché public équitable
- [GR-ENG-016](../../02-Prompt-Engineering/prompts/GR-ENG-016.md) · Choose the right output format · Choisir le bon format de sortie

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
