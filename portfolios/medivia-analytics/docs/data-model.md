# Medivia · Data model

```mermaid
erDiagram
  DIM_DATES ||--o{ FACT_Value_Entry_Compta : "posting date"
  DIM_DATES ||--o{ FACT_Customer_Montant_DS : "posting date"
  DIM_DATES ||--o{ FACT_STOCK : "posting date"
  DIM_DATES ||--o{ FACT_GL_ENTRY : "posting date"
  DIM_DATES ||--o{ FACT_Payment_Line : "posting date"
  DIM_Customer ||--o{ FACT_Value_Entry_Compta : "customer"
  DIM_Customer ||--o{ FACT_Customer_Montant_DS : "customer"
  DIM_Customer ||--o{ FACT_GL_ENTRY : "customer"
  DIM_Customer ||--o{ FACT_Payment_Line : "customer"
  Dim_Articles ||--o{ FACT_Value_Entry_Compta : "article"
  Dim_Articles ||--o{ FACT_STOCK : "article"
  DIM_Famille_Article ||--o{ Dim_Articles : "family"
  DIM_Grande_Famille ||--o{ Dim_Articles : "product line"
  Dim_Categorie ||--o{ Dim_Articles : "category"
```

Five facts, six dimensions, 14 relationships. All are one to many with a single filter direction. The article branch is a small snowflake.

## Tables

| Table | Grain | Rows |
|---|---|---:|
| FACT Value Entry Compta | One sales line, credit notes included | 94,894 |
| FACT STOCK | One remaining quantity per article, date and depot | 2,710 |
| FACT G /L ENTRY | One bill sent to collection or discount | 715 |
| FACT Customer Montant DS | One open receivable | 586 |
| FACT Payment Line | One bill received in the safe | 450 |
| Dim Articles | One article | 104 |
| DIM Customer | One customer | 70 |
| DIM DATES | One day, 2023 to 2027, built in DAX | 1,826 |
| DIM Famille Article, Dim Catégorie, DIM Grande Famille | One family, category, product line | 14, 8, 5 |
| Axe Top 10 | Field parameter: five analysis axes | 5 |

## Relationships

| From (many) | To (one) |
|---|---|
| `'FACT Customer Montant DS'.'ID CLIENTS'` | `'DIM Customer'.'ID CLIENTS'` |
| `'FACT Value Entry Compta'.'ID CLIENTS'` | `'DIM Customer'.'ID CLIENTS'` |
| `'FACT Value Entry Compta'.'Posting Date'` | `'DIM DATES'.Date` |
| `'FACT Customer Montant DS'.'Posting Date'` | `'DIM DATES'.Date` |
| `'FACT Value Entry Compta'.'Item No_'` | `'Dim Articles'.'CODE A'` |
| `'FACT STOCK'.'Posting Date'` | `'DIM DATES'.Date` |
| `'FACT STOCK'.'Item No_'` | `'Dim Articles'.'CODE A'` |
| `'FACT G /L ENTRY'.'Source No_'` | `'DIM Customer'.'ID CLIENTS'` |
| `'FACT G /L ENTRY'.'Posting Date'` | `'DIM DATES'.Date` |
| `'FACT Payment Line'.'Posting Date'` | `'DIM DATES'.Date` |
| `'FACT Payment Line'.'Account No_'` | `'DIM Customer'.'ID CLIENTS'` |
| `'Dim Articles'.'Code famille'` | `'DIM Famille Article'.'Code FAMILLE'` |
| `'Dim Articles'.'Code Grande Famille'` | `'DIM Grande Famille'.'Code GF'` |
| `'Dim Articles'.'Item Category Code'` | `'Dim Catégorie'.'Code cat'` |

## Three modelling choices worth discussing

1. **A reference date from the data.** `[Date Référence]` is the last sale, 21 October 2026. The demo stays stable whatever the day you open it.
2. **Year to date capped at the last sale.** Both years stop on the same day. Without this, 2026 would appear 18% down instead of 6% up.
3. **Receivables and stock ignore the date slicer.** They are current positions. Filtering them by posting date would hide old unpaid invoices.

[Project page](../README.md)
