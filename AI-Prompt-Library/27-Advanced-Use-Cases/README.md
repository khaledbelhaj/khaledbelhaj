![Advanced Use Cases](../images/covers/27-Advanced-Use-Cases.svg)

**English** · [Français](README.fr.md) · [Library](../README.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/library?cat=27-Advanced-Use-Cases)

# Advanced Use Cases

Document search, extraction, classification and evaluation at scale.

**Contents** · [Expert (8)](#expert) · [Usage example](#usage-example) · [Expected results](#expected-results) · [Common mistakes](#common-mistakes) · [Khaled Belhaj's advice](#khaled-belhajs-advice) · [Complementary categories](#complementary-categories)

## Expert

| ID | Prompt | Tools | Time |
|---|---|---|---|
| [GR-ADV-001](prompts/GR-ADV-001.md) | **Build a question-answering base over documents**<br>Design an assistant answering from documents, with citations. | ChatGPT, Claude, Gemini | 12 min |
| [GR-ADV-002](prompts/GR-ADV-002.md) | **Extract structured data from invoices**<br>Get reliable fields from varied documents with arithmetic checks. | ChatGPT, Claude, Gemini | 10 min |
| [GR-ADV-003](prompts/GR-ADV-003.md) | **Classify support tickets at scale**<br>Assign category and priority with measured quality. | ChatGPT, Claude, Gemini | 10 min |
| [GR-ADV-004](prompts/GR-ADV-004.md) | **Design a simple, explainable predictive model**<br>Predict a business outcome with a model its users understand. | ChatGPT, Claude, Gemini | 12 min |
| [GR-ADV-005](prompts/GR-ADV-005.md) | **Write a reproducible Python analysis script**<br>Get a readable, checked and rerunnable script. | ChatGPT, Claude, Gemini | 10 min |
| [GR-ADV-006](prompts/GR-ADV-006.md) | **Automate a narrative report and check every figure**<br>Generate a monthly comment where every number comes from a calculation. | ChatGPT, Claude, Gemini | 11 min |
| [GR-ADV-007](prompts/GR-ADV-007.md) | **Evaluate an AI assistant before go-live**<br>Decide on go-live based on written tests. | ChatGPT, Claude, Gemini | 11 min |
| [GR-ADV-008](prompts/GR-ADV-008.md) | **Combine several sources to investigate a gap**<br>Run a quantified investigation across several files. | ChatGPT, Claude, Gemini | 10 min |

## Usage example

Open [GR-ADV-001](prompts/GR-ADV-001.md), copy the English prompt, then replace the variables.

**Build a question-answering base over documents**

- Objective: Design an assistant answering from documents, with citations.
- Result with fictitious data: 140 documents, 31 outdated ones to remove before any indexing.
- Check: The five unanswerable questions get "not found".

## Expected results

A simple architecture, a script or an evaluation protocol.

## Common mistakes

- Scaling before measuring.
- Neglecting unanswerable cases.
- Letting the model calculate.

## Khaled Belhaj's advice

> Test the simplest rule first. Sometimes it is enough.

## Complementary categories

- [Prompt Engineering](../02-Prompt-Engineering/README.md) · The "prompts that improve other prompts" series: diagnose, clarify, test, compare.
- [Data Analysis](../08-Data-Analysis/README.md) · Explore, explain and conclude with method, without over-interpreting.
- [AI Agents](../16-AI-Agents/README.md) · Fifteen fully specified agents, then prompts to design, test and monitor your own.
