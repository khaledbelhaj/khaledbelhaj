# DAX · Time intelligence

Model: [Medivia Analytics](../../portfolios/medivia-analytics/README.md) (synthetic data). Results are for calendar year **2025**, no other filter.

[DAX library](../README.md) · [`measures.dax`](measures.dax)

## 019 · Last Sale Date

**Beginner** · format `dd/mm/yyyy` · result **21/10/2026**

Latest date with a sale, all filters removed.

```dax
Last Sale Date = CALCULATE ( MAX ( 'FACT Value Entry Compta'[Posting Date] ), REMOVEFILTERS () )
```

- **Watch out:** MAX of the calendar returns 31/12/2027, not the last sale.

## 020 · Revenue PY

**Beginner** · format `#,##0` · result **14,655,616**

Same period last year.

```dax
Revenue PY = CALCULATE ( [Revenue], SAMEPERIODLASTYEAR ( 'DIM DATES'[Date] ) )
```

- **Needs:** [Revenue]
- **Watch out:** On a running year it returns the full prior year. See Revenue PY Comparable.

## 021 · Revenue PY Comparable

**Intermediate** · format `#,##0` · result **14,655,616**

Prior year cut at the last sale date.

```dax
Revenue PY Comparable =
VAR LastSale = [Last Sale Date]
RETURN
    CALCULATE (
        CALCULATE ( [Revenue], SAMEPERIODLASTYEAR ( 'DIM DATES'[Date] ) ),
        KEEPFILTERS ( 'DIM DATES'[Date] <= LastSale )
    )
```

- **Needs:** [Last Sale Date], [Revenue]
- **Watch out:** Compute the cut-off before CALCULATE changes the context.

## 022 · Revenue YoY

**Beginner** · format `#,##0` · result **544,386**

Absolute change against last year.

```dax
Revenue YoY = IF ( NOT ISBLANK ( [Revenue PY Comparable] ), [Revenue] - [Revenue PY Comparable] )
```

- **Needs:** [Revenue PY Comparable], [Revenue]
- **Watch out:** Without the blank test, the first year shows growth equal to revenue.

## 023 · Revenue YoY %

**Beginner** · format `0.0%` · result **3.7%**

Relative change against last year.

```dax
Revenue YoY % = DIVIDE ( [Revenue YoY], [Revenue PY Comparable] )
```

- **Needs:** [Revenue YoY], [Revenue PY Comparable]
- **Watch out:** A negative base makes the percentage meaningless.

## 024 · Revenue YTD

**Beginner** · format `#,##0` · result **15,200,002**

Cumulative revenue since 1 January.

```dax
Revenue YTD = TOTALYTD ( [Revenue], 'DIM DATES'[Date] )
```

- **Needs:** [Revenue]
- **Watch out:** Requires a complete date table marked as such.

## 025 · Revenue YTD PY

**Intermediate** · format `#,##0` · result **14,655,616**

Year to date, shifted one year.

```dax
Revenue YTD PY = CALCULATE ( [Revenue YTD], SAMEPERIODLASTYEAR ( 'DIM DATES'[Date] ) )
```

- **Needs:** [Revenue YTD]
- **Watch out:** Nest in this order: shift first, then accumulate.

## 026 · Revenue QTD

**Beginner** · format `#,##0` · result **4,378,412**

Quarter to date. In a full year, the last quarter.

```dax
Revenue QTD = TOTALQTD ( [Revenue], 'DIM DATES'[Date] )
```

- **Needs:** [Revenue]
- **Watch out:** At year level it shows Q4 only. Label it.

## 027 · Revenue MTD

**Beginner** · format `#,##0` · result **1,653,795**

Month to date. In a full year, December.

```dax
Revenue MTD = TOTALMTD ( [Revenue], 'DIM DATES'[Date] )
```

- **Needs:** [Revenue]
- **Watch out:** Do not place it on a card without a date context.

## 028 · Revenue Fiscal YTD June

**Intermediate** · format `#,##0` · result **7,859,303**

Year to date for a fiscal year closing on 30 June.

```dax
Revenue Fiscal YTD June = TOTALYTD ( [Revenue], 'DIM DATES'[Date], "06-30" )
```

- **Needs:** [Revenue]
- **Watch out:** The year-end is a text literal: a measure is not accepted.

## 029 · Revenue Previous Month

**Intermediate** · format `#,##0` · result **1,599,549**

Month before the first date in context.

```dax
Revenue Previous Month = CALCULATE ( [Revenue], PREVIOUSMONTH ( 'DIM DATES'[Date] ) )
```

- **Needs:** [Revenue]
- **Watch out:** In a year context it returns December of the prior year.

## 030 · Revenue Previous Quarter

**Intermediate** · format `#,##0` · result **4,178,421**

Quarter before the first date in context.

```dax
Revenue Previous Quarter = CALCULATE ( [Revenue], PREVIOUSQUARTER ( 'DIM DATES'[Date] ) )
```

- **Needs:** [Revenue]
- **Watch out:** Use DATEADD to shift the whole selection instead.

## 031 · Revenue Two Years Ago

**Intermediate** · format `#,##0` · result **14,319,155**

Shift the selection by two years.

```dax
Revenue Two Years Ago = CALCULATE ( [Revenue], DATEADD ( 'DIM DATES'[Date], -2, YEAR ) )
```

- **Needs:** [Revenue]
- **Watch out:** DATEADD needs contiguous dates in the selection.

## 032 · Revenue Rolling 12M

**Intermediate** · format `#,##0` · result **15,200,002**

Last twelve months up to the last visible date.

```dax
Revenue Rolling 12M = CALCULATE ( [Revenue], DATESINPERIOD ( 'DIM DATES'[Date], MAX ( 'DIM DATES'[Date] ), -12, MONTH ) )
```

- **Needs:** [Revenue]
- **Watch out:** With future dates in the calendar, cap MAX with the last sale.

## 033 · Revenue Rolling 3M Avg

**Intermediate** · format `#,##0` · result **1,459,471**

Monthly average over three months.

```dax
Revenue Rolling 3M Avg = DIVIDE ( CALCULATE ( [Revenue], DATESINPERIOD ( 'DIM DATES'[Date], MAX ( 'DIM DATES'[Date] ), -3, MONTH ) ), 3 )
```

- **Needs:** [Revenue]
- **Watch out:** Divides by 3 even when fewer months exist.

## 034 · Revenue Last 30 Days

**Intermediate** · format `#,##0` · result **1,454,375**

Thirty days ending on the last sale.

```dax
Revenue Last 30 Days =
VAR LastSale = [Last Sale Date]
RETURN
    CALCULATE ( [Revenue], REMOVEFILTERS ( 'DIM DATES' ), 'DIM DATES'[Date] > LastSale - 30, 'DIM DATES'[Date] <= LastSale )
```

- **Needs:** [Last Sale Date], [Revenue]
- **Watch out:** Uses the data date, so the demo stays stable. In production, use TODAY() on purpose.

## 035 · Revenue Share of Year

**Intermediate** · format `0.0%` · result **100.0%**

Weight of the period in its year.

```dax
Revenue Share of Year = DIVIDE ( [Revenue], CALCULATE ( [Revenue], REMOVEFILTERS ( 'DIM DATES' ), VALUES ( 'DIM DATES'[Année] ) ) )
```

- **Needs:** [Revenue]
- **Watch out:** REMOVEFILTERS on one column is not enough when several date columns are filtered.

## 036 · Best Month Revenue

**Intermediate** · format `#,##0` · result **1,653,795**

Highest monthly revenue in the selection.

```dax
Best Month Revenue = MAXX ( VALUES ( 'DIM DATES'[Année-Mois] ), [Revenue] )
```

- **Needs:** [Revenue]
- **Watch out:** Iterate months, not dates.

## 037 · Best Month Name

**Intermediate** · format `text` · result **`2025-12`**

Name of that month.

```dax
Best Month Name = CONCATENATEX ( TOPN ( 1, VALUES ( 'DIM DATES'[Année-Mois] ), [Revenue] ), 'DIM DATES'[Année-Mois], ", " )
```

- **Needs:** [Revenue]
- **Watch out:** TOPN returns all ties. CONCATENATEX avoids the resulting error.

## 038 · Seasonality Index

**Advanced** · format `#,##0.00` · result **1.00**

Month against the average month of the year. 1.00 is average.

```dax
Seasonality Index =
VAR MonthAverage =
    CALCULATE ( AVERAGEX ( VALUES ( 'DIM DATES'[Année-Mois] ), [Revenue] ), REMOVEFILTERS ( 'DIM DATES' ), VALUES ( 'DIM DATES'[Année] ) )
RETURN
    DIVIDE ( AVERAGEX ( VALUES ( 'DIM DATES'[Année-Mois] ), [Revenue] ), MonthAverage )
```

- **Needs:** [Revenue]
- **Watch out:** One year is not enough to conclude on seasonality.

## 039 · Days with Sales

**Beginner** · format `#,##0` · result **317**

Days with at least one posting.

```dax
Days with Sales = DISTINCTCOUNT ( 'FACT Value Entry Compta'[Posting Date] )
```

- **Watch out:** Not the same as working days.

## 040 · Revenue per Selling Day

**Intermediate** · format `#,##0` · result **47,950**

Compare months with different numbers of days.

```dax
Revenue per Selling Day = DIVIDE ( [Revenue], [Days with Sales] )
```

- **Needs:** [Revenue], [Days with Sales]
- **Watch out:** A single weekend posting lowers the average.
