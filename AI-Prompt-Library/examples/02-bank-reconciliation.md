# 2. Bank reconciliation · Rapprochement bancaire

[Examples](README.md) · Prompt [GR-FIN-001](../09-Finance-Accounting/prompts/GR-FIN-001.md) · File [Bank_Reconciliation.xlsx](../datasets/Bank_Reconciliation.xlsx)

## Variables to fill in · Variables à remplir

| Variable | Value · Valeur |
|---|---|
| `{{BANK_LINES}}` | Sheet `Bank`, 149 rows · Onglet `Bank`, 149 lignes |
| `{{LEDGER_LINES}}` | Sheet `Ledger`, 150 rows · Onglet `Ledger`, 150 lignes |
| `{{OPENING_BALANCE}}` | 248,250 · 248 250 |
| `{{TOLERANCE}}` | 0 |

## Reference answer · Réponse de référence

| | Bank · Banque | Ledger · Grand livre |
|---|---:|---:|
| Closing balance · Solde de clôture | 98,387.24 | 91,190.39 |
| Entries not yet at the bank, TX0147 to TX0150 · Écritures pas encore en banque | −7,141.95 | |
| Bank fees not booked, 5 lines · Frais bancaires non comptabilisés | | −125.10 |
| TX0021 booked 4,530 instead of 4,350 · TX0021 saisi 4 530 au lieu de 4 350 | | +180.00 |
| **Adjusted balance · Solde ajusté** | **91,245.29** | **91,245.29** |

**Trap · Piège :** one bank line groups TX0041, TX0042 and TX0043. An AI that matches one line to one line reports three false gaps. · Une ligne de banque regroupe TX0041, TX0042 et TX0043. Une IA qui associe ligne à ligne signale trois faux écarts.

**Failure sign · Signe d'échec :** the answer proposes one "adjustment" entry of 180. · La réponse propose une écriture « d'ajustement » de 180.
