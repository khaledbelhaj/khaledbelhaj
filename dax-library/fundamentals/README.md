# DAX · Fundamentals

Model: [Medivia Analytics](../../portfolios/medivia-analytics/README.md) (synthetic data). Results are for calendar year **2025**, no other filter.

[DAX library](../README.md) · [`measures.dax`](measures.dax)

## 001 · Revenue

**Beginner** · format `#,##0` · result **15,200,002**

Net revenue, credit notes included.

```dax
Revenue = SUM ( 'FACT Value Entry Compta'[Sales Amount (Actual)] )
```

- **Watch out:** Summing in a calculated column instead of a measure freezes the filter context.

## 002 · Cost

**Beginner** · format `#,##0` · result **11,605,797**

Cost of goods sold as a positive number.

```dax
Cost = - SUM ( 'FACT Value Entry Compta'[Cost Amount (Actual)] )
```

- **Watch out:** The ERP stores cost as negative. Fix the sign once, here.

## 003 · Units

**Beginner** · format `#,##0` · result **2,645,273**

Units sold.

```dax
Units = - SUM ( 'FACT Value Entry Compta'[Invoiced Quantity] )
```

- **Watch out:** Outbound stock is negative in the source.

## 004 · Gross Margin

**Beginner** · format `#,##0` · result **3,594,205**

Revenue minus cost.

```dax
Gross Margin = [Revenue] - [Cost]
```

- **Needs:** [Revenue], [Cost]
- **Watch out:** Adding a positive cost doubles it instead of subtracting it.

## 005 · Margin %

**Beginner** · format `0.0%` · result **23.6%**

Margin as a share of revenue.

```dax
Margin % = DIVIDE ( [Gross Margin], [Revenue] )
```

- **Needs:** [Gross Margin], [Revenue]
- **Watch out:** Averaging line rates gives every line the same weight.

## 006 · Sales Lines

**Beginner** · format `#,##0` · result **25,413**

Number of fact rows in context.

```dax
Sales Lines = COUNTROWS ( 'FACT Value Entry Compta' )
```

- **Watch out:** COUNT on a column ignores blanks; COUNTROWS does not.

## 007 · Invoices

**Beginner** · format `#,##0` · result **3,655**

Distinct sales invoices, credit notes excluded.

```dax
Invoices = CALCULATE ( DISTINCTCOUNT ( 'FACT Value Entry Compta'[Document No_] ), KEEPFILTERS ( LEFT ( 'FACT Value Entry Compta'[Document No_], 2 ) = "FV" ) )
```

- **Watch out:** Without KEEPFILTERS, a user filter on the document is overwritten.

## 008 · Active Customers

**Beginner** · format `#,##0` · result **69**

Customers with at least one sale.

```dax
Active Customers = DISTINCTCOUNT ( 'FACT Value Entry Compta'[ID CLIENTS] )
```

- **Watch out:** Counting the dimension returns all customers, active or not.

## 009 · Average Invoice

**Beginner** · format `#,##0.00` · result **4,164.36**

Average value of a sales invoice.

```dax
Average Invoice = DIVIDE ( CALCULATE ( [Revenue], KEEPFILTERS ( LEFT ( 'FACT Value Entry Compta'[Document No_], 2 ) = "FV" ) ), [Invoices] )
```

- **Needs:** [Revenue], [Invoices]
- **Watch out:** AVERAGE of the amount column is the average line.

## 010 · Lines per Invoice

**Beginner** · format `#,##0.00` · result **6.94**

Average number of lines on an invoice.

```dax
Lines per Invoice = DIVIDE ( CALCULATE ( [Sales Lines], KEEPFILTERS ( LEFT ( 'FACT Value Entry Compta'[Document No_], 2 ) = "FV" ) ), [Invoices] )
```

- **Needs:** [Sales Lines], [Invoices]
- **Watch out:** Numerator and denominator must share the same document filter.

## 011 · Average Selling Price

**Beginner** · format `#,##0.00` · result **5.75**

Revenue per unit.

```dax
Average Selling Price = DIVIDE ( [Revenue], [Units] )
```

- **Needs:** [Revenue], [Units]
- **Watch out:** A price change can be a mix change. Read it per article.

## 012 · Credit Notes

**Beginner** · format `#,##0` · result **-20,734**

Value of credit notes, negative by design.

```dax
Credit Notes = CALCULATE ( [Revenue], KEEPFILTERS ( LEFT ( 'FACT Value Entry Compta'[Document No_], 2 ) = "AV" ) )
```

- **Needs:** [Revenue]
- **Watch out:** Do not subtract them again: they already reduce Revenue.

## 013 · Credit Note Rate

**Beginner** · format `0.00%` · result **0.14%**

Credit notes as a share of invoiced revenue.

```dax
Credit Note Rate = DIVIDE ( - [Credit Notes], [Revenue] - [Credit Notes] )
```

- **Needs:** [Credit Notes], [Revenue]
- **Watch out:** Use gross invoices, not net revenue, as the denominator.

## 014 · Revenue per Customer

**Beginner** · format `#,##0` · result **220,290**

Average revenue per active customer.

```dax
Revenue per Customer = DIVIDE ( [Revenue], [Active Customers] )
```

- **Needs:** [Revenue], [Active Customers]
- **Watch out:** The mean hides concentration. Show the median too.

## 015 · Articles Sold

**Beginner** · format `#,##0` · result **101**

Distinct articles sold.

```dax
Articles Sold = DISTINCTCOUNT ( 'FACT Value Entry Compta'[Item No_] )
```

- **Watch out:** This is not the catalogue size.

## 016 · Revenue Hospitals

**Beginner** · format `#,##0` · result **1,911,614**

Revenue for one segment, whatever the user selects.

```dax
Revenue Hospitals = CALCULATE ( [Revenue], 'DIM Customer'[GROUPE CLIENT] = "HOPITAUX" )
```

- **Needs:** [Revenue]
- **Watch out:** A boolean filter replaces the user's segment selection. That is the point here.

## 017 · Revenue Pharmacies Kept

**Intermediate** · format `#,##0` · result **4,493,760**

Pharmacy revenue that still respects the segment slicer.

```dax
Revenue Pharmacies Kept = CALCULATE ( [Revenue], KEEPFILTERS ( 'DIM Customer'[GROUPE CLIENT] = "OFFICINES" ) )
```

- **Needs:** [Revenue]
- **Watch out:** Returns blank when the slicer shows another segment. Expected behaviour.

## 018 · Revenue or Zero

**Intermediate** · format `#,##0` · result **15,200,002**

Show 0 instead of blank, only for active months.

```dax
Revenue or Zero = IF ( MIN ( 'DIM DATES'[Date] ) <= CALCULATE ( MAX ( 'FACT Value Entry Compta'[Posting Date] ), REMOVEFILTERS () ), [Revenue] + 0 )
```

- **Needs:** [Revenue]
- **Watch out:** Adding 0 everywhere forces every combination to appear in a matrix.
