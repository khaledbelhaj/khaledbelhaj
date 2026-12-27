# Datasets · Jeux de données

Ten synthetic workbooks, one fixed seed. No real person, company or transaction.<br>
Dix classeurs synthétiques, une graine fixe. Aucune personne, entreprise ou transaction réelle.

**Answer key:** [English](ANSWER_KEY.md) · [Français](ANSWER_KEY.fr.md)

| File | Content | Contenu | Sheets (rows) |
|---|---|---|---|
| [Finance.xlsx](Finance.xlsx) | 2025 journal, customer receivables and simplified financial statements. | Journal 2025, créances clients et états financiers simplifiés. | GL_Journal (512), Receivables (240), Statements (14), Accounts (14) |
| [Budget_vs_Actual.xlsx](Budget_vs_Actual.xlsx) | 2025 budget and actuals: 6 cost centres, 8 accounts, 12 months. | Budget et réalisé 2025 : 6 centres de coûts, 8 natures, 12 mois. | Budget (576), Actual (568) |
| [Sales.xlsx](Sales.xlsx) | Sales 2024-2025, products and customers: three tables ready for a star schema. | Ventes 2024-2025, produits et clients : trois tables prêtes pour un modèle en étoile. | Sales (3000), Products (24), Customers (80) |
| [Inventory.xlsx](Inventory.xlsx) | 100 items and their 2025 stock movements. | 100 articles et leurs mouvements de stock 2025. | Items (100), Movements (2483) |
| [Bank_Reconciliation.xlsx](Bank_Reconciliation.xlsx) | December 2025 bank statement and ledger. Shared opening balance: 248 250. | Relevé bancaire et grand livre de décembre 2025. Solde d'ouverture commun : 248 250. | Bank (149), Ledger (150) |
| [HR_Analytics.xlsx](HR_Analytics.xlsx) | 160 fictitious employees, 2025 absences, November time clock and skills. | 160 salariés fictifs, absences 2025, pointages de novembre et compétences. | Employees (160), Absences (435), TimeClock (715), Skills (180) |
| [Procurement.xlsx](Procurement.xlsx) | 2025 purchase orders, suppliers and tender answers (3 lots). Approval threshold: 10 000 per order. | Commandes 2025, fournisseurs et réponses à un appel d'offres (3 lots). Seuil d'approbation : 10 000 par commande. | Orders (424), Suppliers (12), Offers (12) |
| [Customer_Service.xlsx](Customer_Service.xlsx) | 900 tickets from 2025 with target time (SLA), satisfaction and verbatim. | 900 tickets 2025 avec délai cible (SLA), satisfaction et verbatim. | Tickets (900) |
| [Logistics.xlsx](Logistics.xlsx) | 800 shipments in 2025: carrier, zone, promised time, actual and billed weight, cost. | 800 expéditions 2025 : transporteur, zone, délai promis, poids réel et facturé, coût. | Shipments (800) |
| [Data_Quality.xlsx](Data_Quality.xlsx) | Deliberately dirty customer file: cities, dates, amounts, e-mails, duplicates. | Fichier clients volontairement sale : villes, dates, montants, e-mails, doublons. | Raw_Customers (309) |

## Columns · Colonnes

**Finance.xlsx**

- `GL_Journal`: `entry_id`, `date`, `time`, `journal`, `account`, `label`, `debit`, `credit`, `reference`, `user_id`
- `Receivables`: `invoice_id`, `customer_id`, `issue_date`, `due_date`, `amount`, `paid_amount`, `payment_date`
- `Statements`: `line`, `y2024`, `y2025`
- `Accounts`: `account`, `label`, `type`

**Budget_vs_Actual.xlsx**

- `Budget`: `month`, `cost_center`, `account`, `amount`
- `Actual`: `month`, `cost_center`, `account`, `amount`

**Sales.xlsx**

- `Sales`: `order_id`, `order_date`, `customer_id`, `product_id`, `quantity`, `unit_price`, `net_amount`, `cost_amount`
- `Products`: `product_id`, `product_name`, `category`, `list_price`, `unit_cost`
- `Customers`: `customer_id`, `customer_name`, `region`, `segment`, `first_order_date`

**Inventory.xlsx**

- `Items`: `item_id`, `item_name`, `family`, `unit`, `unit_cost`, `lead_time_days`, `reorder_point`, `opening_stock`
- `Movements`: `movement_id`, `date`, `item_id`, `type`, `quantity`, `unit`

**Bank_Reconciliation.xlsx**

- `Bank`: `value_date`, `description`, `amount`
- `Ledger`: `line_id`, `date`, `reference`, `amount`

**HR_Analytics.xlsx**

- `Employees`: `employee_id`, `department`, `contract`, `hire_date`, `leave_date`, `age_band`
- `Absences`: `absence_id`, `employee_id`, `start_date`, `end_date`, `reason`
- `TimeClock`: `employee_id`, `date`, `clock_in`, `clock_out`
- `Skills`: `employee_id`, `skill`, `current_level`, `target_level`

**Procurement.xlsx**

- `Orders`: `po_id`, `order_date`, `supplier_id`, `item_id`, `quantity`, `unit_price`, `promised_date`, `received_date`, `buyer_id`
- `Suppliers`: `supplier_id`, `supplier_name`, `zone`, `payment_days`
- `Offers`: `lot`, `supplier_id`, `price`, `lead_time_days`, `quality_score`, `warranty_months`, `compliant`

**Customer_Service.xlsx**

- `Tickets`: `ticket_id`, `opened_at`, `closed_at`, `category`, `priority`, `sla_hours`, `channel`, `csat`, `verbatim`

**Logistics.xlsx**

- `Shipments`: `shipment_id`, `ship_date`, `carrier`, `zone`, `promised_days`, `delivery_date`, `actual_kg`, `billed_kg`, `cost`

**Data_Quality.xlsx**

- `Raw_Customers`: `row_id`, `company_name`, `city`, `email`, `created_on`, `credit_limit`, `status`

## Rebuild · Régénérer

```bash
pip install openpyxl
python scripts/make_datasets.py
```

[AI Prompt Library](../README.md)
