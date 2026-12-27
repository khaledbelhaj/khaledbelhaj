# Choose a storage mode

Pick Import, DirectQuery or a mix.

```mermaid
flowchart TD
  A{Is a delay of<br/>some hours fine?} -- yes --> B{Does the data<br/>fit in memory?}
  A -- no --> D[DirectQuery<br/>or Direct Lake]
  B -- yes --> I[Import]
  B -- no --> C[Import with incremental refresh<br/>or aggregations]
  D --> T[Test response time<br/>with real users]
```

- **Good practice:** Start with Import. Change only for a proven reason.
- **Watch out:** DirectQuery moves the load to the source system.

[All diagrams](README.md)
