![Excel Automation](../images/covers/17-Automation.svg)

**English** · [Français](README.fr.md) · [Library](../README.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/library?cat=17-Automation)

# Excel Automation

Remove repetitive tasks with Power Query, macros or Office Scripts without losing control.

**Contents** · [Intermediate (10)](#intermediate) · [Expert (2)](#expert) · [Usage example](#usage-example) · [Expected results](#expected-results) · [Common mistakes](#common-mistakes) · [Khaled Belhaj's advice](#khaled-belhajs-advice) · [Complementary categories](#complementary-categories)

## Intermediate

| ID | Prompt | Tools | Time |
|---|---|---|---|
| [GR-AUT-001](prompts/GR-AUT-001.md) | **Write a safe, commented VBA macro**<br>Automate an Excel task with a macro that warns, checks and stops cleanly. | ChatGPT, Claude, Gemini, Microsoft Copilot | 8 min |
| [GR-AUT-002](prompts/GR-AUT-002.md) | **Debug a VBA macro**<br>Find the cause of a VBA error and fix it without rewriting everything. | ChatGPT, Claude, Gemini, Microsoft Copilot | 6 min |
| [GR-AUT-004](prompts/GR-AUT-004.md) | **Write an Office Script for Excel on the web**<br>Automate a task in Excel on the web, ready to be run by Power Automate. | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot in Excel | 8 min |
| [GR-AUT-005](prompts/GR-AUT-005.md) | **Choose between VBA, Power Query, Office Scripts and Power Automate**<br>Pick the tool that is simplest to maintain for a given task. | ChatGPT, Claude, Gemini, Microsoft Copilot | 7 min |
| [GR-AUT-007](prompts/GR-AUT-007.md) | **Automate report generation per customer**<br>Produce one file per customer from a template without mixing data. | ChatGPT, Claude, Gemini, Microsoft Copilot | 6 min |
| [GR-AUT-008](prompts/GR-AUT-008.md) | **Document and secure existing macros**<br>List a workbook's macros, their role and their dangers. | ChatGPT, Claude, Gemini, Microsoft Copilot | 6 min |
| [GR-AUT-009](prompts/GR-AUT-009.md) | **Map a reporting process to automate**<br>Decide what to automate, simplify or drop in a recurring report. | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 | 8 min |
| [GR-AUT-010](prompts/GR-AUT-010.md) | **Write a Python script to process files**<br>Get a short, safe script that processes a batch of files. | ChatGPT, Claude, Gemini, Microsoft Copilot | 7 min |
| [GR-AUT-011](prompts/GR-AUT-011.md) | **Plan an automated monthly close**<br>Organise tasks, dependencies and checks for a partly automated close. | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 | 6 min |
| [GR-AUT-012](prompts/GR-AUT-012.md) | **Compute the real gain of an automation**<br>Decide whether an automation is worth its cost, upkeep included. | ChatGPT, Claude, Gemini, Microsoft Copilot, Copilot for Microsoft 365 | 6 min |

## Expert

| ID | Prompt | Tools | Time |
|---|---|---|---|
| [GR-AUT-003](prompts/GR-AUT-003.md) | **Modernise a slow macro**<br>Speed up a macro by processing data in memory. | ChatGPT, Claude, Gemini, Microsoft Copilot | 9 min |
| [GR-AUT-006](prompts/GR-AUT-006.md) | **Convert a macro into an Office Script**<br>Move a macro from desktop to web, flagging what cannot move. | ChatGPT, Claude, Gemini, Microsoft Copilot | 9 min |

## Usage example

Open [GR-AUT-001](prompts/GR-AUT-001.md), copy the English prompt, then replace the variables.

**Write a safe, commented VBA macro**

- Objective: Automate an Excel task with a macro that warns, checks and stops cleanly.
- Result with fictitious data: `If MsgBox("Archive " & n & " rows?", vbYesNo) <> vbYes Then Exit Sub` before any write.
- Check: Run step by step (F8) on three rows.

## Expected results

A commented script or a simplified process, with test and rollback.

## Common mistakes

- Automating a useless process.
- Running an unread macro.
- Forgetting who will maintain it.

## Khaled Belhaj's advice

> Simplify first, automate second.

## Complementary categories

- [Excel](../04-Excel/README.md) · Write, fix and secure workbooks, with an Excel 2016 solution whenever a recent function is used.
- [Power Automate](../18-Power-Automate/README.md) · Design reliable flows: approvals, files, alerts, errors and maintenance.
- [AI Agents](../16-AI-Agents/README.md) · Fifteen fully specified agents, then prompts to design, test and monitor your own.
