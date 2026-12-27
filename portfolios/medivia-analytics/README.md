<img src="assets/medivia-logo.svg" alt="Medivia Distribution" width="320">

# Medivia Analytics

**A five-page Power BI report for the executive team of a pharmaceutical distributor.**

> **Synthetic data.** Medivia Distribution does not exist. Customers, products and amounts come from a seeded script in this folder. No figure has any real financial value.

[Version française](README.fr.md) · [Data model](docs/data-model.md) · [155 measures](docs/measures.md) · [Power Query](docs/power-query.md) · [Training workshop (FR)](docs/atelier-mct.md)

![Executive summary page in Power BI Desktop](../../assets/screenshots/medivia/01-summary-top.png)

## The business question

Revenue is up 6.0% year to date. Is that good news?

| Signal, 1 January to 21 October 2026 | Value | Reading |
|---|---:|---|
| Revenue | 12,416,576 TND | **+6.0%** against the same days of 2025 |
| Units sold | 1,963,167 | **−4.0%**: growth comes from price and mix |
| Top 10 customers | 58% of revenue | Concentration to watch |
| Overdue receivables | 807,588 TND | 25.1% of the open balance |
| Stock without movement for 6 months | 42,898 units | 8.0% of stock |

**Answer:** growth depends on prices while volumes fall. The report shows where to look next: five customers explain about half of the losses recorded among declining customers.

## Objectives

- Compare the year to date with three previous years on identical days.
- Identify growing and declining customers.
- Track receivables, delays and bills of exchange.
- Spot stock that no longer moves.

## Pages

| Page | Question it answers |
|---|---|
| Summary | Are we on track, and which segment explains it? |
| Ventes (Sales) | How did revenue and volume change over four years? |
| Détails ventes (Sales details) | Who are the best and weakest customers in each segment? |
| Clients (Customers) | Who owes us money, and who stopped buying? |
| Stock | What do we hold, and what no longer moves? |

## Gallery

Real captures from Power BI Desktop, 27 December 2026.

**Executive summary: six KPIs and performance by segment against three prior years**

![Executive summary: six KPIs and performance by segment against three prior years](../../assets/screenshots/medivia/01-summary-top.png)

**Declining customers and twelve-month trend**

![Declining customers and twelve-month trend](../../assets/screenshots/medivia/02-summary-trend.png)

**Sales: revenue and quantities from N to N-3**

![Sales: revenue and quantities from N to N-3](../../assets/screenshots/medivia/03-sales-history.png)

**Dynamic Top N driven by a field parameter**

![Dynamic Top N driven by a field parameter](../../assets/screenshots/medivia/04-sales-top-n.png)

**Sales details: Top 10 and Flop 10 by segment**

![Sales details: Top 10 and Flop 10 by segment](../../assets/screenshots/medivia/05-sales-details.png)

**Customers: receivables, overdue share and status**

![Customers: receivables, overdue share and status](../../assets/screenshots/medivia/06-customers-receivables.png)

**Customer activity and financial position**

![Customer activity and financial position](../../assets/screenshots/medivia/07-customers-activity.png)

**Stock: last movement and dormant articles**

![Stock: last movement and dormant articles](../../assets/screenshots/medivia/08-stock.png)

## KPI catalogue

| KPI | Definition | Measure |
|---|---|---|
| Revenue YTD | Net sales from 1 January to the last sale | `CA YTD Cmp` |
| Growth | YTD against the same days last year | `Evol CA YTD Cmp %` |
| Gross margin rate | (Revenue − cost) ÷ revenue | `Taux de Marge %` |
| Top 10 share | Revenue of the ten largest customers ÷ total | `Part Top 10 Clients YTD %` |
| Overdue share | Receivables past due ÷ open receivables | `Part Créances Échues %` |
| Longest delay | Days since the oldest unpaid due date | `Retard Max (jours)` |
| Dormant stock | Units of articles without movement for 6 months | `Stock Non Mouvementé (Qté)` |

## Architecture

```mermaid
flowchart LR
  J[gen.js<br/>fixed seed] --> C[/10 CSV files/]
  C --> Q[Power Query<br/>DataFolder parameter]
  Q --> M[Semantic model<br/>5 facts, 6 dimensions]
  M --> D[155 DAX measures]
  D --> R[5 report pages]
```

The project is saved as **PBIP**: model and report are text files, so every change can be reviewed in Git.

## Install

**You need** Power BI Desktop (free, Windows). Node.js only to regenerate the data.

1. Download the repository: **Code → Download ZIP**, then extract it to a short path.
2. Copy `portfolios/medivia-analytics/data` to `C:\Medivia\data`.
3. Open `pbip/Medivia Analytics.pbip`.
4. If you chose another folder: **Transform data → Edit parameters → DataFolder**. End the path with a backslash.
5. Click **Refresh**. The revenue card must show **12M TND** for 2026.

To rebuild the data: `node tools/gen.js`. The ten files come out identical, byte for byte.

## Using the report

- Slicers for date, segment, customer, product line, family and article follow you across pages.
- **Effacer tous les segments** clears every selection.
- On *Ventes*, choose the axis of the ranking: segment, customer, line, family or article.
- Expand a segment in a matrix to reach customers, then products.

## Quality checks performed

| Check | Result |
|---|---|
| Embedded data compared with the generated CSV files | 10 tables, no difference |
| Generator run again | 10 identical files |
| Yearly totals recomputed in SQL | Match |
| 100 library measures executed on this model | 98 values match SQL, 2 checked in a table |

## Known limits

A review of my own work, because a senior consultant should be able to do that.

- **Stock comparison.** The card showing +2,196.8% compares remaining quantities by posting date, not two stock positions. It should be replaced. The [workshop](docs/atelier-mct.md) uses it as an exercise.
- **Top and Flop 10.** A segment with seven customers shows the same names in both charts. The number should adapt.
- **Repeated code.** Twelve ranking measures differ only by segment. A field parameter or calculation group would replace them.
- **Colours.** Inactivity uses yellow for 6 to 12 months and orange for 3 to 6. The order should be reversed.
- **Exposure.** `Encours Client` does not include cheques: the source is missing from the model.
- **AI.** This report contains no AI feature. See [Tunisia Market Intelligence](../tunisia-market-intelligence/README.md) for that.
- **PBIX.** The binary file is not published because it stores a local path. The PBIP version is equivalent. Its refresh from this repository layout has not been tested on another computer.

[Back to profile](../../README.md)
