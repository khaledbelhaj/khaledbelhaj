# DAX · Business KPIs

Model: [Medivia Analytics](../../portfolios/medivia-analytics/README.md) (synthetic data). Results are for calendar year **2025**, no other filter.

[DAX library](../README.md) · [`measures.dax`](measures.dax)

## 086 · Purchase Frequency

**Beginner** · format `0.0` · result **53.0**

Invoices per active customer.

```dax
Purchase Frequency = DIVIDE ( [Invoices], [Active Customers] )
```

- **Needs:** [Invoices], [Active Customers]
- **Watch out:** Compare only periods of equal length.

## 087 · Retention %

**Intermediate** · format `0.0%` · result **98.5%**

Share of last year's customers who came back.

```dax
Retention % = DIVIDE ( [Retained Customers], [Retained Customers] + [Lost Customers] )
```

- **Needs:** [Retained Customers], [Lost Customers]
- **Watch out:** Customer count retention hides value retention.

## 088 · Stock Units

**Beginner** · format `#,##0` · result **533,680**

Stock on hand, independent of the date slicer.

```dax
Stock Units = CALCULATE ( SUM ( 'FACT STOCK'[Remaining Quantity] ), REMOVEFILTERS ( 'DIM DATES' ) )
```

- **Watch out:** It is a snapshot: do not plot it by month.

## 089 · Dormant Stock Units

**Advanced** · format `#,##0` · result **42,898**

Stock of articles without movement for six months.

```dax
Dormant Stock Units =
VAR RefDate = [Last Sale Date]
RETURN
    SUMX (
        VALUES ( 'Dim Articles'[CODE A] ),
        VAR LastMove = CALCULATE ( MAX ( 'FACT STOCK'[Posting Date] ), REMOVEFILTERS ( 'DIM DATES' ) )
        RETURN
            IF ( NOT ISBLANK ( LastMove ) && DATEDIFF ( LastMove, RefDate, MONTH ) >= 6, [Stock Units] )
    )
```

- **Needs:** [Last Sale Date], [Stock Units]
- **Watch out:** DATEDIFF counts month boundaries, not full months.

## 090 · Dormant Stock %

**Intermediate** · format `0.0%` · result **8.0%**

Weight of dormant stock.

```dax
Dormant Stock % = DIVIDE ( [Dormant Stock Units], [Stock Units] )
```

- **Needs:** [Dormant Stock Units], [Stock Units]
- **Watch out:** Units mix cheap and expensive items. Value it when cost is known.

## 091 · Articles without Sales

**Intermediate** · format `#,##0` · result **3**

Catalogue articles not sold in the period.

```dax
Articles without Sales = COUNTROWS ( EXCEPT ( VALUES ( 'Dim Articles'[CODE A] ), VALUES ( 'FACT Value Entry Compta'[Item No_] ) ) ) + 0
```

- **Watch out:** EXCEPT compares values: both columns must have the same type.

## 092 · Catalogue Coverage

**Beginner** · format `0.0%` · result **97.1%**

Share of the catalogue that sold.

```dax
Catalogue Coverage = DIVIDE ( [Articles Sold], COUNTROWS ( 'Dim Articles' ) )
```

- **Needs:** [Articles Sold]
- **Watch out:** Seasonal articles need a full-year view.

## 093 · Export Share

**Beginner** · format `0.0%` · result **6.0%**

Weight of export customers.

```dax
Export Share = DIVIDE ( CALCULATE ( [Revenue], KEEPFILTERS ( 'DIM Customer'[GROUPE CLIENT] = "EXPORT" ) ), [Revenue] )
```

- **Needs:** [Revenue]
- **Watch out:** Currency effects are not isolated here.

## 094 · Unclassified Revenue %

**Intermediate** · format `0.00%` · result **0.21%**

Data quality: revenue of customers without a segment.

```dax
Unclassified Revenue % = DIVIDE ( CALCULATE ( [Revenue], KEEPFILTERS ( 'DIM Customer'[GROUPE CLIENT] = "A DETERMINER" ) ), [Revenue] )
```

- **Needs:** [Revenue]
- **Watch out:** Track it. Do not hide it with a report filter.

## 095 · Inactive over 3 Months

**Advanced** · format `#,##0` · result **9**

Customers without a purchase for more than three months.

```dax
Inactive over 3 Months =
VAR RefDate = [Last Sale Date]
RETURN
    COUNTROWS (
        FILTER (
            VALUES ( 'DIM Customer'[ID CLIENTS] ),
            VAR LastBuy = CALCULATE ( MAX ( 'FACT Value Entry Compta'[Posting Date] ), REMOVEFILTERS ( 'DIM DATES' ) )
            RETURN NOT ISBLANK ( LastBuy ) && DATEDIFF ( LastBuy, RefDate, DAY ) > 90
        )
    ) + 0
```

- **Needs:** [Last Sale Date]
- **Watch out:** Set the threshold per segment: hospitals and pharmacies buy at different rhythms.

## 096 · Growth Contribution

**Advanced** · format `0.00` · result **3.71**

Points of total growth explained by the row.

```dax
Growth Contribution = DIVIDE ( [Revenue YoY], CALCULATE ( [Revenue PY Comparable], REMOVEFILTERS ( 'DIM Customer' ), REMOVEFILTERS ( 'Dim Articles' ) ) ) * 100
```

- **Needs:** [Revenue YoY], [Revenue PY Comparable]
- **Watch out:** Contributions add up. Growth rates do not.

## 097 · Margin per Invoice

**Beginner** · format `#,##0.00` · result **983.37**

Average margin of an invoice.

```dax
Margin per Invoice = DIVIDE ( [Gross Margin], [Invoices] )
```

- **Needs:** [Gross Margin], [Invoices]
- **Watch out:** Credit notes reduce the numerator, not the count.

## 098 · Low-margin Revenue %

**Advanced** · format `0.0%` · result **9.9%**

Revenue share of articles below a 15 % margin.

```dax
Low-margin Revenue % =
DIVIDE (
    SUMX ( FILTER ( VALUES ( 'Dim Articles'[CODE A] ), NOT ISBLANK ( [Revenue] ) && [Margin %] < 0.15 ), [Revenue] ),
    [Revenue]
)
```

- **Needs:** [Revenue], [Margin %]
- **Watch out:** BLANK < 0.15 is true in DAX. Test for blank first.

## 099 · Hospital Margin Gap (pts)

**Intermediate** · format `0.00` · result **-5.24**

Hospital margin rate against the company average.

```dax
Hospital Margin Gap (pts) = ( CALCULATE ( [Margin %], 'DIM Customer'[GROUPE CLIENT] = "HOPITAUX" ) - CALCULATE ( [Margin %], REMOVEFILTERS ( 'DIM Customer' ) ) ) * 100
```

- **Needs:** [Margin %]
- **Watch out:** A lower rate can come from product mix rather than price.

## 100 · Monthly Volatility

**Advanced** · format `0.0%` · result **14.0%**

Standard deviation of monthly revenue over its mean.

```dax
Monthly Volatility =
VAR M = ADDCOLUMNS ( VALUES ( 'DIM DATES'[Année-Mois] ), "@rev", [Revenue] )
RETURN
    DIVIDE ( STDEVX.P ( M, [@rev] ), AVERAGEX ( M, [@rev] ) )
```

- **Needs:** [Revenue]
- **Watch out:** STDEVX.S and STDEVX.P differ on 12 points. Pick one and document it.
