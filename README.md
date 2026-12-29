# Karobar Books — Installable Mobile PWA

Offline-first business accounting & inventory app tailored for Pakistani businesses (**PKR / Rs.**).

## Features Included
- **Dashboard & Quick Glance**: Net Profit / Loss hero card, 7-day Sales vs Profit chart, cash balance, receivables/payables summary, low-stock alerts, recent activity feed.
- **Stock / Inventory Management**: Product categories, variants/sizes, SKU, units (`pcs`, `bag`, `pack`, `box`, `carton`, `kg`, `ltr`, `tin`, `dozen`), unit profit margin, low-stock alert thresholds, quick `+`/`-` adjustments, and audit adjustment dialog.
- **Sales & Purchases (POS & Billing)**: Itemized invoices & stock-in bills, automatic stock deduction/addition, **weighted-average cost calculation** on purchases, historical COGS snapshots on sales (so later price changes never corrupt past profits), discounts, optional tax %, full/partial/credit payments (Cash, Bank, Easypaisa, JazzCash, Udhaar).
- **Customer & Supplier Udhaar Ledger**: Live receivables (*Lena*) and payables (*Dena*), full running-balance statement per party, payment recording, WhatsApp balance reminders, and delete/edit controls.
- **Invoices, Print / PDF & WhatsApp Sharing**: Clean thermal/A4 printable invoice & P&L statement (`window.print()` -> Save as PDF) plus one-tap formatted **WhatsApp** receipt sharing (`wa.me`).
- **Profit & Loss Report**: Date range filters (`Today`, `7 Days`, `30 Days`, `All Time`, `Custom`), full P&L breakdown (Gross Sales → Discounts → Net Revenue → COGS → Gross Profit → Operating Expenses by category → Net Profit/Loss), top profitable products, CSV export & PDF print.
- **Daily Cashbook & Expenses**: Opening cash, Cash In, Cash Out, Closing balance, filterable by payment method, and categorized expense tracking.
- **Offline-First & Backup**: Works 100% offline with Service Worker + `localStorage`. Includes full **JSON backup/restore** and CSV exports for Stock, Sales, Expenses, Ledger, and P&L.

## Install on Phone (Android / iOS)
1. Host this folder on any free HTTPS static host (GitHub Pages, Netlify, Vercel, or Cloudflare Pages).
2. **Android (Chrome)**: Open the URL → tap **⋮** → **Add to Home screen / Install app**.
3. **iPhone (Safari)**: Open the URL → tap **Share** → **Add to Home Screen**.

## Run Locally
```bash
npx serve ./karobar-pwa
```
Or:
```bash
python3 -m http.server 8080 --directory ./karobar-pwa
```
Then visit `http://localhost:8080`.
