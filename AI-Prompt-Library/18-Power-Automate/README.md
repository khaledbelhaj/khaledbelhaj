![Power Automate](../images/covers/18-Power-Automate.svg)

**English** · [Français](README.fr.md) · [Library](../README.md) · [Open in AI Prompt Studio](https://khaledbelhaj.github.io/khaledbelhaj/AI-Prompt-Library/#/library?cat=18-Power-Automate)

# Power Automate

Design reliable flows: approvals, files, alerts, errors and maintenance.

**Contents** · [Beginner (1)](#beginner) · [Intermediate (6)](#intermediate) · [Expert (3)](#expert) · [Usage example](#usage-example) · [Expected results](#expected-results) · [Common mistakes](#common-mistakes) · [Khaled Belhaj's advice](#khaled-belhajs-advice) · [Complementary categories](#complementary-categories)

## Beginner

| ID | Prompt | Tools | Time |
|---|---|---|---|
| [GR-PAU-001](prompts/GR-PAU-001.md) | **Describe a Power Automate flow before building it**<br>Turn a task into a clear flow: trigger, steps, errors. | ChatGPT, Claude, Microsoft Copilot, Copilot Studio | 6 min |

## Intermediate

| ID | Prompt | Tools | Time |
|---|---|---|---|
| [GR-PAU-002](prompts/GR-PAU-002.md) | **Build an approval flow**<br>Design an approval with thresholds, reminders and absent approver. | ChatGPT, Claude, Microsoft Copilot, Copilot Studio | 8 min |
| [GR-PAU-003](prompts/GR-PAU-003.md) | **Process files dropped in a folder**<br>Check, rename and file documents without losing any. | ChatGPT, Claude, Microsoft Copilot, Copilot Studio | 8 min |
| [GR-PAU-004](prompts/GR-PAU-004.md) | **Write Power Automate expressions**<br>Get an accurate expression handling blanks and time zone. | ChatGPT, Claude, Microsoft Copilot, Copilot Studio | 7 min |
| [GR-PAU-005](prompts/GR-PAU-005.md) | **Send useful alerts from data**<br>Warn the right person once, with the action to take. | ChatGPT, Claude, Microsoft Copilot, Copilot Studio | 7 min |
| [GR-PAU-008](prompts/GR-PAU-008.md) | **Audit a team's flows**<br>Spot orphaned, risky or failing flows. | ChatGPT, Claude, Microsoft Copilot, Copilot Studio | 7 min |
| [GR-PAU-010](prompts/GR-PAU-010.md) | **Document a flow for maintenance**<br>Let another person take over a flow without its author. | ChatGPT, Claude, Microsoft Copilot, Copilot Studio | 7 min |

## Expert

| ID | Prompt | Tools | Time |
|---|---|---|---|
| [GR-PAU-006](prompts/GR-PAU-006.md) | **Handle a flow's errors and retries**<br>Avoid silent failures and duplicates after a retry. | ChatGPT, Claude, Microsoft Copilot, Copilot Studio | 9 min |
| [GR-PAU-007](prompts/GR-PAU-007.md) | **Speed up a slow flow**<br>Cut a flow's duration without changing its result. | ChatGPT, Claude, Microsoft Copilot, Copilot Studio | 9 min |
| [GR-PAU-009](prompts/GR-PAU-009.md) | **Add AI to a flow with control**<br>Use AI to extract or classify, with a check before writing. | ChatGPT, Claude, Microsoft Copilot, Copilot Studio | 10 min |

## Usage example

Open [GR-PAU-005](prompts/GR-PAU-005.md), copy the English prompt, then replace the variables.

**Send useful alerts from data**

- Objective: Warn the right person once, with the action to take.
- Result with fictitious data: "I042 stock at 0 since yesterday. Supplier lead time: see sheet. Order today?"
- Check: A situation lasting ten days produces one alert, not ten.

## Expected results

A flow described step by step with error cases and tests.

## Common mistakes

- Forgetting the absent approver.
- Creating duplicates on retry.
- Alerting everyone.

## Khaled Belhaj's advice

> Write first what stops the flow.

## Complementary categories

- [Excel Automation](../17-Automation/README.md) · Remove repetitive tasks with Power Query, macros or Office Scripts without losing control.
- [AI Agents](../16-AI-Agents/README.md) · Fifteen fully specified agents, then prompts to design, test and monitor your own.
- [Microsoft Copilot](../15-Microsoft-Copilot/README.md) · Requests suited to Copilot in Word, Outlook, Teams, Excel, Power BI and Copilot Studio.
