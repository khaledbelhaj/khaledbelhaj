# Quality report · 27 December 2026

[Library](../README.md) · [Français](quality-report.fr.md)

Two separate reviews were run before publication. Both were done by the same AI assistant that helped build the library, with scripts and recomputed values. **No outside expert has reviewed it yet.**

## Review 1: technical

| Check | Method | Result |
|---|---|---|
| Prompt structure | `scripts/validate.mjs` | 514 prompts, unique IDs, no missing field in either language |
| Variables | Same script | All defined, all used, same variables in French and English |
| Near duplicates | Text similarity on title, objective, steps and output | Closest pair at 0.50 for a limit of 0.72. Ten prompts were replaced by new use cases |
| Links | `scripts/check-links.mjs` | No broken local link or anchor |
| Site features | `scripts/test-site.mjs`, Chromium | Search, six filters, copy, exports, Playground, Builder, 16 sections, favourites, history, shortcuts: pass |
| Layout | 1360, 820 and 390 px, two themes | No horizontal overflow |
| Accessibility | Automatic: contrast, names, target size, headings, duplicate IDs | Pass at WCAG AA contrast |
| Privacy | Every request recorded during the tests | No external request |
| Safety | Text with HTML entered in the Playground | Displayed as text, not executed |

## Review 2: content

| Check | Method | Result |
|---|---|---|
| Excel formulas | 51 French and English pairs compared function by function | Same formula in both languages |
| Recent Excel functions | Function table with first version | Every function after Excel 2016 has an option for 2016 |
| SQL examples | Executed with DuckDB on the datasets | Pass |
| M code | Microsoft's `powerquery-parser` | 11 snippets, no syntax error |
| DAX examples | Read line by line | Two ambiguities fixed. **Not executed** |
| Figures in both languages | Automatic comparison | Same values |
| Figures from the datasets | Recomputed with Python | Four examples corrected |
| AI tool limits | Official pages opened on 27 December 2026 | Source given for each tool |
| Claims | Search for promises of certainty | One title reworded |
| Business domains | Reading of sensitive categories | Anonymised data, no judgement on a named person, human decision |

## Not tested

| Item | Why | What to do |
|---|---|---|
| Prompts run in ChatGPT, Claude, Gemini and Copilot | No access to these accounts, and answers change from day to day | Use the check on each card. Start with the [three worked examples](../examples/README.md) |
| DAX in Power BI Desktop | No Windows computer in the build environment | Run the measure on [Sales.xlsx](../datasets/Sales.xlsx) |
| Excel formulas in each Excel version | Same reason | Test the formula in the reader's version |
| Agents in Copilot Studio | Needs a licensed tenant | Run the test scenarios on each agent card |
| Screen reader, Safari and Firefox | Automatic checks in Chromium only | Test by hand |
| English and French style | Read by sampling, not by a professional translator | Report a mistake in an issue |

## Similar subjects

Some subjects appear in two categories on purpose: budget consolidation in Excel and in Power BI, supplier offers in an Excel sheet and in a purchasing file. The task, the method and the output differ. They count as two prompts.
