# Quality report · 27 December 2026

What was tested, how, and what still needs a person.

## Tested

| Item | Method | Result |
|---|---|---|
| Medivia data | Embedded PBIX tables compared with the published CSV files | 10 tables, no difference |
| Medivia generator | Second run compared byte by byte | 10 identical files |
| DAX library, 100 measures | Executed in Power BI Desktop, filter on 2025 | All run. 98 values match an independent SQL query, 2 checked in a table |
| SQL library, 30 queries | Executed with DuckDB | No error. Results pasted in the pages |
| Power Query, 40 files | Parsed with Microsoft's powerquery-parser | No syntax error |
| Themes, 10 files | Microsoft report theme schema 2.140, WCAG contrast computed | Valid. Text above 13:1, series above 3:1 |
| Mermaid diagrams | Rendered with Mermaid | No error |
| Ten business datasets | Unique grain, 288 rows, planted problem found by SQL | Pass |
| AI router (Tunisia Market) | `evals/run.py` | 15 of 15 |
| Forecast script | Run on synthetic data | Pass |
| Website | Chromium at 1366, 820 and 390 px, two languages, two themes | No overflow, no broken image, no script error |
| Links, JSON, SVG, secrets | `python tools/validate_repo.py` | Pass |

## Not tested

| Item | Why | Who can do it |
|---|---|---|
| Medivia PBIP refreshed from this layout | Needs a second Windows computer | Open it, set `DataFolder`, refresh, expect 12M TND |
| DAX of the ten business domains | Written and hand-checked. Control values come from SQL | Build one report per domain |
| Power Query functions at run time | No M engine outside Power BI and Excel | Run the example in each header |
| Themes on real visuals | Needs Power BI Desktop | Apply each one to Medivia |
| SQL on SQL Server | Only DuckDB was available | Use the conversion table in the library |
| Full Ask AI chain | Needs a model key and an open report | Follow the project page |
| Screen reader | Automated checks only | Test with NVDA |

## Security and privacy review

| Finding | Action |
|---|---|
| Phone numbers in `Commerce/Clients.xlsx` | Column removed |
| `Exemple - société commerciale.pbix` embedded the same column, and its origin was not documented | File removed from the current version |
| Windows user path in Medivia parameters | Replaced with `C:\Medivia\data\` |
| API keys in a local `.env` | Never copied. `.gitignore` blocks the file |
| Company revenue marked "to be verified" | Not published. Page corrected |

**Remaining point.** Both Commerce files are still readable in the Git history. Removing them requires rewriting history, which is the owner's decision.

## Run the checks

```bash
python tools/validate_repo.py
pip install duckdb && python tools/run_sql.py
```

[Back to profile](../README.md)
