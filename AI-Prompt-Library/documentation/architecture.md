# Architecture

[Library](../README.md) · [Bibliothèque](../README.fr.md)

```mermaid
flowchart LR
  J[JSON source<br>27 files] --> V[validate.mjs]
  V --> B[build.mjs]
  C[compose.mjs<br>shared composer] --> B
  C --> S[AI Prompt Studio<br>browser]
  B --> M[514 cards<br>54 category pages]
  B --> I[index.json<br>stats.json]
  B --> A[SVG illustrations]
  J --> S
  I --> S
```

| Path | Content | Edit by hand? |
|---|---|---|
| `interactive-library/data/prompts/` | The prompts, one JSON file per category | Yes, this is the source |
| `interactive-library/data/*.json` | Categories, variables, tools, Excel functions, studio content | Yes |
| `interactive-library/data/index.json`, `stats.json` | Light index and counters | No, generated |
| `interactive-library/js/compose.mjs` | Turns fields into a full prompt, in the browser and in the build | Yes |
| `01-General-AI/` to `27-Advanced-Use-Cases/` | Pages and cards | No, generated |
| `images/covers/`, `images/collections/`, `assets/banner*.svg` | Illustrations drawn by `scripts/art.mjs` | No, generated |
| `datasets/` | Files and answer keys from `scripts/make_datasets.py` | No, generated |

## Choices

- **One composer.** The text you copy on the site is the text in the Markdown card. A rule changed once changes everywhere.
- **Light first load.** The site loads the index, then one category file when you open a prompt.
- **No third party.** Fonts are hosted here. A content security policy blocks every external request, form and frame.
- **Local storage only.** Favourites, history, versions and the 30-day progress stay in the browser under the key `gr-studio`.
- **Static hosting.** GitHub Pages serves the folder as it is. The portfolio site at the root is untouched.

**Fonts:** Instrument Sans and Geist Mono, SIL Open Font License, in `interactive-library/fonts/`.
