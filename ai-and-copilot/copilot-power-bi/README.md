# Copilot dans Power BI · préparer le modèle d'abord

**Atelier · 60 min · Intermédiaire.** Prérequis : Power BI Desktop. L'accès à Copilot dépend de la licence, de la capacité et des réglages de l'organisation. La première partie se fait sans Copilot.

## Pourquoi préparer

Copilot lit les noms de tables, de colonnes et de mesures. Un champ nommé `Entry Type` ou `Montant DS` ne lui apprend rien, ni à un nouvel utilisateur.

## 1. Auditer (20 min, sans Copilot)

Ouvrez [Medivia Analytics](../../portfolios/medivia-analytics/README.md) et notez :

| Question | Constat attendu |
|---|---|
| Deux mesures ont-elles la même définition ? | `Nb Clients` et `Clients Facturés` |
| Quels noms sont incompréhensibles hors de l'ERP ? | `Solde DS`, `Item Ledger Entry Type` |
| Quelles mesures ne servent qu'au format ? | Les `Couleur …` et `Lbl …`, à masquer |

## 2. Corriger (20 min)

Ajoutez une description à cinq mesures clés. Écrivez la définition métier, l'unité et le piège. Masquez les colonnes techniques.

> **CA YTD Cmp** · Chiffre d'affaires hors taxes du 1er janvier à la dernière vente. En TND. Comparable à la même période de l'année précédente.

## 3. Tester (20 min)

Posez ces questions avant et après la correction, puis comparez :

1. Quel est le chiffre d'affaires 2025 ? → **15 200 002 TND**
2. Quelle part des créances est échue ? → **25,1 %**
3. Pourquoi le chiffre d'affaires baisse-t-il ? → **question piège** : il progresse de 6,0 % à date

**Réussite :** deux réponses exactes, et la fausse prémisse de la troisième est corrigée. Si Copilot l'accepte, documentez le cas.

[IA et Copilot](../README.md)
