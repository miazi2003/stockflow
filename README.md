# StockFlow

StockFlow is a plain HTML, CSS, and vanilla JavaScript foundation for a smart inventory and order management system.

## Run locally

Open `index.html` directly in a browser, or serve the folder with any static server, for example:

```bash
python -m http.server
```

Then visit `http://localhost:8000`.

## Phase 01 scope

Phase 01 includes the responsive admin shell, five navigable placeholder sections, dashboard placeholder cards, and mobile sidebar behavior. Dashboard business statistics and management workflows remain intentionally unimplemented.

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
