# Report lifecycle

Decide when to retire a report.

```mermaid
flowchart LR
  N[Need] --> P[Prototype] --> V[Validated] --> C[Certified]
  C --> U{Used in the<br/>last 90 days?}
  U -- yes --> C
  U -- no --> O[Ask the owner] --> X[Archive]
```

- **Good practice:** Archive before deleting.
- **Watch out:** Usage metrics do not tell you whether the report is useful.

[All diagrams](README.md)
