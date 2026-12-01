# ShopLedger

## Stack
- Node.js CommonJS app using Express 4 and body-parser; browser UI is plain HTML, CSS, and JavaScript.
- Runtime data is stored in `data/db.json` through synchronous `fs` reads and writes.

## Module map
- `routes/customers.js` — lists customers and records Khata settlements.
- `routes/orders.js` — lists, creates, and cancels orders.
- `routes/products.js` — lists products and active coupons.
- `routes/reports.js` — dashboard, GST reconciliation, pricing preview, and admin export endpoints.
- `lib/coupons.js` — coupon lookup, validation, discount calculation, and active coupon listing.
- `lib/dates.js` — current date, date normalization, and fiscal year helpers.
- `lib/inventory.js` — product lookup, stock checks, stock adjustment, and inventory summary.
- `lib/invoice.js` — invoice figures and printable HTML rendering.
- `lib/ledger.js` — customer balances, Khata charges/reversals, and settlements.
- `lib/orders.js` — order creation, lookup, cancellation, and filtering.
- `lib/pricing.js` — subtotal, coupon discount, per-line GST, and order totals.
- `lib/reports.js` — dashboard summary and GST reconciliation.
- `lib/store.js` — reads and writes `data/db.json` and appends audit entries.
- `lib/tax.js` — GST rate lookup and CGST/SGST split.

## Commands
- Start the app from the repo root: `node server.js`
- Run tests with Node's test runner from the repo root: `node --test`

## Rules
1. Write characterization tests before changing behaviour.
2. Change only the module(s) the ticket is about.
3. Tests never read or write `data/db.json`; use in-memory data.
4. Add no dependencies.
5. Make the smallest fix that works.

## Current ticket
Invoice total and GST breakdown do not match what the customer was billed.
Allowed files: `lib/invoice.js` (`lib/tax.js` only if truly needed).
