---

## Frontend README (`frontend/README.md`)

```md
# Mini Expense Manager - Frontend

React + TypeScript frontend for adding expenses, uploading CSV files, managing vendor rules, and viewing dashboard insights.

## Technologies Used
- React 18
- TypeScript
- Vite
- CSS (custom dashboard layout)

## Setup Instructions

### 1. Prerequisites
- Node.js 18+ (or 20+ recommended)
- Backend running at `http://localhost:8080`

### 2. Install and Run
```bash
cd frontend
npm install
npm run dev
Frontend starts on: http://localhost:5173
```

### 3. Build
npm run build
<br/>
### Features
Manual expense entry (Date, Amount, Vendor, Description)
CSV upload (date,amount,vendorName,description)
Auto-categorization via backend vendor rules
Rule management (add/update vendor-category mapping)
Anomaly highlighting in tables
Dashboard summary:
Monthly totals by category
Top 5 vendors by spend
Anomaly count and list
Sidebar-based dashboard navigation <br/>
### Assumptions
Backend CORS is configured for http://localhost:5173.
Month selector uses YYYY-MM format for dashboard endpoint.
CSV files are UTF-8 and follow expected headers.
API base URL is fixed in client.ts as http://localhost:8080/api.
<br/>
### Short Design Note (Mandatory)
Rule-based categorization is handled through a dedicated vendor_category_rules table and service lookup by vendor name (case-insensitive).
During expense creation (manual or CSV), category is auto-assigned from this mapping; unknown vendors are categorized as OTHER.
Anomaly detection runs at insert time: expense is flagged if amount > 3 x average(category amount).
Average is queried from existing records in the same category using repository aggregation.
Data model uses separate entities for Expense and VendorCategoryRule to keep categorization logic extensible.
Expense stores computed anomaly for quick UI filtering and dashboard reporting.
Dashboard endpoints return monthly category totals, top vendors, and anomaly list/count.
Trade-off: anomaly is evaluated on current historical data at insert time and not re-computed retroactively.
