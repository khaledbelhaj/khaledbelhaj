# 1. Growth by region · Croissance par région

[Examples](README.md) · Prompt [GR-DAT-004](../08-Data-Analysis/prompts/GR-DAT-004.md) · File [Sales.xlsx](../datasets/Sales.xlsx)

## Variables to fill in · Variables à remplir

| Variable | Value · Valeur |
|---|---|
| `{{DATA_DESCRIPTION}}` | 3,000 rows, sheets Sales and Customers. A negative quantity is a return · 3 000 lignes, onglets Sales et Customers. Une quantité négative est un retour |
| `{{PERIOD_CURRENT}}` | 2025 |
| `{{PERIOD_REFERENCE}}` | 2024 |
| `{{ANALYSIS_DIMENSION}}` | Customer region · Région du client |

## Reference answer · Réponse de référence

After removing 12 duplicate orders (23,015.67) · Après retrait de 12 commandes en double (23 015,67) :

| Region | 2024 | 2025 | Change · Variation | Contribution (points) |
|---|---:|---:|---:|---:|
| South | 1,742,282 | 1,928,501 | +186,219 | +6.51 |
| Export | 390,512 | 516,375 | +125,863 | +4.40 |
| Centre | 230,100 | 299,900 | +69,800 | +2.44 |
| North | 496,705 | 463,748 | −32,957 | −1.15 |
| **Total** | **2,859,598** | **3,208,524** | **+348,925** | **+12.20** |

**Check · Contrôle :** 6.51 + 4.40 + 2.44 − 1.15 = 12.20.

**What a good answer adds · Ce qu'ajoute une bonne réponse :** South brings the most points because it is the largest, not because it grows fastest. North is falling and deserves the first question. · Le Sud apporte le plus de points parce qu'il est le plus gros, pas parce qu'il croît le plus vite. Le Nord recule et mérite la première question.

**Failure sign · Signe d'échec :** a 2025 total other than 3,208,524 means the duplicates were not removed. · Un total 2025 différent de 3 208 524 signifie que les doublons sont restés.
