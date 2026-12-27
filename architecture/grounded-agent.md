# AI agent with fixed tools

Answer in natural language with exact figures. Pattern used in Tunisia Market Intelligence.

```mermaid
flowchart LR
  Q[Question] --> S{In scope?}
  S -- no --> R0[Polite refusal]
  S -- yes --> K{Known<br/>pattern?}
  K -- yes --> T[Fixed DAX tool]
  K -- no --> L[Language model<br/>chooses a tool]
  L --> T
  T --> M[(Semantic model)]
  M --> G{Every number<br/>found in the rows?}
  G -- yes --> A[Answer + DAX trace]
  G -- no --> R1[Answer blocked]
```

- **Good practice:** The model chooses a tool. It never writes DAX.
- **Watch out:** A number check does not verify the meaning of the sentence.

[All diagrams](README.md)
