# Dataset answer key

[Datasets](README.md) · [Français](ANSWER_KEY.fr.md)

Look first. Every value below is computed by the script that builds the files.

## Finance.xlsx

- Two unbalanced entries: E0175 (45.00), E0176 (72.00). Both gaps come from transposed digits (1250/1205 and 3480/3408).
- Three Saturday entries at 11 pm, all by U04, 9 900 each: E0177, E0178, E0179.
- Reference FF-S08-2291 (7 310.40) is booked twice, on 8 and 22 July 2025.
- Ageing at 2025-12-31: 0 not due = 95 507; 1-30 = 24 766; 31-60 = 14 404; 61-90 = 13 006. Overdue amounts concentrate on C007 (21 480) and C021 (6 747).
- Revenue +7.0%, yet net income moves from 80 000 to 40 000 and cash from 128 000 to 46 000: working capital absorbs the growth.

## Budget_vs_Actual.xlsx

- Total budget 2 020 800, raw actuals 1 969 388 (-2.5%). The total looks fine, the detail does not.
- Marketing / Advertising overspends by 22 311; HR / Training underspends by 39 240. One partly hides the other.
- Three data defects: IT missing in September (8 rows), "Mktg" instead of "Marketing" in November (8 rows), inverted sign for Operations / Supplies in June (-1 660.22).

## Sales.xlsx

- 12 duplicated orders (same order_id). Amount counted twice: 23 015.67.
- After removing duplicates: 2024 revenue = 2 859 598, 2025 revenue = 3 208 524 (12.2%); margin 37.2% then 38.1%.
- P11 sells below cost since October 2025: 21 orders, margin -4 055.04.
- 48 rows with a negative quantity: returns, with no column saying so.
- 19 customers out of 80 make 80% of revenue.

## Inventory.xlsx

- I063 ends the year at -37: an issue of 388 on 2025-12-18 exceeds the available stock.
- I012 and I035: two receipts on 2025-08-12 are in BOX while the item is managed in PCS.
- Three items with no movement in 2025: I021, I047, I088.
- Closing stock value (negative quantities counted as zero): 574 830.

## Bank_Reconciliation.xlsx

- Bank balance 98 387.24, ledger balance 91 190.39, gap 7 196.85.
- Four ledger entries not yet at the bank: TX0147, TX0148, TX0149, TX0150 (total -7 141.95).
- Five bank fee lines never booked (total -125.10).
- TX0021: 4 530 in the ledger, 4 350 at the bank. Transposed digits, gap of 180, a multiple of 9.
- "REMISE GROUPEE" groups TX0041, TX0042, TX0043. Both adjusted balances match: 91 245.29.

## HR_Analytics.xlsx

- 2025 turnover (leavers / average headcount): Production 7.8%, Sales 0.0%, IT 10.5%, Finance 6.9%, Support 35.1%. The issue is in Support, not company-wide.
- Two absences start after the employee's leave date: EMP010 and EMP011.
- Three clock records without an exit time: EMP003 on 2025-11-26, EMP013 on 2025-11-21, EMP022 on 2025-11-21.

## Procurement.xlsx

- Four S03 orders from 6 to 9 October 2025, 9 800 each, same item, same buyer B2: likely splitting under the 10 000 threshold.
- S09 delivers on time 3.7% of the time, against 62.5% on average for the others.
- S05 charges on average 21.7% above the reference price of the same items.
- LOT-B: the S04 offer is not compliant. It must be excluded before any scoring.

## Customer_Service.xlsx

- Technical tickets within target: 87.8% before September, 50.0% after. Overall: 83.1%.
- Three tickets closed before they were opened: T0400, T0356, T0153.

## Logistics.xlsx

- Carrier C is on time only 9.3% of the time to South, against 95.9% for Carrier A.
- Carrier B bills 15% too much weight since 2025-07-01. Overcharge: 1 494.81.

## Data_Quality.xlsx

- 12 spellings for 4 cities; 4 spellings for 2 statuses.
- 14 empty or invalid e-mails in the first 300 rows.
- 9 near-duplicates added at the end (row_id 301 to 309): same e-mail, name written differently.
- Three date formats and three amount formats in the same column, all stored as text.
