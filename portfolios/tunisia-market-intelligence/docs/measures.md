# Tunisia Market Intelligence · DAX measures

Extracted from [`model/_Mesures.tmdl`](../model/_Mesures.tmdl). `CA` means revenue.

[Project page](../README.md)

### CA total

```dax
CA total = SUM(Revenus[ca_dt])
```

### CA N-1

```dax
CA N-1 = 
VAR idx = SELECTCOLUMNS(VALUES(Calendrier[trimestre_index]), "i", Calendrier[trimestre_index] - 4)
RETURN CALCULATE([CA total], REMOVEFILTERS(Calendrier), TREATAS(idx, Calendrier[trimestre_index]))
```

### CA YoY %

```dax
CA YoY % = DIVIDE([CA total] - [CA N-1], [CA N-1])
```

### CA YTD

```dax
CA YTD = 
VAR a = MAX(Calendrier[annee])
VAR d = MAX(Calendrier[date])
RETURN CALCULATE([CA total], REMOVEFILTERS(Calendrier), Calendrier[annee] = a, Calendrier[date] <= d)
```

### CA 2021

```dax
CA 2021 = CALCULATE([CA total], REMOVEFILTERS(Calendrier), Calendrier[annee] = 2021)
```

### CA 2025

```dax
CA 2025 = CALCULATE([CA total], REMOVEFILTERS(Calendrier), Calendrier[annee] = 2025)
```

### CAGR 2021-2025

```dax
CAGR 2021-2025 = IF([CA 2021] > 0 && [CA 2025] > 0, ([CA 2025] / [CA 2021]) ^ (1 / 4) - 1)
```

### Part de marché %

```dax
Part de marché % = DIVIDE([CA total], CALCULATE([CA total], REMOVEFILTERS(Entreprise)))
```

### Rang CA

```dax
Rang CA = IF(HASONEVALUE(Entreprise[entreprise]) && NOT ISBLANK([CA total]), RANKX(ALL(Entreprise[entreprise]), [CA total]))
```

### Nb trimestres renseignés

```dax
Nb trimestres renseignés = COUNTROWS(Revenus)
```

### Couverture données %

```dax
Couverture données % = DIVIDE(COUNTROWS(Revenus), COUNTROWS(Entreprise) * 22)
```

### Intérêt Trends moyen

```dax
Intérêt Trends moyen = AVERAGE(Trends[interet])
```

### Corrélation CA Trends

```dax
Corrélation CA Trends = 
VAR t = FILTER(ADDCOLUMNS(VALUES(Calendrier[trimestre]), "x", [CA total], "y", [Intérêt Trends moyen]),
    NOT ISBLANK([x]) && NOT ISBLANK([y]))
VAR mx = AVERAGEX(t, [x])
VAR my = AVERAGEX(t, [y])
VAR cv = SUMX(t, ([x] - mx) * ([y] - my))
VAR sd = SQRT(SUMX(t, ([x] - mx) ^ 2)) * SQRT(SUMX(t, ([y] - my) ^ 2))
RETURN IF(COUNTROWS(t) >= 3, DIVIDE(cv, sd))
```

### Prévision

```dax
Prévision = SUM(Prevision[prevision_dt])
```

### Prévision 2027

```dax
Prévision 2027 = CALCULATE([Prévision], Calendrier[annee] = 2027)
```

### Croissance prévue 2027 %

```dax
Croissance prévue 2027 % = DIVIDE([Prévision 2027], [CA 2025]) - 1
```

### MAPE %

```dax
MAPE % = DIVIDE(AVERAGE(MetriquesPrevision[mape_pct]), 100)
```

### CA indice base 100

```dax
CA indice base 100 = 
VAR t0 = CALCULATE(MIN(Revenus[date]), REMOVEFILTERS(Calendrier))
VAR base = CALCULATE([CA total], REMOVEFILTERS(Calendrier), Calendrier[date] = t0)
RETURN IF(NOT ISBLANK([CA total]), DIVIDE([CA total], base) * 100)
```

### Leader CA

```dax
Leader CA = CONCATENATEX(TOPN(1, VALUES(Entreprise[entreprise]), [CA total]), Entreprise[entreprise])
```

### Part du leader %

```dax
Part du leader % = DIVIDE(MAXX(VALUES(Entreprise[entreprise]), [CA total]), [CA total])
```

### Couleur rang

```dax
Couleur rang = SWITCH([Rang CA], 1, "#0B6E69", 2, "#C2922F", "#B5AA95")
```

### Population totale

```dax
Population totale = SUM(Gouvernorat[population])
```

### CA par habitant

```dax
CA par habitant = DIVIDE([CA total], [Population totale])
```
