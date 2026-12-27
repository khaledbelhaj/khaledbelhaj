# What each AI tool accepts

[Library](../README.md) · [Français](tools.fr.md)

Checked on the official pages on 27 December 2026. These limits change often. Open the source before you decide.

<!-- auto:tools -->
| Tool | Strength | Data accepted | Limit to know | Source |
|---|---|---|---|---|
| **ChatGPT** | File analysis with a Python environment. | Excel, CSV, PDF, JSON. Up to 10 files per conversation, 512 MB per file, about 50 MB for a spreadsheet. | The computing environment has no outbound network access. | [Official page](https://help.openai.com/en/articles/8437071-data-analysis-with-chatgpt) |
| **Claude** | Long documents, and creation of Excel, PowerPoint, Word and PDF files. | Up to 20 files per chat. An Excel file requires code execution and file creation to be enabled. | 30 MB per file in the file creation environment. | [Official page](https://support.claude.com/en/articles/8241126-upload-files-to-claude) |
| **Gemini** | Files, images and videos in one request. | Up to 10 files per prompt, 100 MB each, 2 GB for a video. | In an organisation, Drive access depends on the administrator. | [Official page](https://support.google.com/gemini/answer/14903178) |
| **Microsoft Copilot** | General questions, writing, web search. | Content you paste, open or attach. | Without a Microsoft 365 Copilot licence, no access to organisational data. | [Official page](https://support.microsoft.com/en-us/microsoft-365-copilot/what-s-the-difference-between-microsoft-copilot-free-and-copilot-in-microsoft-365) |
| **Copilot for Microsoft 365** | Your e-mails, meetings and files, within your permissions. | Work data connected through Microsoft Graph, plus the web. | Dedicated licence. Oversharing exposes what should not be visible. | [Official page](https://learn.microsoft.com/en-us/microsoft-365/copilot/microsoft-365-copilot-overview) |
| **Copilot in Excel** | Works directly in the open workbook. | Open .xlsx workbook, with automatic calculation. | It can apply a change without asking for approval. Work on a copy. | [Official page](https://support.microsoft.com/en-us/excel/copilot/frequently-asked-questions-about-copilot-in-excel) |
| **Copilot in Power BI** | Questions about a model, report pages, DAX help. | Open semantic model with clear names and descriptions. | Fabric F2 or Premium P1 capacity at minimum, admin setting, 10,000 characters per prompt. | [Official page](https://learn.microsoft.com/en-us/power-bi/create-reports/copilot-introduction) |
| **Copilot Studio** | Agent building with sources, tools and rules. | Up to 500 knowledge sources per agent, files up to 512 MB. | A SharePoint file above 7 MB requires a Microsoft 365 Copilot licence in the tenant. | [Official page](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-quotas) |
<!-- /auto -->

**How to choose.** A file to calculate on: a tool that runs code. Your own e-mails and meetings: Copilot for Microsoft 365 with a licence. The open workbook: Copilot in Excel, on a copy. A published model: Copilot in Power BI, once capacity and admin settings are in place.

The site adds one tool-specific instruction to the prompt when you select a tool.
