# Ten Power BI themes

![Swatches of the ten themes](preview.svg)

**Install:** View → Themes → Browse for themes → choose the `.json` file.

| Theme | Use | Text contrast | Lowest series contrast |
|---|---|---:|---:|
| [GOLD REPORT](gold-report.json) | Executive reports | 15.7:1 | 3.3:1 |
| [GOLD REPORT Dark](gold-report-dark.json) | Wall screens and evening demos | 14.5:1 | 6.2:1 |
| [Finance Control](finance-control.json) | Budget and closing | 15.7:1 | 3.3:1 |
| [Public Service](public-service.json) | Citizen-facing indicators | 17.4:1 | 4.9:1 |
| [Healthcare](healthcare.json) | Hospitals and pharma distribution | 13.9:1 | 3.8:1 |
| [Industry](industry.json) | Quality and maintenance | 15.2:1 | 5.0:1 |
| [Retail](retail.json) | Stores and traffic | 15.6:1 | 3.6:1 |
| [Logistics](logistics.json) | Transport and warehouses | 15.5:1 | 3.5:1 |
| [High Contrast](high-contrast.json) | Accessibility first | 17.4:1 | 7.3:1 |
| [Print Mono](print-mono.json) | Black and white printing | 21.0:1 | 3.1:1 |

Contrast is computed against the visual background with the WCAG 2.1 formula. Text needs 4.5:1, graphics 3:1.

## Validation

Every file passes Microsoft's official [report theme JSON schema](https://github.com/microsoft/powerbi-desktop-samples/tree/main/Report%20Theme%20JSON%20Schema), version 2.140. Appearance in Power BI Desktop still needs a visual check on your own report.

**Good practice.** Apply the theme before formatting visuals. A manual format overrides the theme and will not follow later changes.

**Print Mono** works for one or two series. Beyond that, use direct labels: grey levels are hard to tell apart.

[Back to profile](../README.md)
