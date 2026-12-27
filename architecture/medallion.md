# Layered data platform

Explain where raw, cleaned and business data live.

```mermaid
flowchart LR
  S1[(ERP)] --> B[Raw layer<br/>as received]
  S2[/Files/] --> B
  S3[API] --> B
  B --> C[Cleaned layer<br/>typed, deduplicated]
  C --> G[Business layer<br/>star schema]
  G --> M[Semantic model]
  M --> R[Reports]
  M --> X[Excel]
```

- **Good practice:** Never let a report read the raw layer.
- **Watch out:** The cleaned layer must be rebuildable from the raw one.

[All diagrams](README.md)
