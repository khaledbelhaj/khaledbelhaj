# DAX · Advanced DAX

Model: [Medivia Analytics](../../portfolios/medivia-analytics/README.md) (synthetic data). Results are for calendar year **2025**, no other filter.

[DAX library](../README.md) · [`measures.dax`](measures.dax)

## 059 · Revenue % of Total

**Intermediate** · format `0.0%` · result **100.0%**

Share of the grand total for the period.

```dax
Revenue % of Total = DIVIDE ( [Revenue], CALCULATE ( [Revenue], REMOVEFILTERS ( 'DIM Customer' ), REMOVEFILTERS ( 'Dim Articles' ) ) )
```

- **Needs:** [Revenue]
- **Watch out:** REMOVEFILTERS on one table leaves filters on the other.

## 060 · Revenue % of Visible

**Intermediate** · format `0.0%` · result **100.0%**

Share of what the user selected.

```dax
Revenue % of Visible = DIVIDE ( [Revenue], CALCULATE ( [Revenue], ALLSELECTED () ) )
```

- **Needs:** [Revenue]
- **Watch out:** ALLSELECTED inside an iterator gives surprising results. Keep it at the top level.

## 061 · Customer Rank

**Intermediate** · format `0` · result **1 for the largest customer, blank on totals**

Rank by revenue among visible customers.

```dax
Customer Rank =
IF (
    ISINSCOPE ( 'DIM Customer'[Name] ),
    RANKX ( ALLSELECTED ( 'DIM Customer'[Name] ), [Revenue], , DESC, DENSE )
)
```

- **Needs:** [Revenue]
- **Watch out:** Without ISINSCOPE, the total row shows rank 1.

## 062 · Top 10 Customers Revenue

**Intermediate** · format `#,##0` · result **8,879,183**

Revenue of the ten largest customers.

```dax
Top 10 Customers Revenue = CALCULATE ( [Revenue], KEEPFILTERS ( TOPN ( 10, ALLSELECTED ( 'DIM Customer'[ID CLIENTS] ), [Revenue] ) ) )
```

- **Needs:** [Revenue]
- **Watch out:** TOPN may return more than ten rows on ties.

## 063 · Top 10 Share

**Intermediate** · format `0.0%` · result **58.4%**

Concentration indicator.

```dax
Top 10 Share = DIVIDE ( [Top 10 Customers Revenue], CALCULATE ( [Revenue], ALLSELECTED ( 'DIM Customer'[ID CLIENTS] ) ) )
```

- **Needs:** [Top 10 Customers Revenue], [Revenue]
- **Watch out:** The denominator must ignore the row's customer.

## 064 · Pareto Cumulative %

**Advanced** · format `0.0%` · result **29.3% on the second-largest customer**

Running share, largest customers first.

```dax
Pareto Cumulative % =
VAR CurrentRevenue = [Revenue]
VAR AllCustomers = ADDCOLUMNS ( ALLSELECTED ( 'DIM Customer'[Name] ), "@rev", [Revenue] )
RETURN
    DIVIDE (
        SUMX ( FILTER ( AllCustomers, [@rev] >= CurrentRevenue ), [@rev] ),
        SUMX ( AllCustomers, [@rev] )
    )
```

- **Needs:** [Revenue]
- **Watch out:** Quadratic cost: avoid on thousands of rows.

## 065 · Customers for 80%

**Advanced** · format `#,##0` · result **27**

How many customers make 80 % of revenue.

```dax
Customers for 80% =
VAR T = ADDCOLUMNS ( VALUES ( 'DIM Customer'[ID CLIENTS] ), "@rev", [Revenue] )
VAR Total = SUMX ( T, [@rev] )
VAR Ranked = ADDCOLUMNS ( T, "@before", VAR r = [@rev] RETURN SUMX ( FILTER ( T, [@rev] > r ), [@rev] ) )
RETURN
    COUNTROWS ( FILTER ( Ranked, NOT ISBLANK ( [@rev] ) && [@before] < 0.8 * Total ) )
```

- **Needs:** [Revenue]
- **Watch out:** Test the total before the current row, or you miss one customer.

## 066 · Median Customer Revenue

**Intermediate** · format `#,##0` · result **98,259**

Typical customer, not distorted by large accounts.

```dax
Median Customer Revenue = MEDIANX ( VALUES ( 'FACT Value Entry Compta'[ID CLIENTS] ), [Revenue] )
```

- **Needs:** [Revenue]
- **Watch out:** Iterate customers with sales only, otherwise blanks are skipped silently.

## 067 · New Customers

**Advanced** · format `#,##0` · result **4**

First purchase ever falls in the period.

```dax
New Customers =
VAR StartDate = MIN ( 'DIM DATES'[Date] )
VAR EndDate = MAX ( 'DIM DATES'[Date] )
VAR T =
    ADDCOLUMNS ( VALUES ( 'FACT Value Entry Compta'[ID CLIENTS] ), "@first", CALCULATE ( MIN ( 'FACT Value Entry Compta'[Posting Date] ), REMOVEFILTERS ( 'DIM DATES' ) ) )
RETURN
    COUNTROWS ( FILTER ( T, [@first] >= StartDate && [@first] <= EndDate ) )
```

- **Watch out:** The first year of history always looks full of new customers.

## 068 · Lost Customers

**Advanced** · format `#,##0` · result **1**

Bought last year, not this year.

```dax
Lost Customers =
VAR PriorSet = CALCULATETABLE ( VALUES ( 'FACT Value Entry Compta'[ID CLIENTS] ), SAMEPERIODLASTYEAR ( 'DIM DATES'[Date] ) )
RETURN
    COUNTROWS ( EXCEPT ( PriorSet, VALUES ( 'FACT Value Entry Compta'[ID CLIENTS] ) ) ) + 0
```

- **Watch out:** Column order and lineage must match in both sets.

## 069 · Retained Customers

**Advanced** · format `#,##0` · result **65**

Bought in both periods.

```dax
Retained Customers =
COUNTROWS (
    INTERSECT ( VALUES ( 'FACT Value Entry Compta'[ID CLIENTS] ), CALCULATETABLE ( VALUES ( 'FACT Value Entry Compta'[ID CLIENTS] ), SAMEPERIODLASTYEAR ( 'DIM DATES'[Date] ) ) )
)
```

- **Watch out:** Retained + Lost must equal last year's customers.

## 070 · Cross-buyers

**Advanced** · format `#,##0` · result **69**

Customers who bought from all five product lines.

```dax
Cross-buyers =
COUNTROWS (
    FILTER (
        VALUES ( 'FACT Value Entry Compta'[ID CLIENTS] ),
        CALCULATE ( DISTINCTCOUNT ( 'Dim Articles'[Code Grande Famille] ), CROSSFILTER ( 'FACT Value Entry Compta'[Item No_], 'Dim Articles'[CODE A], BOTH ) ) = 5
    )
)
```

- **Watch out:** Enable the bidirectional filter in the measure, not in the model.

## 071 · Revenue What-if +3% Price

**Intermediate** · format `#,##0` · result **15,656,002**

Price simulation at constant volume.

```dax
Revenue What-if +3% Price = [Revenue] * 1.03
```

- **Needs:** [Revenue]
- **Watch out:** Assumes no volume reaction. State it next to the number.

## 072 · Active Filters Label

**Advanced** · format `text` · result **`All segments`**

Print the selected segments in a title.

```dax
Active Filters Label =
IF (
    ISFILTERED ( 'DIM Customer'[GROUPE CLIENT] ),
    "Segments: " & CONCATENATEX ( VALUES ( 'DIM Customer'[GROUPE CLIENT] ), 'DIM Customer'[GROUPE CLIENT], ", ", 'DIM Customer'[GROUPE CLIENT] ),
    "All segments"
)
```

- **Watch out:** Cross-filtering from another visual does not count as ISFILTERED.

## 073 · Status Colour

**Intermediate** · format `text` · result **`#1E8E5A`**

Return a colour for conditional formatting.

```dax
Status Colour =
SWITCH (
    TRUE (),
    ISBLANK ( [Revenue YoY %] ), "#7A8699",
    [Revenue YoY %] >= 0.02, "#1E8E5A",
    [Revenue YoY %] >= -0.02, "#D4AF37",
    "#C0392B"
)
```

- **Needs:** [Revenue YoY %]
- **Watch out:** Never rely on colour alone. Add an arrow or a label.

## 074 · KPI Sentence

**Advanced** · format `text` · result **`Revenue 15.2 M TND, +3.7% vs prior year`**

A readable summary for the page header.

```dax
KPI Sentence =
"Revenue " & FORMAT ( [Revenue] / 1000000, "0.0", "en-US" ) & " M TND, "
    & FORMAT ( [Revenue YoY %], "+0.0%;-0.0%", "en-US" ) & " vs prior year"
```

- **Needs:** [Revenue], [Revenue YoY %]
- **Watch out:** FORMAT returns text: never use it in a calculation.

## 075 · Months Growing

**Advanced** · format `#,##0` · result **9**

Number of months above the same month last year.

```dax
Months Growing = COUNTROWS ( FILTER ( VALUES ( 'DIM DATES'[Année-Mois] ), [Revenue] > [Revenue PY] ) )
```

- **Needs:** [Revenue], [Revenue PY]
- **Watch out:** Exclude the current, incomplete month.
