# Medivia · DAX measure catalogue

All **155 measures** of the model, extracted from the published TMDL file. Names are French, as in the report.

| Display folder | Measures |
|---|---:|
| 00. Sans dossier | 4 |
| 01. Chiffre d'Affaires | 25 |
| 04. Activité Commerciale | 10 |
| 05. Volumes | 8 |
| 06. Stock | 11 |
| 07. Alertes | 1 |
| 10. Créances Clients | 19 |
| 11. Top 10 | 19 |
| 12. Prototype DG | 51 |
| 13. Décisions client | 7 |

About 41 of them are labels, titles or colours. The business logic sits in the others.

[Project page](../README.md) · [Reusable library with tested results](../../../dax-library/README.md)

## 00. Sans dossier

<details><summary><b>Solde DS</b> · <code>#,##0 &quot; TND&quot;</code></summary>

```dax
Solde DS =
CALCULATE(sum('FACT Customer Montant DS'[Montant DS] ), REMOVEFILTERS('DIM DATES'))
```

</details>

<details><summary><b>Effet Encaissement</b> · <code>#,##0 &quot; TND&quot;</code></summary>

```dax
Effet Encaissement =
// Effet remis à l'encaissement : documents BREN dont l'échéance est supérieure à la date du jour
VAR _ref = [Date Référence]
RETURN
CALCULATE(
    SUM('FACT G /L ENTRY'[Debit Amount]),
    REMOVEFILTERS('DIM DATES'),
    LEFT('FACT G /L ENTRY'[Document No_], 4) = "BREN",
    'FACT G /L ENTRY'[Due Date] >= _ref
)
```

</details>

<details><summary><b>Effet Recu coffre</b> · <code>#,##0 &quot; TND&quot;</code></summary>

```dax
Effet Recu coffre =
VAR _ref = [Date Référence]
RETURN
CALCULATE(
    SUM('FACT Payment Line'[Effet en Coffre]),
    REMOVEFILTERS('DIM DATES'),
    LEFT('FACT Payment Line'[No_], 2) = "TC",
    'FACT Payment Line'[Due Date] >= _ref
) * -1
```

</details>

<details><summary><b>Effet En Coffre</b> · <code>#,##0 &quot; TND&quot;</code></summary>

```dax
Effet En Coffre =
[Effet Recu coffre] - [Effet Encaissement] - [Effet Escompté]
```

</details>

## 01. Chiffre d'Affaires

<details><summary><b>CA HT</b> · <code>#,##0 &quot; TND&quot;</code></summary>

```dax
CA HT =
SUM('FACT Value Entry Compta'[Sales Amount (Actual)])
```

</details>

<details><summary><b>CA HT N-1</b> · <code>#,##0 &quot; TND&quot;</code></summary>

```dax
CA HT N-1 =
VAR __last = [Date Dernière Vente]
RETURN
CALCULATE(
    CALCULATE(
        [CA HT],
        SAMEPERIODLASTYEAR('DIM DATES'[Date])
    ),
    KEEPFILTERS('DIM DATES'[Date] <= __last)
)
```

</details>

<details><summary><b>Evolution CA %</b> · <code>0.0%;-0.0%;0.0%</code></summary>

```dax
Evolution CA % =
VAR _cur = [CA HT]
VAR _prv = [CA HT N-1]
RETURN
IF(
    _prv = 0 || ISBLANK(_prv),
    BLANK(),
    DIVIDE(_cur - _prv, ABS(_prv))
)
```

</details>

<details><summary><b>Card Reference Label CA</b> · <code>texte</code></summary>

```dax
Card Reference Label CA =
VAR _evo = [Evolution CA %]
VAR _ar = IF(_evo >= 0, "▲", "▼")
RETURN
IF(
    ISBLANK(_evo),
    "Pas de données N-1",
    _ar & " " & FORMAT(ABS(_evo), "0.0%") & " vs. période N-1"
)
```

</details>

<details><summary><b>Card Detail Custom Font Color CA</b> · <code>texte</code></summary>

```dax
Card Detail Custom Font Color CA =
IF([Evolution CA %] >= 0, "#27AE60", "#E74C3C")
```

</details>

<details><summary><b>CA HT YTD</b> · <code>#,##0 &quot; TND&quot;</code></summary>

```dax
CA HT YTD =
[CA YTD Cmp]
```

</details>

<details><summary><b>CA HT YTD N-1</b> · <code>#,##0 &quot; TND&quot;</code></summary>

```dax
CA HT YTD N-1 =
[CA YTD N-1 Cmp]
```

</details>

<details><summary><b>CA HT MTD</b> · <code>#,##0 &quot; TND&quot;</code></summary>

```dax
CA HT MTD =
VAR _end = [Date Arrêté]
VAR _start = DATE(YEAR(_end), MONTH(_end), 1)
RETURN CALCULATE([CA HT], REMOVEFILTERS('DIM DATES'), 'DIM DATES'[Date] >= _start, 'DIM DATES'[Date] <= _end)
```

</details>

<details><summary><b>CA HT N-2</b> · <code>#,##0 &quot; TND&quot;</code></summary>

```dax
CA HT N-2 =
VAR __last = [Date Dernière Vente]
RETURN
CALCULATE(
    CALCULATE(
        [CA HT],
        DATEADD('DIM DATES'[Date], -2, YEAR)
    ),
    KEEPFILTERS('DIM DATES'[Date] <= __last)
)
```

</details>

<details><summary><b>CA HT N-3</b> · <code>#,##0 &quot; TND&quot;</code></summary>

```dax
CA HT N-3 =
VAR __last = [Date Dernière Vente]
RETURN
CALCULATE(
    CALCULATE(
        [CA HT],
        DATEADD('DIM DATES'[Date], -3, YEAR)
    ),
    KEEPFILTERS('DIM DATES'[Date] <= __last)
)
```

</details>

<details><summary><b>CA HT MTD N-1</b> · <code>#,##0 &quot; TND&quot;</code></summary>

```dax
CA HT MTD N-1 =
VAR _end = EDATE([Date Arrêté], -12)
VAR _start = DATE(YEAR(_end), MONTH(_end), 1)
RETURN CALCULATE([CA HT], REMOVEFILTERS('DIM DATES'), 'DIM DATES'[Date] >= _start, 'DIM DATES'[Date] <= _end)
```

</details>

<details><summary><b>Variation CA MTD %</b> · <code>+0.0%;-0.0%;0.0%</code></summary>

```dax
Variation CA MTD % =
DIVIDE([CA HT MTD] - [CA HT MTD N-1], ABS([CA HT MTD N-1]))
```

</details>

<details><summary><b>Evolution CA YTD %</b> · <code>0.0%;-0.0%;0.0%</code></summary>

```dax
Evolution CA YTD % =
VAR _cur = [CA HT YTD]
VAR _prv = [CA HT YTD N-1]
RETURN
IF(
    _prv = 0 || ISBLANK(_prv),
    BLANK(),
    DIVIDE(_cur - _prv, ABS(_prv))
)
```

</details>

<details><summary><b>Card Reference Label CA YTD</b> · <code>texte</code></summary>

```dax
Card Reference Label CA YTD =
VAR _evo = [Evolution CA YTD %]
VAR _ar = IF(_evo >= 0, "▲", "▼")
RETURN
IF(
    ISBLANK(_evo),
    "Pas de données N-1",
    _ar & " " & FORMAT(ABS(_evo), "0.0%") & " vs. période N-1"
)
```

</details>

<details><summary><b>Card Detail Custom Font Color CA YTD</b> · <code>texte</code></summary>

```dax
Card Detail Custom Font Color CA YTD =
IF([Evolution CA YTD %] >= 0, "#27AE60", "#E74C3C")
```

</details>

<details><summary><b>Card Reference Label CA MTD</b> · <code>texte</code></summary>

```dax
Card Reference Label CA MTD =
VAR _evo = [Variation CA MTD %]
VAR _ar = IF(_evo >= 0, "▲", "▼")
RETURN
IF(
    ISBLANK(_evo),
    "Pas de données N-1",
    _ar & " " & FORMAT(ABS(_evo), "0.0%") & " vs. période N-1"
)
```

</details>

<details><summary><b>Card Detail Custom Font Color CA MTD</b> · <code>texte</code></summary>

```dax
Card Detail Custom Font Color CA MTD =
IF([Variation CA MTD %] >= 0, "#27AE60", "#E74C3C")
```

</details>

<details><summary><b>Évol. CA N/N-1 (aff.)</b> · <code>texte</code></summary>

```dax
Évol. CA N/N-1 (aff.) =
// « n.d. » quand l'année de comparaison n'est pas entièrement couverte par les données
VAR _ok = EDATE(MIN('DIM DATES'[Date]), -12) >= [Début Historique]
VAR _v = [Evolution CA %]
RETURN IF(_ok && NOT ISBLANK(_v), FORMAT(_v, "+0.0%;-0.0%;0.0%"), "n.d.")
```

</details>

<details><summary><b>Écart CA N/N-2 (aff.)</b> · <code>texte</code></summary>

```dax
Écart CA N/N-2 (aff.) =
// « n.d. » quand l'année de comparaison n'est pas entièrement couverte par les données
VAR _ok = EDATE(MIN('DIM DATES'[Date]), -24) >= [Début Historique]
VAR _v = [Ecart CA N/N-2 %]
RETURN IF(_ok && NOT ISBLANK(_v), FORMAT(_v, "+0.0%;-0.0%;0.0%"), "n.d.")
```

</details>

<details><summary><b>Écart CA N/N-3 (aff.)</b> · <code>texte</code></summary>

```dax
Écart CA N/N-3 (aff.) =
// « n.d. » quand l'année de comparaison n'est pas entièrement couverte par les données
VAR _ok = EDATE(MIN('DIM DATES'[Date]), -36) >= [Début Historique]
VAR _v = [Ecart CA N/N-3 %]
RETURN IF(_ok && NOT ISBLANK(_v), FORMAT(_v, "+0.0%;-0.0%;0.0%"), "n.d.")
```

</details>

<details><summary><b>Évol. Qté N/N-1 (aff.)</b> · <code>texte</code></summary>

```dax
Évol. Qté N/N-1 (aff.) =
// « n.d. » quand l'année de comparaison n'est pas entièrement couverte par les données
VAR _ok = EDATE(MIN('DIM DATES'[Date]), -12) >= [Début Historique]
VAR _v = [Evolution Quantité %]
RETURN IF(_ok && NOT ISBLANK(_v), FORMAT(_v, "+0.0%;-0.0%;0.0%"), "n.d.")
```

</details>

<details><summary><b>Écart Qté N/N-2 (aff.)</b> · <code>texte</code></summary>

```dax
Écart Qté N/N-2 (aff.) =
// « n.d. » quand l'année de comparaison n'est pas entièrement couverte par les données
VAR _ok = EDATE(MIN('DIM DATES'[Date]), -24) >= [Début Historique]
VAR _v = [Ecart Qté N/N-2 %]
RETURN IF(_ok && NOT ISBLANK(_v), FORMAT(_v, "+0.0%;-0.0%;0.0%"), "n.d.")
```

</details>

<details><summary><b>Écart Qté N/N-3 (aff.)</b> · <code>texte</code></summary>

```dax
Écart Qté N/N-3 (aff.) =
// « n.d. » quand l'année de comparaison n'est pas entièrement couverte par les données
VAR _ok = EDATE(MIN('DIM DATES'[Date]), -36) >= [Début Historique]
VAR _v = [Ecart Qté N/N-3 %]
RETURN IF(_ok && NOT ISBLANK(_v), FORMAT(_v, "+0.0%;-0.0%;0.0%"), "n.d.")
```

</details>

<details><summary><b>Marge Brute</b> · <code>#,##0 &quot; TND&quot;</code></summary>

```dax
Marge Brute =
[CA HT] + SUM('FACT Value Entry Compta'[Cost Amount (Actual)])
```

</details>

<details><summary><b>Taux de Marge %</b> · <code>0.0%</code></summary>

```dax
Taux de Marge % =
DIVIDE([Marge Brute], [CA HT])
```

</details>

## 04. Activité Commerciale

<details><summary><b>Nb Clients</b> · <code>#,##0</code></summary>

```dax
Nb Clients =
DISTINCTCOUNT('FACT Value Entry Compta'[ID CLIENTS])
```

</details>

<details><summary><b>Nb Clients N-1</b> · <code>#,##0</code></summary>

```dax
Nb Clients N-1 =
VAR __last = [Date Dernière Vente]
RETURN
CALCULATE(
    CALCULATE(
        [Nb Clients],
        SAMEPERIODLASTYEAR('DIM DATES'[Date])
    ),
    KEEPFILTERS('DIM DATES'[Date] <= __last)
)
```

</details>

<details><summary><b>Evolution Nb Clients %</b> · <code>0.0%;-0.0%;0.0%</code></summary>

```dax
Evolution Nb Clients % =
VAR _cur = [Nb Clients]
VAR _prv = [Nb Clients N-1]
RETURN
IF(
    _prv = 0 || ISBLANK(_prv),
    BLANK(),
    DIVIDE(_cur - _prv, ABS(_prv))
)
```

</details>

<details><summary><b>Card Reference Label Clients</b> · <code>texte</code></summary>

```dax
Card Reference Label Clients =
VAR _evo = [Evolution Nb Clients %]
VAR _ar = IF(_evo >= 0, "▲", "▼")
RETURN
IF(
    ISBLANK(_evo),
    "Pas de données N-1",
    _ar & " " & FORMAT(ABS(_evo), "0.0%") & " vs. période N-1"
)
```

</details>

<details><summary><b>Card Detail Custom Font Color Clients</b> · <code>texte</code></summary>

```dax
Card Detail Custom Font Color Clients =
IF([Evolution Nb Clients %] >= 0, "#27AE60", "#E74C3C")
```

</details>

<details><summary><b>Nb Factures</b> · <code>#,0</code></summary>

```dax
Nb Factures =
// Factures de vente uniquement (les avoirs AV sont exclus du comptage)
CALCULATE(DISTINCTCOUNT('FACT Value Entry Compta'[Document No_]), LEFT('FACT Value Entry Compta'[Document No_], 2) = "FV")
```

</details>

<details><summary><b>Nb Factures N-1</b> · <code>#,##0</code></summary>

```dax
Nb Factures N-1 =
VAR __last = [Date Dernière Vente]
RETURN
CALCULATE(
    CALCULATE(
        [Nb Factures],
        SAMEPERIODLASTYEAR('DIM DATES'[Date])
    ),
    KEEPFILTERS('DIM DATES'[Date] <= __last)
)
```

</details>

<details><summary><b>Evolution Nb Factures %</b> · <code>0.0%;-0.0%;0.0%</code></summary>

```dax
Evolution Nb Factures % =
VAR _cur = [Nb Factures]
VAR _prv = [Nb Factures N-1]
RETURN
IF(
    _prv = 0 || ISBLANK(_prv),
    BLANK(),
    DIVIDE(_cur - _prv, ABS(_prv))
)
```

</details>

<details><summary><b>Card Reference Label Factures</b> · <code>texte</code></summary>

```dax
Card Reference Label Factures =
VAR _evo = [Evolution Nb Factures %]
VAR _ar = IF(_evo >= 0, "▲", "▼")
RETURN
IF(
    ISBLANK(_evo),
    "Pas de données N-1",
    _ar & " " & FORMAT(ABS(_evo), "0.0%") & " vs. période N-1"
)
```

</details>

<details><summary><b>Card Detail Custom Font Color Factures</b> · <code>texte</code></summary>

```dax
Card Detail Custom Font Color Factures =
IF([Evolution Nb Factures %] >= 0, "#27AE60", "#E74C3C")
```

</details>

## 05. Volumes

<details><summary><b>Quantité Vendue</b> · <code>#,0</code></summary>

```dax
Quantité Vendue =
SUM('FACT Value Entry Compta'[Invoiced Quantity]) * -1
```

</details>

<details><summary><b>Quantité Vendue N-1</b> · <code>#,0</code></summary>

```dax
Quantité Vendue N-1 =
VAR __last = [Date Dernière Vente]
RETURN
CALCULATE(
    CALCULATE(
        [Quantité Vendue],
        SAMEPERIODLASTYEAR('DIM DATES'[Date])
    ),
    KEEPFILTERS('DIM DATES'[Date] <= __last)
)
```

</details>

<details><summary><b>Evolution Quantité %</b> · <code>0.0%;-0.0%;0.0%</code></summary>

```dax
Evolution Quantité % =
VAR _cur = [Quantité Vendue]
VAR _prv = [Quantité Vendue N-1]
RETURN
IF(
    _prv = 0 || ISBLANK(_prv),
    BLANK(),
    DIVIDE(_cur - _prv, ABS(_prv))
)
```

</details>

<details><summary><b>Quantité Vendue N-2</b> · <code>#,0</code></summary>

```dax
Quantité Vendue N-2 =
VAR __last = [Date Dernière Vente]
RETURN
CALCULATE(
    CALCULATE(
        [Quantité Vendue],
        DATEADD('DIM DATES'[Date], -2, YEAR)
    ),
    KEEPFILTERS('DIM DATES'[Date] <= __last)
)
```

</details>

<details><summary><b>Quantité Vendue N-3</b> · <code>#,0</code></summary>

```dax
Quantité Vendue N-3 =
VAR __last = [Date Dernière Vente]
RETURN
CALCULATE(
    CALCULATE(
        [Quantité Vendue],
        DATEADD('DIM DATES'[Date], -3, YEAR)
    ),
    KEEPFILTERS('DIM DATES'[Date] <= __last)
)
```

</details>

<details><summary><b>Top N Valeur</b> · <code>0</code></summary>

```dax
Top N Valeur =
// Nombre d'éléments affichés selon le niveau : groupe 1, client 5, grande famille 5, famille 5, article 10
SWITCH(SELECTEDVALUE('Axe Top 10'[Axe Top 10 Order], 1), 0, 1, 1, 5, 2, 5, 3, 5, 4, 10, 5)
```

</details>

<details><summary><b>Top N CA</b> · <code>#,##0 &quot; TND&quot;</code></summary>

```dax
Top N CA =
// Top N par CA sur le niveau choisi (paramètre de champ 'Axe Top 10') ; les valeurs vides sont exclues du classement
VAR _lvl = SELECTEDVALUE('Axe Top 10'[Axe Top 10 Order], 1)
VAR _n = [Top N Valeur]
VAR _ca = [CA HT]
RETURN
SWITCH(
    _lvl,
    0, IF(
        NOT ISBLANK(SELECTEDVALUE('DIM Customer'[GROUPE CLIENT])),
        IF(RANKX(FILTER(ALLSELECTED('DIM Customer'[GROUPE CLIENT]), NOT ISBLANK('DIM Customer'[GROUPE CLIENT])), [CA HT], , DESC, DENSE) <= _n, _ca)
    ),
    1, IF(
        NOT ISBLANK(SELECTEDVALUE('DIM Customer'[Name])),
        IF(RANKX(FILTER(ALLSELECTED('DIM Customer'[Name]), NOT ISBLANK('DIM Customer'[Name])), [CA HT], , DESC, DENSE) <= _n, _ca)
    ),
    2, IF(
        NOT ISBLANK(SELECTEDVALUE('DIM Grande Famille'[Désignation GF])),
        IF(RANKX(FILTER(ALLSELECTED('DIM Grande Famille'[Désignation GF]), NOT ISBLANK('DIM Grande Famille'[Désignation GF])), [CA HT], , DESC, DENSE) <= _n, _ca)
    ),
    3, IF(
        NOT ISBLANK(SELECTEDVALUE('DIM Famille Article'[Désignation F])),
        IF(RANKX(FILTER(ALLSELECTED('DIM Famille Article'[Désignation F]), NOT ISBLANK('DIM Famille Article'[Désignation F])), [CA HT], , DESC, DENSE) <= _n, _ca)
    ),
    4, IF(
        NOT ISBLANK(SELECTEDVALUE('Dim Articles'[Description A])),
        IF(RANKX(FILTER(ALLSELECTED('Dim Articles'[Description A]), NOT ISBLANK('Dim Articles'[Description A])), [CA HT], , DESC, DENSE) <= _n, _ca)
    )
)
```

</details>

<details><summary><b>Titre Top N</b> · <code>texte</code></summary>

```dax
Titre Top N =
"Top " & [Top N Valeur] & " par CA — " &
SWITCH(
    SELECTEDVALUE('Axe Top 10'[Axe Top 10 Order], 1),
    0, "Groupe client",
    1, "Clients",
    2, "Familles article",
    3, "Groupes articles",
    4, "Articles",
    "Clients"
)
```

</details>

## 06. Stock

<details><summary><b>Stock Actuel (Qté)</b> · <code>#,0</code></summary>

```dax
Stock Actuel (Qté) =
// Stock actuel : photo des quantités restantes, indépendante de la période sélectionnée
CALCULATE(SUM('FACT STOCK'[Remaining Quantity]), REMOVEFILTERS('DIM DATES'))
```

</details>

<details><summary><b>Qté Restante Entrées N-1</b> · <code>#,0</code></summary>

```dax
Qté Restante Entrées N-1 =
VAR __last = [Date Dernière Vente]
RETURN
CALCULATE(
    CALCULATE(
        [Stock Qté Période],
        SAMEPERIODLASTYEAR('DIM DATES'[Date])
    ),
    KEEPFILTERS('DIM DATES'[Date] <= __last)
)
```

</details>

<details><summary><b>Evolution Stock %</b> · <code>0.0%;-0.0%;0.0%</code></summary>

```dax
Evolution Stock % =
VAR _cur = [Stock Qté Période]
VAR _prv = [Qté Restante Entrées N-1]
RETURN
IF(
    _prv = 0 || ISBLANK(_prv),
    BLANK(),
    DIVIDE(_cur - _prv, ABS(_prv))
)
```

</details>

<details><summary><b>Card Reference Label Stock</b> · <code>texte</code></summary>

```dax
Card Reference Label Stock =
VAR _evo = [Evolution Stock %]
VAR _ar = IF(_evo >= 0, "▲", "▼")
RETURN
IF(
    ISBLANK(_evo),
    "Pas de données N-1",
    _ar & " " & FORMAT(ABS(_evo), "0.0%") & " vs. période N-1"
)
```

</details>

<details><summary><b>Card Detail Custom Font Color Stock</b> · <code>texte</code></summary>

```dax
Card Detail Custom Font Color Stock =
IF([Evolution Stock %] >= 0, "#27AE60", "#E74C3C")
```

</details>

<details><summary><b>Dernière Date Mouvement Stock</b> · <code>dd/mm/yyyy</code></summary>

```dax
Dernière Date Mouvement Stock =
MAX('FACT STOCK'[Posting Date])
```

</details>

<details><summary><b>Nb Mois Sans Mouvement</b> · <code>#,##0</code></summary>

```dax
Nb Mois Sans Mouvement =
VAR _last = CALCULATE(MAX('FACT STOCK'[Posting Date]), REMOVEFILTERS('DIM DATES'))
RETURN IF(ISBLANK(_last), BLANK(), DATEDIFF(_last, [Date Référence], MONTH))
```

</details>

<details><summary><b>Statut Stock Non Mouvementé</b> · <code>texte</code></summary>

```dax
Statut Stock Non Mouvementé =
VAR _m = [Nb Mois Sans Mouvement]
RETURN
IF(ISBLANK(_m), BLANK(),
SWITCH(
    TRUE(),
    _m <= 3,   "Récent (< 3 mois)",
    _m <= 6,   "Attention 3-6 mois",
    _m <= 12,  "Risque 6-12 mois",
    "Critique > 12 mois"
)
)
```

</details>

<details><summary><b>Stock Non Mouvementé (Qté)</b> · <code>#,0</code></summary>

```dax
Stock Non Mouvementé (Qté) =
VAR __q = CALCULATE(
    [Stock Actuel (Qté)],
    FILTER(
        VALUES('Dim Articles'[CODE A]),
        [Nb Mois Sans Mouvement] >= 6
    )
)
RETURN IF(__q = 0, BLANK(), __q)
```

</details>

<details><summary><b>Nb Articles Stock</b> · <code>#,##0</code></summary>

```dax
Nb Articles Stock =
DISTINCTCOUNT('FACT STOCK'[Item No_])
```

</details>

<details><summary><b>Stock Qté Période</b> · <code>#,0</code></summary>

```dax
Stock Qté Période =
// Quantités restantes des mouvements postés dans la période sélectionnée (base des comparaisons N-1)
SUM('FACT STOCK'[Remaining Quantity])
```

</details>

## 07. Alertes

<details><summary><b>Effets Impayés Total</b> · <code>#,##0 &quot; TND&quot;</code></summary>

```dax
Effets Impayés Total =
SUM('DIM Customer'[Effets impayés])
```

</details>

## 10. Créances Clients

<details><summary><b>Dernière Date Achat Client</b> · <code>Short Date</code></summary>

```dax
Dernière Date Achat Client =
MAX('FACT Value Entry Compta'[Posting Date])
```

</details>

<details><summary><b>Nb Mois Sans Achat</b> · <code>#,##0</code></summary>

```dax
Nb Mois Sans Achat =
VAR _last = CALCULATE(MAX('FACT Value Entry Compta'[Posting Date]), REMOVEFILTERS('DIM DATES'))
RETURN IF(ISBLANK(_last), BLANK(), DATEDIFF(_last, [Date Référence], MONTH))
```

</details>

<details><summary><b>Couleur Inactivité Client</b> · <code>texte</code></summary>

```dax
Couleur Inactivité Client =
VAR _m = [Nb Mois Sans Achat]
RETURN
IF(ISBLANK(_m), BLANK(),
SWITCH(
    TRUE(),
    _m <= 3,   "#27AE60",
    _m <= 6,   "#E67E22",
    _m <= 12,  "#F1C40F",
    "#E74C3C"
)
)
```

</details>

<details><summary><b>Statut Inactivité Client</b> · <code>texte</code></summary>

```dax
Statut Inactivité Client =
VAR _m = [Nb Mois Sans Achat]
RETURN
IF(ISBLANK(_m), BLANK(),
SWITCH(
    TRUE(),
    _m <= 3,   "Actif (< 3 mois)",
    _m <= 6,   "Inactif 3-6 mois",
    _m <= 12,  "Inactif 6-12 mois",
    "Inactif > 12 mois"
)
)
```

</details>

<details><summary><b>Traites Acceptées Échues</b> · <code>#,##0 &quot; TND&quot;</code></summary>

```dax
Traites Acceptées Échues =
SUM('DIM Customer'[Traites acceptées échues])
```

</details>

<details><summary><b>Traites Acceptées Non Échues</b> · <code>#,##0 &quot; TND&quot;</code></summary>

```dax
Traites Acceptées Non Échues =
SUM('DIM Customer'[Traites acceptées non échues])
```

</details>

<details><summary><b>Total Traites Acceptées</b> · <code>#,##0 &quot; TND&quot;</code></summary>

```dax
Total Traites Acceptées =
[Traites Acceptées Échues] + [Traites Acceptées Non Échues]
```

</details>

<details><summary><b>Part Traites Échues %</b> · <code>0.0%</code></summary>

```dax
Part Traites Échues % =
DIVIDE([Traites Acceptées Échues], [Total Traites Acceptées])
```

</details>

<details><summary><b>Titre Créances</b> · <code>texte</code></summary>

```dax
Titre Créances =
"Créances et suivi des échéances par client (situation actuelle, hors filtre de dates)"
```

</details>

<details><summary><b>Créances Ouvertes</b> · <code>#,##0 &quot; TND&quot;</code></summary>

```dax
Créances Ouvertes =
CALCULATE([Solde DS], REMOVEFILTERS('DIM DATES'))
```

</details>

<details><summary><b>Nb Factures Ouvertes</b> · <code>#,##0</code></summary>

```dax
Nb Factures Ouvertes =
CALCULATE(DISTINCTCOUNT('FACT Customer Montant DS'[Document No_]), REMOVEFILTERS('DIM DATES'))
```

</details>

<details><summary><b>Créances Échues</b> · <code>#,##0 &quot; TND&quot;</code></summary>

```dax
Créances Échues =
VAR _ref = [Date Référence]
RETURN
CALCULATE(
    SUM('FACT Customer Montant DS'[Montant DS]),
    REMOVEFILTERS('DIM DATES'),
    'FACT Customer Montant DS'[Due Date] < _ref
)
```

</details>

<details><summary><b>Créances Non Échues</b> · <code>#,##0 &quot; TND&quot;</code></summary>

```dax
Créances Non Échues =
VAR _ref = [Date Référence]
RETURN
CALCULATE(
    SUM('FACT Customer Montant DS'[Montant DS]),
    REMOVEFILTERS('DIM DATES'),
    'FACT Customer Montant DS'[Due Date] >= _ref
)
```

</details>

<details><summary><b>Part Créances Échues %</b> · <code>0.0%</code></summary>

```dax
Part Créances Échues % =
DIVIDE([Créances Échues], [Créances Ouvertes])
```

</details>

<details><summary><b>Retard Max (jours)</b> · <code>#,##0</code></summary>

```dax
Retard Max (jours) =
VAR _ref = [Date Référence]
VAR _due =
    CALCULATE(
        MIN('FACT Customer Montant DS'[Due Date]),
        REMOVEFILTERS('DIM DATES'),
        'FACT Customer Montant DS'[Due Date] < _ref
    )
RETURN
    IF([Créances Échues] > 0 && NOT ISBLANK(_due), DATEDIFF(_due, _ref, DAY), BLANK())
```

</details>

<details><summary><b>Statut Échéance</b> · <code>texte</code></summary>

```dax
Statut Échéance =
VAR _o = [Créances Ouvertes]
VAR _j = [Retard Max (jours)]
RETURN
IF(
    ISBLANK(_o) || _o = 0, BLANK(),
    SWITCH(
        TRUE(),
        ISBLANK(_j), "Dans les délais",
        _j <= 30, "Retard ≤ 30 j",
        _j <= 90, "Retard 31-90 j",
        "Retard > 90 j"
    )
)
```

</details>

<details><summary><b>Couleur Échéance</b> · <code>texte</code></summary>

```dax
Couleur Échéance =
SWITCH(
    TRUE(),
    ISBLANK([Statut Échéance]), BLANK(),
    [Statut Échéance] = "Dans les délais", "#27AE60",
    [Retard Max (jours)] <= 30, "#E67E22",
    [Retard Max (jours)] <= 90, "#F1C40F",
    "#E74C3C"
)
```

</details>

<details><summary><b>Effet Escompté</b> · <code>#,##0 &quot; TND&quot;</code></summary>

```dax
Effet Escompté =
// Effet remis à l'escompte : documents BRES dont l'échéance est supérieure à la date du jour
VAR _ref = [Date Référence]
RETURN
CALCULATE(
    SUM('FACT G /L ENTRY'[Debit Amount]),
    REMOVEFILTERS('DIM DATES'),
    LEFT('FACT G /L ENTRY'[Document No_], 4) = "BRES",
    'FACT G /L ENTRY'[Due Date] >= _ref
)
```

</details>

<details><summary><b>Encours Client</b> · <code>#,##0 &quot; TND&quot;</code></summary>

```dax
Encours Client =
// Encours client = Solde DS + Chèque + Effet en coffre + Chèque impayé + Effet encaissement + Effet escompté + Effet impayé
// A FAIRE : ajouter [Chèque] et [Chèque impayé] quand leur source NAV sera identifiée (absents du modèle)
VAR _soldeDS = CALCULATE([Solde DS], REMOVEFILTERS('DIM DATES'))
RETURN
    _soldeDS
        + [Effet En Coffre]
        + [Effet Encaissement]
        + [Effet Escompté]
        + [Effets Impayés Total]
```

</details>

## 11. Top 10

<details><summary><b>Rank Client CA</b> · <code>texte</code></summary>

```dax
Rank Client CA =
RANKX(ALLSELECTED('DIM Customer'[Name]), CALCULATE([CA HT]), , DESC, DENSE)
```

</details>

<details><summary><b>Rank Article CA</b> · <code>texte</code></summary>

```dax
Rank Article CA =
RANKX(ALLSELECTED('Dim Articles'[Description A]), CALCULATE([CA HT]), , DESC, DENSE)
```

</details>

<details><summary><b>Top 10 Client CA</b> · <code>#,##0 &quot; TND&quot;</code></summary>

```dax
Top 10 Client CA =
IF([Rank Client CA] <= 10, [CA HT], BLANK())
```

</details>

<details><summary><b>Top 10 Article CA</b> · <code>#,##0 &quot; TND&quot;</code></summary>

```dax
Top 10 Article CA =
IF([Rank Article CA] <= 10, [CA HT], BLANK())
```

</details>

<details><summary><b>Top 10 Client Croissance CA</b> · <code>+#,##0 &quot; TND&quot;;-#,##0 &quot; TND&quot;;0 &quot; TND&quot;</code></summary>

```dax
Top 10 Client Croissance CA =
VAR _v = [Var CA YTD Cmp]
VAR _rank = RANKX(
    FILTER(ALLSELECTED('DIM Customer'[Name]), CALCULATE([Var CA YTD Cmp]) > 0),
    CALCULATE([Var CA YTD Cmp]), , DESC, DENSE
)
RETURN IF(_v > 0 && _rank <= 10, _v, BLANK())
```

</details>

<details><summary><b>Flop 10 Article CA</b> · <code>#,##0 &quot; TND&quot;</code></summary>

```dax
Flop 10 Article CA =
VAR _rank = RANKX(
    FILTER(ALLSELECTED('Dim Articles'[Description A]), NOT ISBLANK(CALCULATE([CA HT]))),
    CALCULATE([CA HT]), , ASC, DENSE
)
RETURN IF(NOT ISBLANK([CA HT]) && _rank <= 10, [CA HT], BLANK())
```

</details>

<details><summary><b>Top 10 Client Baisse CA</b> · <code>+#,##0 &quot; TND&quot;;-#,##0 &quot; TND&quot;;0 &quot; TND&quot;</code></summary>

```dax
Top 10 Client Baisse CA =
VAR _v = [Var CA YTD Cmp]
VAR _rank = RANKX(
    FILTER(ALLSELECTED('DIM Customer'[Name]), CALCULATE([Var CA YTD Cmp]) < 0),
    CALCULATE([Var CA YTD Cmp]), , ASC, DENSE
)
RETURN IF(_v < 0 && _rank <= 10, _v, BLANK())
```

</details>

<details><summary><b>Top 10 CA Grp Grossistes</b> · <code>#,##0 &quot; TND&quot;</code></summary>

```dax
Top 10 CA Grp Grossistes =
VAR _grp = {"GROSSISTE", "CENTRALE"}
VAR _t = FILTER(ALLSELECTED('DIM Customer'[Name]), CALCULATE(COUNTROWS('DIM Customer'), 'DIM Customer'[GROUPE CLIENT] IN _grp) > 0)
VAR _ok = CALCULATE(COUNTROWS('DIM Customer'), 'DIM Customer'[GROUPE CLIENT] IN _grp) > 0
VAR _rank = RANKX(_t, CALCULATE([CA HT]), , DESC, DENSE)
RETURN IF(_ok && _rank <= 10, [CA HT])
```

</details>

<details><summary><b>Flop 10 CA Grp Grossistes</b> · <code>#,##0 &quot; TND&quot;</code></summary>

```dax
Flop 10 CA Grp Grossistes =
VAR _grp = {"GROSSISTE", "CENTRALE"}
VAR _t = FILTER(ALLSELECTED('DIM Customer'[Name]), CALCULATE(COUNTROWS('DIM Customer'), 'DIM Customer'[GROUPE CLIENT] IN _grp) > 0 && CALCULATE([CA HT]) > 0)
VAR _ok = CALCULATE(COUNTROWS('DIM Customer'), 'DIM Customer'[GROUPE CLIENT] IN _grp) > 0 && CALCULATE([CA HT]) > 0
VAR _rank = RANKX(_t, CALCULATE([CA HT]), , ASC, DENSE)
RETURN IF(_ok && _rank <= 10, [CA HT])
```

</details>

<details><summary><b>Top 10 CA Grp Officinaux</b> · <code>#,##0 &quot; TND&quot;</code></summary>

```dax
Top 10 CA Grp Officinaux =
VAR _grp = "OFFICINES"
VAR _t = FILTER(ALLSELECTED('DIM Customer'[Name]), CALCULATE(COUNTROWS('DIM Customer'), 'DIM Customer'[GROUPE CLIENT] = _grp) > 0)
VAR _ok = CALCULATE(COUNTROWS('DIM Customer'), 'DIM Customer'[GROUPE CLIENT] = _grp) > 0
VAR _rank = RANKX(_t, CALCULATE([CA HT]), , DESC, DENSE)
RETURN IF(_ok && _rank <= 10, [CA HT])
```

</details>

<details><summary><b>Flop 10 CA Grp Officinaux</b> · <code>#,##0 &quot; TND&quot;</code></summary>

```dax
Flop 10 CA Grp Officinaux =
VAR _grp = "OFFICINES"
VAR _t = FILTER(ALLSELECTED('DIM Customer'[Name]), CALCULATE(COUNTROWS('DIM Customer'), 'DIM Customer'[GROUPE CLIENT] = _grp) > 0 && CALCULATE([CA HT]) > 0)
VAR _ok = CALCULATE(COUNTROWS('DIM Customer'), 'DIM Customer'[GROUPE CLIENT] = _grp) > 0 && CALCULATE([CA HT]) > 0
VAR _rank = RANKX(_t, CALCULATE([CA HT]), , ASC, DENSE)
RETURN IF(_ok && _rank <= 10, [CA HT])
```

</details>

<details><summary><b>Top 10 CA Grp Export</b> · <code>#,##0 &quot; TND&quot;</code></summary>

```dax
Top 10 CA Grp Export =
VAR _grp = "EXPORT"
VAR _t = FILTER(ALLSELECTED('DIM Customer'[Name]), CALCULATE(COUNTROWS('DIM Customer'), 'DIM Customer'[GROUPE CLIENT] = _grp) > 0)
VAR _ok = CALCULATE(COUNTROWS('DIM Customer'), 'DIM Customer'[GROUPE CLIENT] = _grp) > 0
VAR _rank = RANKX(_t, CALCULATE([CA HT]), , DESC, DENSE)
RETURN IF(_ok && _rank <= 10, [CA HT])
```

</details>

<details><summary><b>Flop 10 CA Grp Export</b> · <code>#,##0 &quot; TND&quot;</code></summary>

```dax
Flop 10 CA Grp Export =
VAR _grp = "EXPORT"
VAR _t = FILTER(ALLSELECTED('DIM Customer'[Name]), CALCULATE(COUNTROWS('DIM Customer'), 'DIM Customer'[GROUPE CLIENT] = _grp) > 0 && CALCULATE([CA HT]) > 0)
VAR _ok = CALCULATE(COUNTROWS('DIM Customer'), 'DIM Customer'[GROUPE CLIENT] = _grp) > 0 && CALCULATE([CA HT]) > 0
VAR _rank = RANKX(_t, CALCULATE([CA HT]), , ASC, DENSE)
RETURN IF(_ok && _rank <= 10, [CA HT])
```

</details>

<details><summary><b>Top 10 CA Grp Cliniques</b> · <code>#,##0 &quot; TND&quot;</code></summary>

```dax
Top 10 CA Grp Cliniques =
VAR _grp = "CLINIQUES"
VAR _t = FILTER(ALLSELECTED('DIM Customer'[Name]), CALCULATE(COUNTROWS('DIM Customer'), 'DIM Customer'[GROUPE CLIENT] = _grp) > 0)
VAR _ok = CALCULATE(COUNTROWS('DIM Customer'), 'DIM Customer'[GROUPE CLIENT] = _grp) > 0
VAR _rank = RANKX(_t, CALCULATE([CA HT]), , DESC, DENSE)
RETURN IF(_ok && _rank <= 10, [CA HT])
```

</details>

<details><summary><b>Flop 10 CA Grp Cliniques</b> · <code>#,##0 &quot; TND&quot;</code></summary>

```dax
Flop 10 CA Grp Cliniques =
VAR _grp = "CLINIQUES"
VAR _t = FILTER(ALLSELECTED('DIM Customer'[Name]), CALCULATE(COUNTROWS('DIM Customer'), 'DIM Customer'[GROUPE CLIENT] = _grp) > 0 && CALCULATE([CA HT]) > 0)
VAR _ok = CALCULATE(COUNTROWS('DIM Customer'), 'DIM Customer'[GROUPE CLIENT] = _grp) > 0 && CALCULATE([CA HT]) > 0
VAR _rank = RANKX(_t, CALCULATE([CA HT]), , ASC, DENSE)
RETURN IF(_ok && _rank <= 10, [CA HT])
```

</details>

<details><summary><b>Top 10 CA Grp Hopitaux</b> · <code>#,##0 &quot; TND&quot;</code></summary>

```dax
Top 10 CA Grp Hopitaux =
VAR _grp = "HOPITAUX"
VAR _t = FILTER(ALLSELECTED('DIM Customer'[Name]), CALCULATE(COUNTROWS('DIM Customer'), 'DIM Customer'[GROUPE CLIENT] = _grp) > 0)
VAR _ok = CALCULATE(COUNTROWS('DIM Customer'), 'DIM Customer'[GROUPE CLIENT] = _grp) > 0
VAR _rank = RANKX(_t, CALCULATE([CA HT]), , DESC, DENSE)
RETURN IF(_ok && _rank <= 10, [CA HT])
```

</details>

<details><summary><b>Flop 10 CA Grp Hopitaux</b> · <code>#,##0 &quot; TND&quot;</code></summary>

```dax
Flop 10 CA Grp Hopitaux =
VAR _grp = "HOPITAUX"
VAR _t = FILTER(ALLSELECTED('DIM Customer'[Name]), CALCULATE(COUNTROWS('DIM Customer'), 'DIM Customer'[GROUPE CLIENT] = _grp) > 0 && CALCULATE([CA HT]) > 0)
VAR _ok = CALCULATE(COUNTROWS('DIM Customer'), 'DIM Customer'[GROUPE CLIENT] = _grp) > 0 && CALCULATE([CA HT]) > 0
VAR _rank = RANKX(_t, CALCULATE([CA HT]), , ASC, DENSE)
RETURN IF(_ok && _rank <= 10, [CA HT])
```

</details>

<details><summary><b>Top 10 CA Centrale Articles</b> · <code>#,##0 &quot; TND&quot;</code></summary>

```dax
Top 10 CA Centrale Articles =
VAR _v = CALCULATE([CA HT], KEEPFILTERS('DIM Customer'[GROUPE CLIENT] = "CENTRALE"))
VAR _t = FILTER(ALLSELECTED('Dim Articles'[Description A]), NOT ISBLANK(CALCULATE([CA HT], KEEPFILTERS('DIM Customer'[GROUPE CLIENT] = "CENTRALE"))))
VAR _rank = RANKX(_t, CALCULATE([CA HT], KEEPFILTERS('DIM Customer'[GROUPE CLIENT] = "CENTRALE")), , DESC, DENSE)
RETURN IF(NOT ISBLANK(_v) && _rank <= 10, _v)
```

</details>

<details><summary><b>Flop 10 CA Centrale Articles</b> · <code>#,##0 &quot; TND&quot;</code></summary>

```dax
Flop 10 CA Centrale Articles =
VAR _v = CALCULATE([CA HT], KEEPFILTERS('DIM Customer'[GROUPE CLIENT] = "CENTRALE"))
VAR _t = FILTER(ALLSELECTED('Dim Articles'[Description A]), CALCULATE([CA HT], KEEPFILTERS('DIM Customer'[GROUPE CLIENT] = "CENTRALE")) > 0)
VAR _rank = RANKX(_t, CALCULATE([CA HT], KEEPFILTERS('DIM Customer'[GROUPE CLIENT] = "CENTRALE")), , ASC, DENSE)
RETURN IF(_v > 0 && _rank <= 10, _v)
```

</details>

## 12. Prototype DG

<details><summary><b>Date Dernière Vente</b> · <code>dd/mm/yyyy</code></summary>

```dax
Date Dernière Vente =
CALCULATE(MAX('FACT Value Entry Compta'[Posting Date]), REMOVEFILTERS())
```

</details>

<details><summary><b>Date Arrêté</b> · <code>dd/mm/yyyy</code></summary>

```dax
Date Arrêté =
VAR _last = [Date Dernière Vente]
VAR _ctx = MAX('DIM DATES'[Date])
RETURN IF(ISBLANK(_ctx), _last, MIN(_ctx, _last))
```

</details>

<details><summary><b>CA YTD Cmp</b> · <code>#,##0 &quot; TND&quot;</code></summary>

```dax
CA YTD Cmp =
VAR _end = [Date Arrêté]
VAR _start = [Date Début Période]
RETURN CALCULATE([CA HT], REMOVEFILTERS('DIM DATES'), 'DIM DATES'[Date] >= _start, 'DIM DATES'[Date] <= _end)
```

</details>

<details><summary><b>CA YTD N-1 Cmp</b> · <code>#,##0 &quot; TND&quot;</code></summary>

```dax
CA YTD N-1 Cmp =
VAR _end = EDATE([Date Arrêté], -12)
VAR _start = EDATE([Date Début Période], -12)
RETURN CALCULATE([CA HT], REMOVEFILTERS('DIM DATES'), 'DIM DATES'[Date] >= _start, 'DIM DATES'[Date] <= _end)
```

</details>

<details><summary><b>Var CA YTD Cmp</b> · <code>+#,##0 &quot; TND&quot;;-#,##0 &quot; TND&quot;;0 &quot; TND&quot;</code></summary>

```dax
Var CA YTD Cmp =
[CA YTD Cmp] - [CA YTD N-1 Cmp]
```

</details>

<details><summary><b>Evol CA YTD Cmp %</b> · <code>+0.0%;-0.0%;0.0%</code></summary>

```dax
Evol CA YTD Cmp % =
DIVIDE([CA YTD Cmp] - [CA YTD N-1 Cmp], ABS([CA YTD N-1 Cmp]))
```

</details>

<details><summary><b>Clients Facturés</b> · <code>#,##0</code></summary>

```dax
Clients Facturés =
DISTINCTCOUNT('FACT Value Entry Compta'[ID CLIENTS])
```

</details>

<details><summary><b>Clients Facturés YTD Cmp</b> · <code>#,##0</code></summary>

```dax
Clients Facturés YTD Cmp =
VAR _end = [Date Arrêté]
VAR _start = [Date Début Période]
RETURN CALCULATE([Clients Facturés], REMOVEFILTERS('DIM DATES'), 'DIM DATES'[Date] >= _start, 'DIM DATES'[Date] <= _end)
```

</details>

<details><summary><b>Clients Facturés YTD N-1 Cmp</b> · <code>#,##0</code></summary>

```dax
Clients Facturés YTD N-1 Cmp =
VAR _end = EDATE([Date Arrêté], -12)
VAR _start = EDATE([Date Début Période], -12)
RETURN CALCULATE([Clients Facturés], REMOVEFILTERS('DIM DATES'), 'DIM DATES'[Date] >= _start, 'DIM DATES'[Date] <= _end)
```

</details>

<details><summary><b>Evol Clients YTD %</b> · <code>+0.0%;-0.0%;0.0%</code></summary>

```dax
Evol Clients YTD % =
DIVIDE([Clients Facturés YTD Cmp] - [Clients Facturés YTD N-1 Cmp], [Clients Facturés YTD N-1 Cmp])
```

</details>

<details><summary><b>Part Top 10 Clients YTD %</b> · <code>0.0%</code></summary>

```dax
Part Top 10 Clients YTD % =
VAR _t = FILTER(ADDCOLUMNS(VALUES('DIM Customer'[ID CLIENTS]), "@ca", [CA YTD Cmp]), [@ca] > 0)
RETURN DIVIDE(SUMX(TOPN(10, _t, [@ca]), [@ca]), SUMX(_t, [@ca]))
```

</details>

<details><summary><b>CA Mois 12M</b> · <code>#,##0 &quot; TND&quot;</code></summary>

```dax
CA Mois 12M =
VAR _last = [Date Dernière Vente]
VAR _mn = MIN('DIM DATES'[Date])
RETURN IF(_mn <= _last && _mn > EOMONTH(_last, -12), CALCULATE([CA HT], KEEPFILTERS('DIM DATES'[Date] <= _last)))
```

</details>

<details><summary><b>CA Mois N-1 12M</b> · <code>#,##0 &quot; TND&quot;</code></summary>

```dax
CA Mois N-1 12M =
VAR _last = [Date Dernière Vente]
VAR _mn = MIN('DIM DATES'[Date])
RETURN IF(_mn <= _last && _mn > EOMONTH(_last, -12), CALCULATE([CA HT N-1], KEEPFILTERS('DIM DATES'[Date] <= _last)))
```

</details>

<details><summary><b>Lbl Evol CA YTD</b> · <code>texte</code></summary>

```dax
Lbl Evol CA YTD =
VAR _e = [Evol CA YTD Cmp %]
RETURN IF(ISBLANK(_e), "Pas de base N-1", IF(_e >= 0, "▲ ", "▼ ") & FORMAT(ABS(_e), "0.0%") & " vs N-1")
```

</details>

<details><summary><b>Lbl Evol Clients YTD</b> · <code>texte</code></summary>

```dax
Lbl Evol Clients YTD =
VAR _e = [Evol Clients YTD %]
RETURN IF(ISBLANK(_e), "Pas de base N-1", IF(_e >= 0, "▲ ", "▼ ") & FORMAT(ABS(_e), "0.0%") & " vs N-1")
```

</details>

<details><summary><b>Lbl Concentration</b> · <code>texte</code></summary>

```dax
Lbl Concentration =
"Top 10 clients = " & FORMAT([Part Top 10 Clients YTD %], "0%") & " du CA"
```

</details>

<details><summary><b>Couleur Evol CA YTD</b> · <code>texte</code></summary>

```dax
Couleur Evol CA YTD =
IF([Evol CA YTD Cmp %] >= 0, "#1E8E5A", "#C0392B")
```

</details>

<details><summary><b>Couleur Evol Clients YTD</b> · <code>texte</code></summary>

```dax
Couleur Evol Clients YTD =
IF([Evol Clients YTD %] >= 0, "#1E8E5A", "#C0392B")
```

</details>

<details><summary><b>Couleur Concentration</b> · <code>texte</code></summary>

```dax
Couleur Concentration =
IF([Part Top 10 Clients YTD %] > 0.6, "#C0392B", IF([Part Top 10 Clients YTD %] > 0.4, "#D68910", "#1E8E5A"))
```

</details>

<details><summary><b>Titre Prototype DG</b> · <code>texte</code></summary>

```dax
Titre Prototype DG =
VAR _end = [Date Arrêté]
VAR _start = [Date Début Période]
RETURN "Synthèse — du " & FORMAT(_start, "dd/mm/yyyy") & " au " & FORMAT(_end, "dd/mm/yyyy") & " vs même période un an avant" & IF(ISFILTERED('DIM DATES'[Date]), "", " cumul annuel")
```

</details>

<details><summary><b>Sous-titre Alerte</b> · <code>texte</code></summary>

```dax
Sous-titre Alerte =
VAR _v = [Var CA YTD Cmp]
RETURN "Variation CA cumulée : " & IF(_v >= 0, "+", "−") & FORMAT(ABS(_v) / 1000, "#,##0") & " k TND (" & FORMAT([Evol CA YTD Cmp %], "+0.0%;-0.0%") & ")"
```

</details>

<details><summary><b>CA YTD N-2 Cmp</b> · <code>#,##0 &quot; TND&quot;</code></summary>

```dax
CA YTD N-2 Cmp =
VAR _end = EDATE([Date Arrêté], -24)
VAR _start = EDATE([Date Début Période], -24)
RETURN CALCULATE([CA HT], REMOVEFILTERS('DIM DATES'), 'DIM DATES'[Date] >= _start, 'DIM DATES'[Date] <= _end)
```

</details>

<details><summary><b>Evol CA YTD N-2 Cmp %</b> · <code>+0.0%;-0.0%;0.0%</code></summary>

```dax
Evol CA YTD N-2 Cmp % =
DIVIDE([CA YTD Cmp] - [CA YTD N-2 Cmp], ABS([CA YTD N-2 Cmp]))
```

</details>

<details><summary><b>Couleur Evol CA YTD N-2</b> · <code>texte</code></summary>

```dax
Couleur Evol CA YTD N-2 =
IF([Evol CA YTD N-2 Cmp %] >= 0, "#1E8E5A", "#C0392B")
```

</details>

<details><summary><b>CA YTD N-3 Cmp</b> · <code>#,##0 &quot; TND&quot;</code></summary>

```dax
CA YTD N-3 Cmp =
VAR _end = EDATE([Date Arrêté], -36)
VAR _start = EDATE([Date Début Période], -36)
RETURN CALCULATE([CA HT], REMOVEFILTERS('DIM DATES'), 'DIM DATES'[Date] >= _start, 'DIM DATES'[Date] <= _end)
```

</details>

<details><summary><b>Evol CA YTD N-3 Cmp %</b> · <code>+0.0%;-0.0%;0.0%</code></summary>

```dax
Evol CA YTD N-3 Cmp % =
DIVIDE([CA YTD Cmp] - [CA YTD N-3 Cmp], ABS([CA YTD N-3 Cmp]))
```

</details>

<details><summary><b>Couleur Evol CA YTD N-3</b> · <code>texte</code></summary>

```dax
Couleur Evol CA YTD N-3 =
IF([Evol CA YTD N-3 Cmp %] >= 0, "#1E8E5A", "#C0392B")
```

</details>

<details><summary><b>Titre Comparatif CA</b> · <code>texte</code></summary>

```dax
Titre Comparatif CA =
VAR _end = [Date Arrêté]
VAR _start = [Date Début Période]
RETURN "Performance par segment — CA du " & FORMAT(_start, "dd/mm") & " au " & FORMAT(_end, "dd/mm") & " : " & YEAR(_end) & " vs " & (YEAR(_end) - 1) & ", " & (YEAR(_end) - 2) & ", " & (YEAR(_end) - 3)
```

</details>

<details><summary><b>Ecart CA N/N-2 %</b> · <code>+0.0%;-0.0%;0.0%</code></summary>

```dax
Ecart CA N/N-2 % =
DIVIDE([CA HT] - [CA HT N-2], ABS([CA HT N-2]))
```

</details>

<details><summary><b>Ecart Qté N/N-2 %</b> · <code>+0.0%;-0.0%;0.0%</code></summary>

```dax
Ecart Qté N/N-2 % =
DIVIDE([Quantité Vendue] - [Quantité Vendue N-2], ABS([Quantité Vendue N-2]))
```

</details>

<details><summary><b>Ecart CA N/N-3 %</b> · <code>+0.0%;-0.0%;0.0%</code></summary>

```dax
Ecart CA N/N-3 % =
DIVIDE([CA HT] - [CA HT N-3], ABS([CA HT N-3]))
```

</details>

<details><summary><b>Ecart Qté N/N-3 %</b> · <code>+0.0%;-0.0%;0.0%</code></summary>

```dax
Ecart Qté N/N-3 % =
DIVIDE([Quantité Vendue] - [Quantité Vendue N-3], ABS([Quantité Vendue N-3]))
```

</details>

<details><summary><b>Titre Historique</b> · <code>texte</code></summary>

```dax
Titre Historique =
VAR _y = YEAR([Date Arrêté])
RETURN "Historique CA et quantités — N = " & _y & " · N-1 = " & (_y - 1) & " · N-2 = " & (_y - 2) & " · N-3 = " & (_y - 3)
```

</details>

<details><summary><b>Qté YTD Cmp</b> · <code>#,##0</code></summary>

```dax
Qté YTD Cmp =
VAR _end = [Date Arrêté]
VAR _start = [Date Début Période]
RETURN CALCULATE([Quantité Vendue], REMOVEFILTERS('DIM DATES'), 'DIM DATES'[Date] >= _start, 'DIM DATES'[Date] <= _end)
```

</details>

<details><summary><b>Qté YTD N-1 Cmp</b> · <code>#,##0</code></summary>

```dax
Qté YTD N-1 Cmp =
VAR _end = EDATE([Date Arrêté], -12)
VAR _start = EDATE([Date Début Période], -12)
RETURN CALCULATE([Quantité Vendue], REMOVEFILTERS('DIM DATES'), 'DIM DATES'[Date] >= _start, 'DIM DATES'[Date] <= _end)
```

</details>

<details><summary><b>Evol Qté YTD Cmp %</b> · <code>+0.0%;-0.0%;0.0%</code></summary>

```dax
Evol Qté YTD Cmp % =
DIVIDE([Qté YTD Cmp] - [Qté YTD N-1 Cmp], ABS([Qté YTD N-1 Cmp]))
```

</details>

<details><summary><b>Lbl Evol Qté YTD</b> · <code>texte</code></summary>

```dax
Lbl Evol Qté YTD =
VAR _e = [Evol Qté YTD Cmp %]
RETURN IF(ISBLANK(_e), "Pas de base N-1", IF(_e >= 0, "▲ ", "▼ ") & FORMAT(ABS(_e), "0.0%") & " vs N-1")
```

</details>

<details><summary><b>Couleur Evol Qté YTD</b> · <code>texte</code></summary>

```dax
Couleur Evol Qté YTD =
IF([Evol Qté YTD Cmp %] >= 0, "#1E8E5A", "#C0392B")
```

</details>

<details><summary><b>Lbl Croissance CA N-2</b> · <code>texte</code></summary>

```dax
Lbl Croissance CA N-2 =
VAR _e = [Evol CA YTD N-2 Cmp %]
RETURN IF(ISBLANK(_e), "Pas de base N-2", IF(_e >= 0, "▲ ", "▼ ") & FORMAT(ABS(_e), "0.0%") & " vs N-2")
```

</details>

<details><summary><b>Lbl Evol CA MTD</b> · <code>texte</code></summary>

```dax
Lbl Evol CA MTD =
VAR _e = [Variation CA MTD %]
RETURN IF(ISBLANK(_e), "Pas de base N-1", IF(_e >= 0, "▲ ", "▼ ") & FORMAT(ABS(_e), "0.0%") & " vs même mois N-1")
```

</details>

<details><summary><b>Couleur Evol CA MTD</b> · <code>texte</code></summary>

```dax
Couleur Evol CA MTD =
IF([Variation CA MTD %] >= 0, "#1E8E5A", "#C0392B")
```

</details>

<details><summary><b>Lbl Créances</b> · <code>texte</code></summary>

```dax
Lbl Créances =
FORMAT([Nb Factures Ouvertes], "#,##0") & " factures ouvertes"
```

</details>

<details><summary><b>Couleur Créances</b> · <code>texte</code></summary>

```dax
Couleur Créances =
"#4A5568"
```

</details>

<details><summary><b>Date Début Période</b> · <code>dd/mm/yyyy</code></summary>

```dax
Date Début Période =
// Cumul de l'année : début = 1er janvier de l'année de la date d'arrêté.
// Une sélection de dates plus ancienne (ex. segment de dates depuis 2023) ne doit pas étendre le cumul au-delà de l'année.
VAR _jan = DATE(YEAR([Date Arrêté]), 1, 1)
RETURN
IF(
    ISFILTERED('DIM DATES'[Date]),
    MAX(MIN('DIM DATES'[Date]), _jan),
    _jan
)
```

</details>

<details><summary><b>Couleur Ecart Histo CA N1</b> · <code>texte</code></summary>

```dax
Couleur Ecart Histo CA N1 =
IF(ISBLANK([Evolution CA %]), BLANK(), IF([Evolution CA %] > 0, "#1E8E5A", IF([Evolution CA %] < 0, "#C0392B", "#4A5568")))
```

</details>

<details><summary><b>Couleur Ecart Histo CA N2</b> · <code>texte</code></summary>

```dax
Couleur Ecart Histo CA N2 =
IF(ISBLANK([Ecart CA N/N-2 %]), BLANK(), IF([Ecart CA N/N-2 %] > 0, "#1E8E5A", IF([Ecart CA N/N-2 %] < 0, "#C0392B", "#4A5568")))
```

</details>

<details><summary><b>Couleur Ecart Histo CA N3</b> · <code>texte</code></summary>

```dax
Couleur Ecart Histo CA N3 =
IF(ISBLANK([Ecart CA N/N-3 %]), BLANK(), IF([Ecart CA N/N-3 %] > 0, "#1E8E5A", IF([Ecart CA N/N-3 %] < 0, "#C0392B", "#4A5568")))
```

</details>

<details><summary><b>Couleur Ecart Histo Qte N1</b> · <code>texte</code></summary>

```dax
Couleur Ecart Histo Qte N1 =
IF(ISBLANK([Evolution Quantité %]), BLANK(), IF([Evolution Quantité %] > 0, "#1E8E5A", IF([Evolution Quantité %] < 0, "#C0392B", "#4A5568")))
```

</details>

<details><summary><b>Couleur Ecart Histo Qte N2</b> · <code>texte</code></summary>

```dax
Couleur Ecart Histo Qte N2 =
IF(ISBLANK([Ecart Qté N/N-2 %]), BLANK(), IF([Ecart Qté N/N-2 %] > 0, "#1E8E5A", IF([Ecart Qté N/N-2 %] < 0, "#C0392B", "#4A5568")))
```

</details>

<details><summary><b>Couleur Ecart Histo Qte N3</b> · <code>texte</code></summary>

```dax
Couleur Ecart Histo Qte N3 =
IF(ISBLANK([Ecart Qté N/N-3 %]), BLANK(), IF([Ecart Qté N/N-3 %] > 0, "#1E8E5A", IF([Ecart Qté N/N-3 %] < 0, "#C0392B", "#4A5568")))
```

</details>

<details><summary><b>Date Référence</b> · <code>dd/mm/yyyy</code></summary>

```dax
Date Référence =
[Date Dernière Vente]
```

</details>

## 13. Décisions client

<details><summary><b>Début Historique</b> · <code>dd/mm/yyyy</code></summary>

```dax
Début Historique =
DATE(YEAR(CALCULATE(MIN('FACT Value Entry Compta'[Posting Date]), REMOVEFILTERS())), 1, 1)
```

</details>

<details><summary><b>DQ Articles sans grande famille</b> · <code>texte</code></summary>

```dax
DQ Articles sans grande famille =
VAR _n = CALCULATE(COUNTROWS('Dim Articles'), REMOVEFILTERS('Dim Articles'), 'Dim Articles'[Code Grande Famille] = "NO CODE")
VAR _t = CALCULATE(COUNTROWS('Dim Articles'), REMOVEFILTERS('Dim Articles'))
RETURN FORMAT(_n, "#,##0") & " / " & FORMAT(_t, "#,##0") & "  (" & FORMAT(DIVIDE(_n, _t), "0%") & ")"
```

</details>

<details><summary><b>DQ Articles sans famille</b> · <code>texte</code></summary>

```dax
DQ Articles sans famille =
VAR _n = CALCULATE(COUNTROWS('Dim Articles'), REMOVEFILTERS('Dim Articles'), 'Dim Articles'[Code famille] = "NO CODE")
VAR _t = CALCULATE(COUNTROWS('Dim Articles'), REMOVEFILTERS('Dim Articles'))
RETURN FORMAT(_n, "#,##0") & " / " & FORMAT(_t, "#,##0") & "  (" & FORMAT(DIVIDE(_n, _t), "0%") & ")"
```

</details>

<details><summary><b>DQ Articles sans catégorie</b> · <code>texte</code></summary>

```dax
DQ Articles sans catégorie =
VAR _n = CALCULATE(COUNTROWS('Dim Articles'), REMOVEFILTERS('Dim Articles'), 'Dim Articles'[Item Category Code] = "NO CODE")
VAR _t = CALCULATE(COUNTROWS('Dim Articles'), REMOVEFILTERS('Dim Articles'))
RETURN FORMAT(_n, "#,##0") & " / " & FORMAT(_t, "#,##0") & "  (" & FORMAT(DIVIDE(_n, _t), "0%") & ")"
```

</details>

<details><summary><b>DQ Clients à déterminer</b> · <code>texte</code></summary>

```dax
DQ Clients à déterminer =
VAR _n = CALCULATE(COUNTROWS('DIM Customer'), REMOVEFILTERS('DIM Customer'), 'DIM Customer'[GROUPE CLIENT] = "A DETERMINER")
VAR _t = CALCULATE(COUNTROWS('DIM Customer'), REMOVEFILTERS('DIM Customer'))
RETURN FORMAT(_n, "#,##0") & " / " & FORMAT(_t, "#,##0") & "  (" & FORMAT(DIVIDE(_n, _t), "0%") & ")"
```

</details>

<details><summary><b>DQ Clients sans nom</b> · <code>texte</code></summary>

```dax
DQ Clients sans nom =
VAR _n = COUNTROWS(FILTER(ALL('DIM Customer'), TRIM('DIM Customer'[Name]) = ""))
VAR _t = CALCULATE(COUNTROWS('DIM Customer'), REMOVEFILTERS('DIM Customer'))
RETURN FORMAT(_n, "#,##0") & " / " & FORMAT(_t, "#,##0") & "  (" & FORMAT(DIVIDE(_n, _t), "0%") & ")"
```

</details>

<details><summary><b>DQ CA articles sans fiche</b> · <code>texte</code></summary>

```dax
DQ CA articles sans fiche =
VAR _ca = CALCULATE([CA HT], FILTER(ALL('Dim Articles'[CODE A]), ISBLANK('Dim Articles'[CODE A])))
VAR _t = CALCULATE([CA HT], REMOVEFILTERS('Dim Articles'))
RETURN FORMAT(_ca, "#,##0") & " TND  (" & FORMAT(DIVIDE(_ca, _t), "0.0%") & " du CA)"
```

</details>
