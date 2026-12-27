# Star schema

Justify the model of a sales report.

```mermaid
erDiagram
  DATE ||--o{ SALES : filters
  CUSTOMER ||--o{ SALES : filters
  ARTICLE ||--o{ SALES : filters
  SALES {
    date date_key
    text customer_id
    text item_no
    number amount
    number cost
  }
```

- **Good practice:** State the grain in one sentence: one row per invoice line.
- **Watch out:** Two facts share dimensions. They are never joined to each other.

[All diagrams](README.md)
