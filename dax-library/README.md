# DAX library · 100 measures, executed and reconciled

Most DAX collections show code. This one also shows **the answer**, so you can check your work.

- **Executed.** All 100 measures ran in Power BI Desktop on the Medivia model on 27 December 2026.
- **Reconciled.** 98 return a single value. Each was compared with an independent SQL query on the source files. No difference above rounding.
- **Two need a row context** (rank and Pareto). They were checked inside a customer table.

## How to use it

1. Open the [Medivia project](../portfolios/medivia-analytics/README.md#install) in Power BI Desktop.
2. Pick a category. Copy the measures from its `measures.dax`, starting with [Fundamentals](fundamentals/measures.dax): the others depend on it.
3. Add a card, filter the year to 2025 and compare with the result shown.

**Prerequisites:** Power BI Desktop, basic knowledge of filter context.

**Adapting to your model:** replace the table names. `'FACT Value Entry Compta'` is the sales fact, `'DIM DATES'` the date table. Separators may be `;` and `,` in a French configuration.

**Good practice throughout:** base measures first, `DIVIDE` for ratios, variables for repeated expressions, columns rather than tables in filters.

### [Fundamentals](fundamentals/README.md)

| # | Measure | Level | Result 2025 |
|---|---|---|---|
| 001 | Revenue | Beginner | 15,200,002 |
| 002 | Cost | Beginner | 11,605,797 |
| 003 | Units | Beginner | 2,645,273 |
| 004 | Gross Margin | Beginner | 3,594,205 |
| 005 | Margin % | Beginner | 23.6% |
| 006 | Sales Lines | Beginner | 25,413 |
| 007 | Invoices | Beginner | 3,655 |
| 008 | Active Customers | Beginner | 69 |
| 009 | Average Invoice | Beginner | 4,164.36 |
| 010 | Lines per Invoice | Beginner | 6.94 |
| 011 | Average Selling Price | Beginner | 5.75 |
| 012 | Credit Notes | Beginner | -20,734 |
| 013 | Credit Note Rate | Beginner | 0.14% |
| 014 | Revenue per Customer | Beginner | 220,290 |
| 015 | Articles Sold | Beginner | 101 |
| 016 | Revenue Hospitals | Beginner | 1,911,614 |
| 017 | Revenue Pharmacies Kept | Intermediate | 4,493,760 |
| 018 | Revenue or Zero | Intermediate | 15,200,002 |

### [Time intelligence](time-intelligence/README.md)

| # | Measure | Level | Result 2025 |
|---|---|---|---|
| 019 | Last Sale Date | Beginner | 21/10/2026 |
| 020 | Revenue PY | Beginner | 14,655,616 |
| 021 | Revenue PY Comparable | Intermediate | 14,655,616 |
| 022 | Revenue YoY | Beginner | 544,386 |
| 023 | Revenue YoY % | Beginner | 3.7% |
| 024 | Revenue YTD | Beginner | 15,200,002 |
| 025 | Revenue YTD PY | Intermediate | 14,655,616 |
| 026 | Revenue QTD | Beginner | 4,378,412 |
| 027 | Revenue MTD | Beginner | 1,653,795 |
| 028 | Revenue Fiscal YTD June | Intermediate | 7,859,303 |
| 029 | Revenue Previous Month | Intermediate | 1,599,549 |
| 030 | Revenue Previous Quarter | Intermediate | 4,178,421 |
| 031 | Revenue Two Years Ago | Intermediate | 14,319,155 |
| 032 | Revenue Rolling 12M | Intermediate | 15,200,002 |
| 033 | Revenue Rolling 3M Avg | Intermediate | 1,459,471 |
| 034 | Revenue Last 30 Days | Intermediate | 1,454,375 |
| 035 | Revenue Share of Year | Intermediate | 100.0% |
| 036 | Best Month Revenue | Intermediate | 1,653,795 |
| 037 | Best Month Name | Intermediate | `2025-12` |
| 038 | Seasonality Index | Advanced | 1.00 |
| 039 | Days with Sales | Beginner | 317 |
| 040 | Revenue per Selling Day | Intermediate | 47,950 |

### [Financial analysis](financial-analysis/README.md)

| # | Measure | Level | Result 2025 |
|---|---|---|---|
| 041 | Open Receivables | Beginner | 3,215,061 |
| 042 | Overdue Receivables | Intermediate | 807,588 |
| 043 | Overdue % | Beginner | 25.1% |
| 044 | Overdue 31-90 Days | Intermediate | 150,479 |
| 045 | Overdue over 90 Days | Intermediate | 16,468 |
| 046 | Average Days Overdue | Advanced | 26.1 |
| 047 | DSO | Advanced | 73.8 |
| 048 | Open Invoices | Beginner | 586 |
| 049 | Customers Overdue | Intermediate | 44 |
| 050 | Largest Exposure | Intermediate | 620,066 |
| 051 | Exposure Share | Intermediate | 19.3% |
| 052 | Margin PY | Beginner | 3,525,486 |
| 053 | Margin Rate Change (pts) | Intermediate | -0.41 |
| 054 | Volume Effect | Advanced | -14,279 |
| 055 | Price and Mix Effect | Advanced | 558,665 |
| 056 | Markup % | Beginner | 31.0% |
| 057 | Target 5% Growth | Beginner | 15,388,397 |
| 058 | Achievement % | Beginner | 98.8% |

### [Advanced DAX](advanced-dax/README.md)

| # | Measure | Level | Result 2025 |
|---|---|---|---|
| 059 | Revenue % of Total | Intermediate | 100.0% |
| 060 | Revenue % of Visible | Intermediate | 100.0% |
| 061 | Customer Rank | Intermediate | 1 for the largest customer, blank on totals |
| 062 | Top 10 Customers Revenue | Intermediate | 8,879,183 |
| 063 | Top 10 Share | Intermediate | 58.4% |
| 064 | Pareto Cumulative % | Advanced | 29.3% on the second-largest customer |
| 065 | Customers for 80% | Advanced | 27 |
| 066 | Median Customer Revenue | Intermediate | 98,259 |
| 067 | New Customers | Advanced | 4 |
| 068 | Lost Customers | Advanced | 1 |
| 069 | Retained Customers | Advanced | 65 |
| 070 | Cross-buyers | Advanced | 69 |
| 071 | Revenue What-if +3% Price | Intermediate | 15,656,002 |
| 072 | Active Filters Label | Advanced | `All segments` |
| 073 | Status Colour | Intermediate | `#1E8E5A` |
| 074 | KPI Sentence | Advanced | `Revenue 15.2 M TND, +3.7% vs prior year` |
| 075 | Months Growing | Advanced | 9 |

### [Performance patterns](performance/README.md)

| # | Measure | Level | Result 2025 |
|---|---|---|---|
| 076 | Revenue Large Lines | Intermediate | 7,917,752 |
| 077 | Revenue YoY % (variables) | Intermediate | 3.7% |
| 078 | Active Customers (SUMMARIZE) | Advanced | 69 |
| 079 | Customers over 100k | Intermediate | 34 |
| 080 | Weighted Cost | Intermediate | 11,605,797 |
| 081 | Revenue Two Segments | Intermediate | 3,074,493 |
| 082 | Revenue by TREATAS | Advanced | 7,431,744 |
| 083 | Stock Cover Guarded | Intermediate | 2.4 |
| 084 | Order Lines Ratio | Intermediate | 14.9% |
| 085 | Average Monthly Revenue | Intermediate | 1,266,667 |

### [Business KPIs](business-kpis/README.md)

| # | Measure | Level | Result 2025 |
|---|---|---|---|
| 086 | Purchase Frequency | Beginner | 53.0 |
| 087 | Retention % | Intermediate | 98.5% |
| 088 | Stock Units | Beginner | 533,680 |
| 089 | Dormant Stock Units | Advanced | 42,898 |
| 090 | Dormant Stock % | Intermediate | 8.0% |
| 091 | Articles without Sales | Intermediate | 3 |
| 092 | Catalogue Coverage | Beginner | 97.1% |
| 093 | Export Share | Beginner | 6.0% |
| 094 | Unclassified Revenue % | Intermediate | 0.21% |
| 095 | Inactive over 3 Months | Advanced | 9 |
| 096 | Growth Contribution | Advanced | 3.71 |
| 097 | Margin per Invoice | Beginner | 983.37 |
| 098 | Low-margin Revenue % | Advanced | 9.9% |
| 099 | Hospital Margin Gap (pts) | Intermediate | -5.24 |
| 100 | Monthly Volatility | Advanced | 14.0% |

[Back to profile](../README.md)
