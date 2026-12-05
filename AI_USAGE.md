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
