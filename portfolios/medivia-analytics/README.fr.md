<img src="assets/medivia-logo.svg" alt="Medivia Distribution" width="320">

# Medivia Analytics

**Un rapport Power BI de cinq pages pour la direction d'un distributeur pharmaceutique.**

> **Données fictives.** Medivia Distribution n'existe pas. Clients, produits et montants viennent d'un script à graine fixe fourni dans ce dossier. Aucun chiffre n'a de valeur financière réelle.

[English version](README.md) · [Modèle de données](docs/data-model.md) · [155 mesures](docs/measures.md) · [Power Query](docs/power-query.md) · [Atelier MCT](docs/atelier-mct.md)

## La question métier

Le chiffre d'affaires progresse de 6,0 % depuis janvier. Est-ce une bonne nouvelle ?

| Signal, du 1er janvier au 21 octobre 2026 | Valeur | Lecture |
|---|---:|---|
| Chiffre d'affaires | 12 416 576 TND | **+6,0 %** par rapport aux mêmes jours de 2025 |
| Quantités vendues | 1 963 167 | **−4,0 %** : la hausse vient des prix et du mix |
| Dix premiers clients | 58 % du CA | Concentration à surveiller |
| Créances échues | 807 588 TND | 25,1 % du solde ouvert |
| Stock sans mouvement depuis 6 mois | 42 898 unités | 8,0 % du stock |

**Réponse :** la croissance repose sur les prix alors que les volumes reculent.

## Objectifs

- Comparer l'année en cours à trois années antérieures, aux mêmes dates.
- Repérer les clients en croissance et en recul.
- Suivre créances, retards et effets de commerce.
- Identifier le stock qui ne bouge plus.

## Pages

| Page | Question traitée |
|---|---|
| Summary | Sommes-nous dans les temps, et quel segment l'explique ? |
| Ventes | Comment évoluent chiffre d'affaires et volumes sur quatre ans ? |
| Détails ventes | Qui sont les meilleurs et les plus faibles clients de chaque segment ? |
| Clients | Qui nous doit de l'argent, et qui n'achète plus ? |
| Stock | Que détenons-nous, et qu'est-ce qui ne bouge plus ? |

## Galerie

Captures réelles de Power BI Desktop, 27 décembre 2026.

**Synthèse : six indicateurs et performance par segment sur trois années antérieures**

![Synthèse : six indicateurs et performance par segment sur trois années antérieures](../../assets/screenshots/medivia/01-summary-top.png)

**Clients en recul et tendance sur douze mois**

![Clients en recul et tendance sur douze mois](../../assets/screenshots/medivia/02-summary-trend.png)

**Ventes : chiffre d'affaires et quantités de N à N-3**

![Ventes : chiffre d'affaires et quantités de N à N-3](../../assets/screenshots/medivia/03-sales-history.png)

**Top N dynamique piloté par un paramètre de champ**

![Top N dynamique piloté par un paramètre de champ](../../assets/screenshots/medivia/04-sales-top-n.png)

**Détails ventes : Top 10 et Flop 10 par segment**

![Détails ventes : Top 10 et Flop 10 par segment](../../assets/screenshots/medivia/05-sales-details.png)

**Clients : créances, part échue et statut**

![Clients : créances, part échue et statut](../../assets/screenshots/medivia/06-customers-receivables.png)

**Activité et situation financière des clients**

![Activité et situation financière des clients](../../assets/screenshots/medivia/07-customers-activity.png)

**Stock : dernier mouvement et articles dormants**

![Stock : dernier mouvement et articles dormants](../../assets/screenshots/medivia/08-stock.png)

## Installation

**Il vous faut** Power BI Desktop (gratuit, Windows).

1. Téléchargez le dépôt : **Code → Download ZIP**, puis extrayez-le dans un chemin court.
2. Copiez `portfolios/medivia-analytics/data` vers `C:\Medivia\data`.
3. Ouvrez `pbip/Medivia Analytics.pbip`.
4. Autre dossier ? **Transformer les données → Modifier les paramètres → DataFolder**. Terminez le chemin par une barre oblique inverse.
5. Cliquez sur **Actualiser**. La carte doit afficher **12M TND** pour 2026.

## Utilisation

- Les segments (date, groupe, client, famille, article) suivent d'une page à l'autre.
- **Effacer tous les segments** remet tout à zéro.
- Sur *Ventes*, choisissez l'axe du classement.
- Développez un segment dans une matrice pour voir les clients, puis les produits.

## Méthode

1. **Source.** Dix CSV générés par un script à graine fixe.
2. **Transformation.** Encodage, culture et types explicites. Un seul paramètre de dossier.
3. **Modèle.** Cinq faits, six dimensions, 14 relations à sens unique.
4. **Mesures.** Une date de référence tirée des données, des comparaisons arrêtées au même jour.
5. **Contrôle.** Totaux recalculés en SQL, sans écart.

## Limites connues

- La carte Stock à +2 196,8 % compare des quantités restantes par date de mouvement, pas deux stocks. Elle doit être remplacée.
- Top 10 et Flop 10 affichent les mêmes noms quand un segment compte moins de dix clients.
- Douze mesures de classement ne diffèrent que par le segment.
- Les couleurs d'inactivité 3-6 mois et 6-12 mois sont inversées.
- L'encours client ne comprend pas les chèques, absents du modèle.
- Aucune fonction d'IA dans ce rapport.
- L'actualisation depuis cette arborescence n'a pas été testée sur un autre poste.

[Profil](../../README.fr.md)
