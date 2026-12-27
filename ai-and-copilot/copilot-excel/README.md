# Copilot dans Excel · une analyse contrôlée

**Atelier · 45 min · Débutant.** Données : [dataset.csv du domaine Finance](../../powerbi-reports/Finance/dataset.csv). Disponibilité selon votre licence Microsoft 365.

## 1. Préparer la table

Importez le CSV, convertissez-le en tableau structuré (`Ctrl + L` en français, `Ctrl + T` en anglais) et nommez-le `Faits`.

## 2. Calculer soi-même la référence

```excel
=SOMME.SI.ENS(Faits[Depenses];Faits[Mois];">="&DATE(2025;1;1)) - SOMME.SI.ENS(Faits[Budget];Faits[Mois];">="&DATE(2025;1;1))
```

Résultat attendu : **−73 784 TND**. Le total reste sous le budget.

## 3. Demander à Copilot

> Dans le tableau Faits, quel couple Direction et Nature dépasse le plus son budget au second semestre 2025, en pourcentage ? Montre le budget, les dépenses et la formule utilisée.

Réponse attendue : **Industrielle / Énergie, 125,75 %** de consommation.

## 4. Débriefer

- La réponse cite-t-elle les bonnes dates ?
- A-t-elle additionné avant de diviser, ou fait la moyenne des taux ?
- Pourquoi le total rassurant cachait-il ce dépassement ?

[IA et Copilot](../README.md)
