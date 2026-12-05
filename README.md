# StockFlow

StockFlow is a plain HTML, CSS, and vanilla JavaScript smart inventory and order management system.

## Features

- Dynamic dashboard analytics and completed-order revenue
- Product CRUD with search, filtering, sorting, and SKU validation
- Inventory adjustments, thresholds, stock movements, and status tracking
- Order creation, snapshots, status updates, cancellation, and stock restoration
- LocalStorage persistence with activity records

## Technology stack

HTML5, CSS3, vanilla JavaScript (ES6+), and browser LocalStorage. No framework, backend, external database, or build dependency is used.

## Structure

```text
index.html
assets/css/styles.css
assets/js/storage.js
assets/js/app.js
assets/js/products.js
assets/js/inventory.js
assets/js/orders.js
assets/js/dashboard.js
assets/images/
```

## Run locally

Open `index.html` directly in a browser, or serve the folder with any static server, for example:

```bash
python -m http.server
```

Then visit `http://localhost:8000`.

## Phase 01 scope

The project includes a responsive admin shell, five navigable sections, dynamic dashboard analytics, product management, inventory management, and order management.

## LocalStorage architecture

Phase 02 adds a browser-only storage layer in `assets/js/storage.js`. Data is stored under the `stockflow_db` key as JSON with this top-level structure:

```text
{
  version: 1,
  products: [],
  orders: [],
  stockMovements: [],
  activities: []
}
```

On the first application load, six demo products are added: categories, prices, stock quantities, and thresholds are numeric/structured data rather than formatted display strings. Orders, stock movements, and activities start empty. Later loads return the saved data without recreating or overwriting products. Invalid JSON or missing required arrays are reported in the console and the existing LocalStorage value is left unchanged.

## Product Management

The Products page supports searching by name or SKU, category filtering, price/stock sorting, responsive table viewing, and product count updates. Products can be added, edited, or deleted through the modal form. Validation prevents empty fields, invalid numeric values, and duplicate SKUs. Product creation, update, and deletion append records to the existing `activities` array. Changes are saved through `window.StockFlowStorage` in the same `stockflow_db` object.

## Inventory Management

The Inventory page calculates total, in-stock, low-stock, and out-of-stock counts from the saved products. It supports searching and status filtering, manual stock increases/decreases, threshold updates, and a newest-first stock movement history. Successful adjustments update the product, movement history, and activity log together through the existing `stockflow_db` object. Manual movements use `increase` or `decrease` types and default to `Manual stock adjustment` when no reason is supplied.

## Order Management

The Orders page supports creating orders from current products, customer validation, multiple product lines, duplicate-line consolidation, stock validation, automatic stock deduction, order search/filtering, detail snapshots, status updates, cancellation with stock restoration, movement history, and order activity records. Product snapshots in saved orders remain independent of later product edits. Products referenced by pending or processing orders cannot be deleted.

## Activity Log

The Activity Log displays the existing `activities` records newest first. It supports searching descriptions/types and filtering Products, Inventory, or Orders. Unknown activity types receive a readable fallback label, invalid timestamps display safely, and the page reloads the latest saved activity data when opened.

## Table Pagination

Products, Inventory products, Stock Movement History, Orders, and Activity Log use client-side pagination with 10, 20, or 50 rows per page. Search, filters, and sorting run across the full matching dataset before pagination. Each table has independent page state, and changing a search/filter/sort/page size resets that table to page one.

## Dedicated Stock Movement History

Stock Movement History is available as a dedicated `#inventory-history` view from the Inventory page. It includes dynamic movement summary cards, search by product/SKU/reason/order, movement-type filters, related order resolution, newest-first sorting, and independent pagination. The Inventory sidebar item remains active while viewing the history route, and the Back to Inventory control returns to the current inventory view.

## Search and Filter UX

Listing pages now place compact Search and Filter controls beside their headings. Search expands inline with focus and Escape/close support. Filters open in aligned popovers with active indicators and a Clear filters action. Existing search, filtering, sorting, and pagination logic remains unchanged.

## Dynamic Dashboard Analytics

The Dashboard now calculates Total Products, Total Orders, completed-order revenue, and low-stock products from the saved application data. Recent Orders shows the five newest orders across all statuses. Top-selling Products aggregates quantities from completed-order item snapshots only, so historical products remain visible even if removed from the catalog. Low-stock details use `stock > 0 && stock <= lowStockThreshold`. Dashboard refreshes run after successful product, inventory, and order changes and when returning to the Dashboard.
