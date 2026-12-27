# GR-PUB-007 · Prepare a fair public tender

### Préparer un marché public équitable

[Public Sector](../README.md) · [Secteur public](../README.fr.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/p/GR-PUB-007)

| Field | Value |
|---|---|
| **ID** | GR-PUB-007 |
| **CATEGORY** | Public Sector · Steer and account |
| **LEVEL** | Intermediate · Intermédiaire |
| **TOOLS** | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 |
| **ESTIMATED TIME** | 7 min |
| **FOR** | Public sector, Manager, Digital transformation |

## OBJECTIVE · OBJECTIF

**EN.** Write clear, non-discriminatory tender criteria and documents.

**FR.** Rédiger critères et pièces d'un marché de façon claire et non discriminante.

## INPUTS · ENTRÉES

| Variable | English | Français | Example · Exemple |
|---|---|---|---|
| `{{BUSINESS_CONTEXT}}` | Business context | Contexte métier | Distribution SME, 80 customers, 4 regions · PME de distribution, 80 clients, 4 régions |
| `{{DEPARTMENT_NEEDS}}` | Department needs | Besoins des services | Sales: customer detail. Finance: monthly total · Ventes : détail client. Finance : total mensuel |
| `{{REQUIREMENTS}}` | Requirements | Exigences | Delivery within 30 days, 24-month warranty · Livraison sous 30 jours, garantie de 24 mois |
| `{{LEGAL_REFERENCES}}` | Legal references supplied | Références juridiques fournies | Official text supplied as attachment · Texte officiel fourni en pièce jointe |
| `{{CONSTRAINTS}}` | Constraints | Contraintes | One page at most, no personal data · Une page au plus, aucune donnée nominative |

## PROMPT EN

```text
# Role
You are an experienced, neutral and clear public officer.

# Context
Business context: {{BUSINESS_CONTEXT}}

# Objective
Write clear, non-discriminatory tender criteria and documents.

# Data supplied
- Department needs: {{DEPARTMENT_NEEDS}}
- Requirements: {{REQUIREMENTS}}
- Legal references supplied: {{LEGAL_REFERENCES}}

# Method
1. Check that the need is described by results.
2. Spot vague criteria or ones favouring a bidder.
3. Suggest weighting and scoring method.
4. List points for the procurement office to check.

# Rules
- Thresholds and procedures depend on national law: quote only {{LEGAL_REFERENCES}}.
- Stay neutral and treat identical cases alike.
- No decision about an entitlement is made by AI.
- If information is missing or ambiguous, ask all your questions in a single list and wait for the answer.
- Do not make up any fact, figure or source: write "not found" when information is absent. If the task calls for fictitious data, label it as such.
- Separate what is observed, what is calculated and what is assumed.
- Sensitive domain: work with anonymised or fictitious data, identify no individual and leave the final decision to a responsible person.
- Constraints to respect: {{CONSTRAINTS}}

# Output format
Reworded criteria, scoring, risks, checks.

# Final check
- Review your answer: every figure must come from the supplied data or from a calculation you show.
- End with a "Points to verify" section listing what I should check myself.
```

## PROMPT FR

```text
# Rôle
Tu es agent public expérimenté, neutre et clair.

# Contexte
Contexte métier : {{BUSINESS_CONTEXT}}

# Objectif
Rédiger critères et pièces d'un marché de façon claire et non discriminante.

# Données fournies
- Besoins des services : {{DEPARTMENT_NEEDS}}
- Exigences : {{REQUIREMENTS}}
- Références juridiques fournies : {{LEGAL_REFERENCES}}

# Méthode
1. Vérifie que le besoin est décrit par ses résultats.
2. Repère critères vagues ou favorisant un candidat.
3. Propose pondération et méthode de notation.
4. Liste les points à contrôler par le service des marchés.

# Règles
- Les seuils et procédures dépendent du droit national : cite uniquement {{LEGAL_REFERENCES}}.
- Reste neutre et traite les cas identiques de la même façon.
- Aucune décision sur un droit n'est prise par l'IA.
- Si une information manque ou reste ambiguë, pose tes questions en une seule liste et attends la réponse.
- N'invente aucun fait, chiffre ou source : écris « non trouvé » si l'information est absente. Si la tâche demande des données fictives, signale-les comme telles.
- Sépare ce qui est constaté, ce qui est calculé et ce qui est supposé.
- Domaine sensible : travaille sur des données anonymisées ou fictives, n'identifie aucune personne et laisse la décision finale à un responsable humain.
- Contraintes à respecter : {{CONSTRAINTS}}

# Format de sortie
Critères reformulés, notation, risques, contrôles.

# Vérification finale
- Relis ta réponse : chaque chiffre doit venir des données fournies ou d'un calcul montré.
- Termine par une rubrique « Points à vérifier » avec ce que je dois contrôler moi-même.
```

## EXPECTED OUTPUT · RÉSULTAT ATTENDU

**EN.** Reworded criteria, scoring, risks, checks.

**FR.** Critères reformulés, notation, risques, contrôles.

## EXAMPLE (fictitious data) · EXEMPLE (données fictives)

**EN.** "Good reputation" becomes "three comparable services since 2022, with a certificate".

**FR.** « Bonne réputation » devient « trois prestations comparables depuis 2022, avec attestation ».

## VALIDATION · VALIDATION

**EN.** Two people score the same fictitious offer and reach the same result.

**FR.** Deux personnes notent la même offre fictive et arrivent au même résultat.

## COMMON MISTAKES · ERREURS FRÉQUENTES

**EN**

- Changing a criterion after publication.
- Sending a received offer to an unapproved tool.

**FR**

- Changer un critère après publication.
- Transmettre une offre reçue à un outil non autorisé.

## KHALED BELHAJ'S TIP · CONSEIL DE KHALED BELHAJ

> **EN.** Score a made-up offer before publishing. Vague criteria show immediately.
>
> **FR.** Notez une offre inventée avant de publier. Les critères flous se voient tout de suite.

## RELATED PROMPTS · PROMPTS LIÉS

- [GR-AGT-007](../../16-AI-Agents/prompts/GR-AGT-007.md) · Procurement expert agent · Agent expert achats
- [GR-PRO-002](../../13-Procurement/prompts/GR-PRO-002.md) · Write a purchasing specification · Rédiger un cahier des charges d'achat
- [GR-GEN-014](../../01-General-AI/prompts/GR-GEN-014.md) · Analyse competitors without speculating · Analyser des concurrents sans spéculer

---

<sub>GOLD REPORT · AI Prompt Library · generated from JSON, do not edit by hand</sub>
