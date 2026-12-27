# DAX · Performance patterns

Model: [Medivia Analytics](../../portfolios/medivia-analytics/README.md) (synthetic data). Results are for calendar year **2025**, no other filter.

[DAX library](../README.md) · [`measures.dax`](measures.dax)

## 076 · Revenue Large Lines

**Intermediate** · format `#,##0` · result **7,917,752**

Filter a column, not the fact table.

```dax
Revenue Large Lines = CALCULATE ( [Revenue], KEEPFILTERS ( 'FACT Value Entry Compta'[Sales Amount (Actual)] >= 1000 ) )
```

- **Needs:** [Revenue]
- **Watch out:** FILTER over the whole table loads every column of the expanded table.

## 077 · Revenue YoY % (variables)

**Intermediate** · format `0.0%` · result **3.7%**

Evaluate each measure once.

```dax
Revenue YoY % (variables) =
VAR ThisPeriod = [Revenue]
VAR LastPeriod = [Revenue PY Comparable]
RETURN
    DIVIDE ( ThisPeriod - LastPeriod, LastPeriod )
```

- **Needs:** [Revenue], [Revenue PY Comparable]
- **Watch out:** A variable is a constant: CALCULATE cannot change it afterwards. Do not name it Current: that word is reserved.

## 078 · Active Customers (SUMMARIZE)

**Advanced** · format `#,##0` · result **69**

Alternative distinct count when it feeds an iterator.

```dax
Active Customers (SUMMARIZE) = COUNTROWS ( SUMMARIZE ( 'FACT Value Entry Compta', 'FACT Value Entry Compta'[ID CLIENTS] ) )
```

- **Watch out:** Measure both variants in DAX Studio before choosing.

## 079 · Customers over 100k

**Intermediate** · format `#,##0` · result **34**

Iterate the small set, not the fact.

```dax
Customers over 100k = COUNTROWS ( FILTER ( VALUES ( 'FACT Value Entry Compta'[ID CLIENTS] ), [Revenue] > 100000 ) )
```

- **Needs:** [Revenue]
- **Watch out:** Iterating fact rows with a measure triggers 25,000 context transitions.

## 080 · Weighted Cost

**Intermediate** · format `#,##0` · result **11,605,797**

Row arithmetic without context transition.

```dax
Weighted Cost = SUMX ( 'FACT Value Entry Compta', - 'FACT Value Entry Compta'[Invoiced Quantity] * 'FACT Value Entry Compta'[Cost per Unit] )
```

- **Watch out:** Two plain columns inside SUMX stay in the storage engine.

## 081 · Revenue Two Segments

**Intermediate** · format `#,##0` · result **3,074,493**

Use IN rather than several OR conditions.

```dax
Revenue Two Segments = CALCULATE ( [Revenue], KEEPFILTERS ( 'DIM Customer'[GROUPE CLIENT] IN { "HOPITAUX", "CLINIQUES" } ) )
```

- **Needs:** [Revenue]
- **Watch out:** Text comparison is case-insensitive in DAX.

## 082 · Revenue by TREATAS

**Advanced** · format `#,##0` · result **7,431,744**

Apply a list as a filter without a relationship.

```dax
Revenue by TREATAS = CALCULATE ( [Revenue], TREATAS ( { "GF01", "GF02" }, 'Dim Articles'[Code Grande Famille] ) )
```

- **Needs:** [Revenue]
- **Watch out:** A physical relationship is faster when it can exist.

## 083 · Stock Cover Guarded

**Intermediate** · format `0.0` · result **2.4**

Exit early when there is nothing to compute.

```dax
Stock Cover Guarded =
VAR Sold = [Units]
RETURN
    IF ( Sold > 0, DIVIDE ( CALCULATE ( SUM ( 'FACT STOCK'[Remaining Quantity] ), REMOVEFILTERS ( 'DIM DATES' ) ), Sold ) * 12 )
```

- **Needs:** [Units]
- **Watch out:** A blank result removes the row and shrinks the visual.

## 084 · Order Lines Ratio

**Intermediate** · format `0.0%` · result **14.9%**

Share of lines above 1,000 TND, one table scan.

```dax
Order Lines Ratio = DIVIDE ( CALCULATE ( COUNTROWS ( 'FACT Value Entry Compta' ), KEEPFILTERS ( 'FACT Value Entry Compta'[Sales Amount (Actual)] >= 1000 ) ), COUNTROWS ( 'FACT Value Entry Compta' ) )
```

- **Watch out:** DISTINCTCOUNT here would be slower and wrong.

## 085 · Average Monthly Revenue

**Intermediate** · format `#,##0` · result **1,266,667**

Divide two aggregates rather than iterate.

```dax
Average Monthly Revenue = DIVIDE ( [Revenue], DISTINCTCOUNT ( 'DIM DATES'[Année-Mois] ) )
```

- **Needs:** [Revenue]
- **Watch out:** Counts calendar months, including future ones in the current year.
