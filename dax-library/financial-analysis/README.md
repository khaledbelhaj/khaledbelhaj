# DAX · Financial analysis

Model: [Medivia Analytics](../../portfolios/medivia-analytics/README.md) (synthetic data). Results are for calendar year **2025**, no other filter.

[DAX library](../README.md) · [`measures.dax`](measures.dax)

## 041 · Open Receivables

**Beginner** · format `#,##0` · result **3,215,061**

Current open balance. Independent of the date slicer.

```dax
Open Receivables = CALCULATE ( SUM ( 'FACT Customer Montant DS'[Montant DS] ), REMOVEFILTERS ( 'DIM DATES' ) )
```

- **Watch out:** A date slicer would hide old unpaid invoices.

## 042 · Overdue Receivables

**Intermediate** · format `#,##0` · result **807,588**

Open amount past its due date.

```dax
Overdue Receivables =
VAR RefDate = [Last Sale Date]
RETURN
    CALCULATE ( SUM ( 'FACT Customer Montant DS'[Montant DS] ), REMOVEFILTERS ( 'DIM DATES' ), 'FACT Customer Montant DS'[Due Date] < RefDate )
```

- **Needs:** [Last Sale Date]
- **Watch out:** Due today is not overdue: use <, not <=.

## 043 · Overdue %

**Beginner** · format `0.0%` · result **25.1%**

Share of the balance that is overdue.

```dax
Overdue % = DIVIDE ( [Overdue Receivables], [Open Receivables] )
```

- **Needs:** [Overdue Receivables], [Open Receivables]
- **Watch out:** A low rate on a huge balance can still be a problem. Show both.

## 044 · Overdue 31-90 Days

**Intermediate** · format `#,##0` · result **150,479**

Aging bucket.

```dax
Overdue 31-90 Days =
VAR RefDate = [Last Sale Date]
RETURN
    CALCULATE ( SUM ( 'FACT Customer Montant DS'[Montant DS] ), REMOVEFILTERS ( 'DIM DATES' ), 'FACT Customer Montant DS'[Due Date] < RefDate - 30, 'FACT Customer Montant DS'[Due Date] >= RefDate - 90 )
```

- **Needs:** [Last Sale Date]
- **Watch out:** Check that buckets do not overlap and add up.

## 045 · Overdue over 90 Days

**Intermediate** · format `#,##0` · result **16,468**

Aging bucket with provision risk.

```dax
Overdue over 90 Days =
VAR RefDate = [Last Sale Date]
RETURN
    CALCULATE ( SUM ( 'FACT Customer Montant DS'[Montant DS] ), REMOVEFILTERS ( 'DIM DATES' ), 'FACT Customer Montant DS'[Due Date] < RefDate - 90 )
```

- **Needs:** [Last Sale Date]
- **Watch out:** Provision rules belong to Finance, not to the report.

## 046 · Average Days Overdue

**Advanced** · format `0.0` · result **26.1**

Value-weighted delay on overdue invoices.

```dax
Average Days Overdue =
VAR RefDate = [Last Sale Date]
RETURN
    CALCULATE (
        DIVIDE ( SUMX ( 'FACT Customer Montant DS', 'FACT Customer Montant DS'[Montant DS] * DATEDIFF ( 'FACT Customer Montant DS'[Due Date], RefDate, DAY ) ), SUM ( 'FACT Customer Montant DS'[Montant DS] ) ),
        REMOVEFILTERS ( 'DIM DATES' ),
        'FACT Customer Montant DS'[Due Date] < RefDate
    )
```

- **Needs:** [Last Sale Date]
- **Watch out:** A simple average gives a 50 TND invoice the weight of a 50,000 TND one.

## 047 · DSO

**Advanced** · format `0.0` · result **73.8**

Days sales outstanding over the last 365 days.

```dax
DSO =
VAR RefDate = [Last Sale Date]
VAR Sales365 =
    CALCULATE ( [Revenue], REMOVEFILTERS ( 'DIM DATES' ), 'DIM DATES'[Date] > RefDate - 365, 'DIM DATES'[Date] <= RefDate )
RETURN
    DIVIDE ( [Open Receivables], Sales365 ) * 365
```

- **Needs:** [Last Sale Date], [Revenue], [Open Receivables]
- **Watch out:** Receivables include tax, revenue here does not. Align both before benchmarking.

## 048 · Open Invoices

**Beginner** · format `#,##0` · result **586**

Number of open documents.

```dax
Open Invoices = CALCULATE ( DISTINCTCOUNT ( 'FACT Customer Montant DS'[Document No_] ), REMOVEFILTERS ( 'DIM DATES' ) )
```

- **Watch out:** Several instalments may share one document.

## 049 · Customers Overdue

**Intermediate** · format `#,##0` · result **44**

Number of customers with an overdue balance.

```dax
Customers Overdue = COUNTROWS ( FILTER ( VALUES ( 'DIM Customer'[ID CLIENTS] ), [Overdue Receivables] > 0 ) )
```

- **Needs:** [Overdue Receivables]
- **Watch out:** VALUES on the fact column would miss filters coming from the dimension.

## 050 · Largest Exposure

**Intermediate** · format `#,##0` · result **620,066**

Largest open balance for one customer.

```dax
Largest Exposure = MAXX ( VALUES ( 'DIM Customer'[ID CLIENTS] ), [Open Receivables] )
```

- **Needs:** [Open Receivables]
- **Watch out:** Compare it with a credit limit when you have one.

## 051 · Exposure Share

**Intermediate** · format `0.0%` · result **19.3%**

Weight of the largest exposure.

```dax
Exposure Share = DIVIDE ( [Largest Exposure], [Open Receivables] )
```

- **Needs:** [Largest Exposure], [Open Receivables]
- **Watch out:** Meaningless when one customer is selected.

## 052 · Margin PY

**Beginner** · format `#,##0` · result **3,525,486**

Margin last year.

```dax
Margin PY = CALCULATE ( [Gross Margin], SAMEPERIODLASTYEAR ( 'DIM DATES'[Date] ) )
```

- **Needs:** [Gross Margin]
- **Watch out:** Same partial-year trap as Revenue PY.

## 053 · Margin Rate Change (pts)

**Intermediate** · format `0.00` · result **-0.41**

Change of the margin rate in percentage points.

```dax
Margin Rate Change (pts) = ( [Margin %] - CALCULATE ( [Margin %], SAMEPERIODLASTYEAR ( 'DIM DATES'[Date] ) ) ) * 100
```

- **Needs:** [Margin %]
- **Watch out:** From 20 % to 22 % is +2 points, not +2 %.

## 054 · Volume Effect

**Advanced** · format `#,##0` · result **-14,279**

Revenue change caused by quantities, at article level.

```dax
Volume Effect =
SUMX (
    VALUES ( 'Dim Articles'[CODE A] ),
    VAR Q0 = CALCULATE ( [Units], SAMEPERIODLASTYEAR ( 'DIM DATES'[Date] ) )
    VAR R0 = [Revenue PY]
    RETURN
        IF ( Q0 > 0, ( [Units] - Q0 ) * DIVIDE ( R0, Q0 ) )
)
```

- **Needs:** [Units], [Revenue PY]
- **Watch out:** Computed on totals, it absorbs the mix effect.

## 055 · Price and Mix Effect

**Advanced** · format `#,##0` · result **558,665**

Remaining change after the volume effect.

```dax
Price and Mix Effect = [Revenue] - [Revenue PY] - [Volume Effect]
```

- **Needs:** [Revenue], [Revenue PY], [Volume Effect]
- **Watch out:** New articles have no prior price: they land here. Say so.

## 056 · Markup %

**Beginner** · format `0.0%` · result **31.0%**

Margin on cost, not on revenue.

```dax
Markup % = DIVIDE ( [Gross Margin], [Cost] )
```

- **Needs:** [Gross Margin], [Cost]
- **Watch out:** Often confused with the margin rate.

## 057 · Target 5% Growth

**Beginner** · format `#,##0` · result **15,388,397**

Illustrative target: last year plus 5 %.

```dax
Target 5% Growth = [Revenue PY] * 1.05
```

- **Needs:** [Revenue PY]
- **Watch out:** A real target belongs in a table, not in the code.

## 058 · Achievement %

**Beginner** · format `0.0%` · result **98.8%**

Revenue against that target.

```dax
Achievement % = DIVIDE ( [Revenue], [Target 5% Growth] )
```

- **Needs:** [Revenue], [Target 5% Growth]
- **Watch out:** Compare with a target prorated to date during the year.
