![Prompt Engineering](../images/covers/02-Prompt-Engineering.svg)

**English** · [Français](README.fr.md) · [Library](../README.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/library?cat=02-Prompt-Engineering)

# Prompt Engineering

The "prompts that improve other prompts" series: diagnose, clarify, test, compare.

**Contents** · [Beginner (3)](#beginner) · [Intermediate (12)](#intermediate) · [Expert (5)](#expert) · [Usage example](#usage-example) · [Expected results](#expected-results) · [Common mistakes](#common-mistakes) · [Khaled Belhaj's advice](#khaled-belhajs-advice) · [Complementary categories](#complementary-categories)

## Beginner

| ID | Prompt | Tools | Time |
|---|---|---|---|
| [GR-ENG-001](prompts/GR-ENG-001.md) | **Improve an existing prompt**<br>Rewrite a prompt for a more precise result without changing the intent. | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 | 5 min |
| [GR-ENG-002](prompts/GR-ENG-002.md) | **Find what is missing in a prompt**<br>Get the list of questions to settle before running a prompt. | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 | 4 min |
| [GR-ENG-003](prompts/GR-ENG-003.md) | **Clarify the hidden goal of a request**<br>Move from what is asked to what is truly useful. | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 | 5 min |

## Intermediate

| ID | Prompt | Tools | Time |
|---|---|---|---|
| [GR-ENG-004](prompts/GR-ENG-004.md) | **Detect ambiguities in a prompt**<br>Spot words that can be understood in several ways. | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 | 5 min |
| [GR-ENG-005](prompts/GR-ENG-005.md) | **Reduce the hallucination risk of a prompt**<br>Add guardrails so that AI says "I do not know". | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 | 6 min |
| [GR-ENG-006](prompts/GR-ENG-006.md) | **Check the sources quoted by an AI**<br>Verify that each source exists, says so and has authority. | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 | 7 min |
| [GR-ENG-007](prompts/GR-ENG-007.md) | **Compare several AI answers to the same prompt**<br>Choose or combine answers with explicit criteria. | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 | 7 min |
| [GR-ENG-008](prompts/GR-ENG-008.md) | **Build an evaluation grid for answers**<br>Have observable criteria to judge an AI answer. | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 | 7 min |
| [GR-ENG-009](prompts/GR-ENG-009.md) | **Adapt a prompt to different AI tools**<br>Adjust a prompt to the tool really used: files, web, application, limits. | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 | 7 min |
| [GR-ENG-010](prompts/GR-ENG-010.md) | **Shorten an overlong prompt**<br>Cut a prompt's length while keeping everything that changes the answer. | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 | 6 min |
| [GR-ENG-011](prompts/GR-ENG-011.md) | **Add good examples to a prompt**<br>Choose examples that show the rule, edge cases included. | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 | 6 min |
| [GR-ENG-014](prompts/GR-ENG-014.md) | **Turn a prompt into a reusable template**<br>Replace variable elements with documented fields. | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 | 6 min |
| [GR-ENG-016](prompts/GR-ENG-016.md) | **Choose the right output format**<br>Get an answer directly usable in the next tool. | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 | 5 min |
| [GR-ENG-018](prompts/GR-ENG-018.md) | **Diagnose a poor AI answer**<br>Understand why the answer disappoints and what to change. | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 | 6 min |
| [GR-ENG-020](prompts/GR-ENG-020.md) | **Document a prompt for a team**<br>Create a prompt's card so that others use it properly. | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 | 6 min |

## Expert

| ID | Prompt | Tools | Time |
|---|---|---|---|
| [GR-ENG-012](prompts/GR-ENG-012.md) | **Split a complex task into a prompt chain**<br>Replace one giant prompt with controllable steps. | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 | 9 min |
| [GR-ENG-013](prompts/GR-ENG-013.md) | **Test a prompt's stability**<br>Know whether a prompt gives reliable results from run to run. | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 | 9 min |
| [GR-ENG-015](prompts/GR-ENG-015.md) | **Protect a prompt against hidden instructions**<br>Limit the effect of instructions slipped into a document or message processed by AI. | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 | 8 min |
| [GR-ENG-017](prompts/GR-ENG-017.md) | **Write lasting system instructions**<br>Write an assistant's permanent instructions without contradictions. | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 | 8 min |
| [GR-ENG-019](prompts/GR-ENG-019.md) | **Have an answer checked in a second pass**<br>Build an independent review prompt that looks for errors. | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 | 8 min |

## Usage example

Open [GR-ENG-001](prompts/GR-ENG-001.md), copy the English prompt, then replace the variables.

**Improve an existing prompt**

- Objective: Rewrite a prompt for a more precise result without changing the intent.
- Result with fictitious data: "Analyse my sales" becomes a request with columns, period, three questions and an expected table.
- Check: Run the old and the new on the same case.

## Expected results

An improved prompt, a list of questions or an evaluation grid.

## Common mistakes

- Lengthening instead of clarifying.
- Changing five things at once.
- Testing on a single case.

## Khaled Belhaj's advice

> Change one thing, then compare on the same case.

## Complementary categories

- [Generative AI](../01-General-AI/README.md) · Read, summarise, compare, decide and write with AI while keeping sources and judgement.
- [AI Agents](../16-AI-Agents/README.md) · Fifteen fully specified agents, then prompts to design, test and monitor your own.
- [Advanced Use Cases](../27-Advanced-Use-Cases/README.md) · Document search, extraction, classification and evaluation at scale.
