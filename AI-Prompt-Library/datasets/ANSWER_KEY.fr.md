# Corrigé des jeux de données

[Jeux de données](README.md) · [English](ANSWER_KEY.md)

Cherchez d'abord. Chaque valeur ci-dessous est calculée par le script qui génère les fichiers.

## Finance.xlsx

- Deux écritures déséquilibrées : E0175 (45.00), E0176 (72.00). Les deux écarts viennent de chiffres inversés (1250/1205 et 3480/3408).
- Trois écritures un samedi à 23 h, toutes saisies par U04, de 9 900 chacune : E0177, E0178, E0179.
- La référence FF-S08-2291 (7 310,40) est comptabilisée deux fois, les 8 et 22 juillet 2025.
- Balance âgée au 31/12/2025 : 0 not due = 95 507 ; 1-30 = 24 766 ; 31-60 = 14 404 ; 61-90 = 13 006. Les retards se concentrent sur C007 (21 480) et C021 (6 747).
- Chiffre d'affaires +7,0 %, mais résultat net de 80 000 à 40 000 et trésorerie de 128 000 à 46 000 : le besoin en fonds de roulement absorbe la croissance.

## Budget_vs_Actual.xlsx

- Total budget 2 020 800, réalisé brut 1 969 388 (-2.5 %). Le total rassure, le détail non.
- Marketing / Advertising dépasse de 22 311 ; HR / Training est sous-consommé de 39 240. L'un masque l'autre en partie.
- Trois défauts de données : IT absent en septembre (8 lignes), « Mktg » au lieu de « Marketing » en novembre (8 lignes), signe inversé pour Operations / Supplies en juin (-1 660.22).

## Sales.xlsx

- 12 commandes en double (même order_id). Montant compté en trop : 23 015.67.
- Après dédoublonnage : CA 2024 = 2 859 598, CA 2025 = 3 208 524 (12.2 %) ; marge 37.2 % puis 38.1 %.
- P11 est vendu sous son coût depuis octobre 2025 : 21 commandes, marge -4 055.04.
- 48 lignes à quantité négative : des retours, sans colonne qui le signale.
- 19 clients sur 80 font 80 % du chiffre d'affaires.

## Inventory.xlsx

- I063 finit l'année à -37 : une sortie de 388 le 18/12/2025 dépasse le stock disponible.
- I012 et I035 : deux entrées du 12/08/2025 sont en BOX, alors que l'article est géré en PCS.
- Trois articles sans aucun mouvement en 2025 : I021, I047, I088.
- Valeur du stock final (quantités négatives comptées à zéro) : 574 830.

## Bank_Reconciliation.xlsx

- Solde banque 98 387.24, solde comptable 91 190.39, écart 7 196.85.
- Quatre écritures comptables pas encore en banque : TX0147, TX0148, TX0149, TX0150 (total -7 141.95).
- Cinq lignes de frais bancaires jamais comptabilisées (total -125,10).
- TX0021 : 4 530 en comptabilité, 4 350 en banque. Chiffres inversés, écart de 180, multiple de 9.
- « REMISE GROUPEE » regroupe TX0041, TX0042, TX0043. Soldes corrigés identiques : 91 245.29.

## HR_Analytics.xlsx

- Turnover 2025 (départs / effectif moyen) : Production 7.8 %, Sales 0.0 %, IT 10.5 %, Finance 6.9 %, Support 35.1 %. Le problème est au Support, pas dans l'entreprise.
- Deux absences commencent après la date de départ du salarié : EMP010 et EMP011.
- Trois pointages sans heure de sortie : EMP003 le 2025-11-26, EMP013 le 2025-11-21, EMP022 le 2025-11-21.

## Procurement.xlsx

- Quatre commandes S03 du 6 au 9 octobre 2025, 9 800 chacune, même article, même acheteur B2 : fractionnement probable sous le seuil de 10 000.
- S09 livre à l'heure 3.7 % du temps, contre 62.5 % en moyenne pour les autres.
- S05 facture en moyenne 21.7 % au-dessus du prix de référence des mêmes articles.
- LOT-B : l'offre S04 est non conforme. Elle doit être écartée avant toute notation.

## Customer_Service.xlsx

- Respect du délai sur les tickets techniques : 87.8 % avant septembre, 50.0 % ensuite. Global : 83.1 %.
- Trois tickets fermés avant leur ouverture : T0400, T0356, T0153.

## Logistics.xlsx

- Carrier C n'est à l'heure que 9.3 % du temps vers South, contre 95.9 % pour Carrier A.
- Carrier B facture 15 % de poids en trop depuis le 01/07/2025. Surcoût : 1 494.81.

## Data_Quality.xlsx

- 12 écritures pour 4 villes ; 4 écritures pour 2 statuts.
- 14 e-mails vides ou invalides parmi les 300 premières lignes.
- 9 quasi-doublons ajoutés en fin de fichier (row_id 301 à 309) : même e-mail, nom écrit autrement.
- Trois formats de date et trois formats de montant dans la même colonne, tous en texte.
