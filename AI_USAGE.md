# AI Usage

AI assistance was used to help plan and implement the Phase 01 UI foundation, including the HTML structure, responsive CSS, basic navigation behavior, and documentation.

All implementation uses the required technologies only: HTML5, CSS3, and vanilla JavaScript (ES6+). No frontend framework, backend service, database, or build dependency was added.

## Phase 02 prompt

AI assistance was used to implement the requested `stockflow_db` LocalStorage architecture, including initial demo product data, ID generation, save/load error handling, data validation, script integration, and documentation updates.

## Phase 03 prompt

AI assistance was used to implement the Product Management module with safe rendering, search, category filtering, sorting, add/edit/delete forms, validation, LocalStorage persistence, and product activity records. The existing navigation, storage API, and dashboard foundation were preserved.

Testing performed for this phase was static source verification in the available environment. Browser interaction testing should be completed in a browser with DevTools before assessment submission.

## Phase 04 prompt

AI assistance was used to implement the Inventory Management module: dynamic stock summary cards, search and status filtering, stock increase/decrease actions, threshold updates, movement history, activity records, LocalStorage integration, and the small Products refresh hook needed to reflect inventory changes.

Static source checks were performed for script order, inventory controls, movement/activity types, status logic, and existing navigation hooks. Browser interaction testing was not available in this environment and is not claimed as completed.

## Phase 03 combined bug fix prompt

AI assistance was used to fix live uppercase SKU conversion with cursor preservation and to replace generic stock and low-stock threshold validation with specific required, negative, and decimal messages.

Code changes: normalized SKU values on input and before persistence, kept duplicate comparison case-insensitive while allowing the current product's own SKU during edits, and added field-level validation clearing when corrected.

Testing performed: static source inspection verified the normalization, cursor-preserving input handler, case-insensitive duplicate check, exact validation messages, zero acceptance, and existing storage/navigation hooks. Browser interaction tests were not available in this environment and are not claimed as completed.

## Phase 05 prompt

AI assistance was used to implement `assets/js/orders.js`, replacing the Orders placeholder with order creation, product snapshot lines, atomic stock deduction, order details, status rules, cancellation/restoration, order activities, search/filtering, and module refresh integration. Product deletion received the smallest required safety check for active orders. CSS and documentation were updated for the new UI.

Static source checks were performed for script order, order data fields, status/activity types, stock movement integration, cancellation guards, and active-order deletion protection. Browser interaction testing was not available in this environment and is not claimed as completed.

## Phase 05 bug-fix prompt

AI assistance was used to separate saved order item details into product name, SKU, quantity/unit price, and line total, while continuing to read only historical item snapshots. Order creation now reloads the latest saved products when opened and re-reads them before submission. If a selected product price changed while the modal was open, the form refreshes its displayed totals and requires review before submission.

Static verification covered the snapshot-only details rendering, latest-data reload on modal open, pre-submit price revalidation, total recalculation, and preservation of existing stock validation/deduction paths. Browser interaction testing was not available in this environment and is not claimed as completed.

## Order cancellation bug fix prompt

The actual cancellation bug was caused by the generic status dropdown including `cancelled`. Selecting it called `updateStatus()` and changed only the order status, bypassing `cancelOrder()`, so no stock restoration movement or restoration activity was created. The dropdown now excludes `cancelled`, and `updateStatus()` rejects that value defensively. Valid cancellation uses the dedicated flow, reloads the latest saved data, permits pending, processing, and completed orders, validates every item before mutation, adds quantities to current product stock, and saves products, order status, restoration movements, and the cancellation activity together.

Duplicate restoration is prevented by checking the current order status and existing `order_restoration` movements for the order ID. Static checks verified the completed-order path, current-stock restoration, quantity validation, missing-product atomic rejection, duplicate protection, and refresh integration. Browser interaction testing was not available in this environment and is not claimed as completed.

## Phase 07 audit prompt

AI assistance was used to inspect the complete Phase 01–06 application, verify module dependency order, review product/inventory/order/dashboard data rules, inspect LocalStorage safety, and identify only genuine quality issues. Documentation was corrected to reflect the implemented dashboard and completed modules; no speculative business-rule changes were made.

Static checks performed: project structure inspection, script-order verification, public API/reference inspection, calculation-rule checks, safe-rendering checks, activity/movement integration checks, and Git working-tree inspection. Node.js/browser interaction testing was unavailable in this environment and is not claimed as completed.

## Activity Log prompt

AI assistance was used to implement the missing Activity Log display using the existing `activities` array. The page now provides newest-first sorting, description/type search, category filtering, readable type badges, related entity details, safe handling for unknown types and invalid timestamps, empty states, and refresh-on-navigation through `window.StockFlowActivity.refresh()`.

Static verification covered the activity data source, supported type labels, safe fallback rendering, non-mutating sorting, filter controls, script order, and navigation refresh integration. Browser interaction testing was not available in this environment and is not claimed as completed.

## Phase 06 prompt

AI assistance was used to replace dashboard placeholders with `assets/js/dashboard.js`, including dynamic summary calculations, recent orders, top-selling completed-order snapshots, low-stock details, safe rendering, and a public refresh API. Product, inventory, order, and navigation modules received only the refresh calls needed to keep dashboard data current.

Static source checks were performed for calculation rules, completed-order revenue filtering, snapshot-based top-selling aggregation, low-stock exclusion of zero stock, refresh integration, and navigation preservation. Browser interaction testing was not available in this environment and is not claimed as completed.
