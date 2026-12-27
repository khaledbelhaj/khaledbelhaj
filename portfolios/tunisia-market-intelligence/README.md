# Tunisia Market Intelligence

**Power BI, forecasting and a grounded AI assistant on five listed Tunisian companies.**

> **About the figures.** The original project uses quarterly revenue transcribed from activity indicators published through the CMF and the Tunis stock exchange (BVMT). All 90 values are still marked *to be verified* in the source file. **They are therefore not published here**, and neither are the forecasts. The data in this folder is synthetic. Nothing here is investment advice.
>
> *Correction, December 2026: an earlier version of this page described the report figures as fictional. That was inaccurate.*

[Version française](README.fr.md) · [23 DAX measures](docs/measures.md) · [Agent workshop (FR)](../../ai-and-copilot/ai-agents/agent-analyse-dax.md)

## The problem

Quarterly revenue is public, but scattered across PDF files, with gaps and restated comparatives. Two needs follow:

1. compare companies of very different sizes over time;
2. ask a question in plain language and get a figure that can be traced.

## What makes it interesting

**The assistant cannot invent a number without being caught.** It never writes DAX. It chooses among six validated tools, and a guard compares every number in the answer with the rows returned by the model.

```mermaid
flowchart LR
  V[Ask AI visual<br/>TypeScript, D3] -->|question| P[FastAPI /ask]
  P --> S{Scope filter}
  S -- off topic --> X[Refusal in French or Arabic]
  S -- on topic --> R{Router}
  R -- known pattern --> T[6 fixed DAX tools]
  R -- open question --> L[Language model<br/>picks a tool]
  L --> T
  T --> M[(Power BI model<br/>local instance)]
  M --> G{Number guard}
  G -- all numbers found --> A[Answer, chart, DAX trace]
  G -- unknown number --> B[Blocked]
  C[MCP server] --> T
```

| Safeguard | File | What it does |
|---|---|---|
| Scope filter | `backend/scope.py` | Declines questions outside the five companies |
| Router | `backend/router.py` | Answers frequent questions without any AI call |
| Fixed tools | `backend/dax_tools.py` | Validates parameters before inserting them in a DAX template |
| Number guard | `backend/guard.py` | Blocks an answer containing an unsupported number |
| Evaluation | `evals/run.py` | 15 questions in French and Arabic |

**Tested on 27 December 2026:** routing evaluation 15 out of 15, forecasting script on synthetic data. **Not tested in this review:** the full chain with Power BI Desktop, a model provider and the MCP server.

## Pages

| Page | Question | Point of attention |
|---|---|---|
| 01 · Overview | How is panel revenue shared? | Shares depend on the quarters available |
| 02 · Trends | Do companies grow at the same pace? | Base 100 needs a common starting quarter |
| 03 · Forecast 2027 | How reliable is the projection? | Read it with the error on the last four quarters |
| 04 · Ask AI | What does the model say about my question? | French or Arabic, local API |

![Layout of the overview page](../../assets/diagrams/tunisia-market-overview-layout.svg)

## Model

Star schema: `Revenus` (revenue), `Prevision` (forecast) and `Trends` around `Entreprise` (company) and `Calendrier` (date). `MetriquesPrevision` holds one row of forecast quality per company.

| KPI | Definition |
|---|---|
| `CA YoY %` | Growth against the same quarters one year earlier |
| `CAGR 2021-2025` | Compound annual growth. Misleading when a year is incomplete |
| `CA indice base 100` | Revenue relative to the first available quarter |
| `Couverture données %` | Quarters published ÷ quarters expected |
| `MAPE %` | Average absolute error on the last four known quarters |

## Forecasting method

Additive Holt-Winters with a four-quarter season when at least eight points exist, a straight line otherwise. The last four quarters are hidden, predicted, then compared.

**Limits:** no confidence interval, missing quarters are skipped rather than estimated, and one test period says little about the future.

## Run it

```bash
pip install pandas statsmodels
python make_sample.py      # 3 fictional companies, 66 rows
python forecast.py         # forecast and error per company
python evals/run.py        # routing evaluation, no AI call, no key
```

For the full assistant, on Windows: install `backend/requirements.txt`, open your PBIP in Power BI Desktop, copy `.env.example` to `.env`, add your key, then run `uvicorn backend.app:app`. Never commit `.env`.

`build_data.py` and `build_pbip.py` rebuild the tables and the report from your own `data/raw` files.

## Known limits

- The guard checks numbers, not meaning. "A exceeds B" can be false with two correct numbers.
- The API accepts any origin (`allow_origins=["*"]`). Fine on a local machine, to be restricted before any deployment.
- `CAGR 2021-2025` and annual ranks should be hidden when fewer than four quarters are published.
- Google Trends data was never loaded: the related measures return blank.

[Back to profile](../../README.md)
