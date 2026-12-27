# From development to production

Organise a team of report developers.

```mermaid
gitGraph
  commit id: "baseline"
  branch feature
  commit id: "new measure"
  commit id: "test added"
  checkout main
  merge feature id: "reviewed"
  commit id: "deploy to test"
  commit id: "deploy to production"
```

- **Good practice:** Use the PBIP format so that changes can be reviewed as text.
- **Watch out:** Never edit production directly.

[All diagrams](README.md)
