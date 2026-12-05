(function () {
  'use strict';
  const configurations = [
    { section: 'products', toolbar: '.product-toolbar', search: '[data-product-search]', filters: ['[data-category-filter]', '[data-sort-products]'] },
    { section: 'inventory', toolbar: '.inventory-toolbar', search: '[data-inventory-search]', filters: ['[data-inventory-status]'] },
    { section: 'orders', toolbar: '.product-toolbar', search: '[data-order-search]', filters: ['[data-order-status-filter]'] },
    { section: 'activity', toolbar: '.activity-toolbar', search: '[data-activity-search]', filters: ['[data-activity-category]'] },
    { section: 'inventory-history', toolbar: '.product-toolbar', search: '[data-movement-search]', filters: ['[data-movement-filter]'] }
  ];
  const controls = [];
  function closeAll(except) { controls.forEach((control) => { if (control !== except) { control.searchPanel.classList.remove('is-open'); control.popover.classList.remove('is-open'); control.searchButton.setAttribute('aria-expanded', 'false'); control.filterButton.setAttribute('aria-expanded', 'false'); } }); }
  function setup(config) {
    const section = document.querySelector(`[data-section="${config.section}"]`); const toolbar = section && section.querySelector(config.toolbar); if (!section || !toolbar) return;
    const heading = section.querySelector('.page-heading'); const searchLabel = toolbar.querySelector('.product-search'); const searchInput = section.querySelector(config.search); const filterLabels = config.filters.map((selector) => { const select = toolbar.querySelector(selector); return select ? select.closest('.select-wrap') : null; }).filter(Boolean);
    const wrapper = document.createElement('div'); wrapper.className = 'listing-tools';
    const searchButton = document.createElement('button'); searchButton.type = 'button'; searchButton.className = 'tool-icon-button'; searchButton.setAttribute('aria-label', 'Open search'); searchButton.setAttribute('aria-expanded', 'false'); searchButton.textContent = '⌕';
    const searchPanel = document.createElement('div'); searchPanel.className = 'inline-search'; searchPanel.appendChild(searchLabel); const clearSearch = document.createElement('button'); clearSearch.type = 'button'; clearSearch.className = 'tool-clear'; clearSearch.setAttribute('aria-label', 'Close search'); clearSearch.textContent = '×'; searchPanel.appendChild(clearSearch);
    const filterButton = document.createElement('button'); filterButton.type = 'button'; filterButton.className = 'tool-icon-button filter-trigger'; filterButton.setAttribute('aria-label', 'Open filters'); filterButton.setAttribute('aria-expanded', 'false'); filterButton.innerHTML = '≡<i></i>';
    const popover = document.createElement('div'); popover.className = 'filter-popover'; filterLabels.forEach((label) => popover.appendChild(label)); const clearFilters = document.createElement('button'); clearFilters.type = 'button'; clearFilters.className = 'clear-filters'; clearFilters.textContent = 'Clear filters'; popover.appendChild(clearFilters);
    wrapper.append(searchButton, searchPanel, filterButton, popover); const insertionPoint = config.section === 'activity' ? heading.children[2] : heading.children[1]; heading.insertBefore(wrapper, insertionPoint || null); toolbar.remove();
    const control = { searchPanel, popover, searchButton, filterButton, searchInput, filters: config.filters.map((selector) => section.querySelector(selector)).filter(Boolean) }; controls.push(control);
    function updateIndicator() { filterButton.classList.toggle('has-filter', control.filters.some((select) => select.value !== 'all' && select.value !== 'default')); }
    searchButton.addEventListener('click', () => { const open = !searchPanel.classList.contains('is-open'); closeAll(control); searchPanel.classList.toggle('is-open', open); searchButton.setAttribute('aria-expanded', String(open)); if (open) searchInput.focus(); });
    clearSearch.addEventListener('click', () => { searchPanel.classList.remove('is-open'); searchButton.setAttribute('aria-expanded', 'false'); });
    filterButton.addEventListener('click', () => { const open = !popover.classList.contains('is-open'); closeAll(control); popover.classList.toggle('is-open', open); filterButton.setAttribute('aria-expanded', String(open)); });
    clearFilters.addEventListener('click', () => { control.filters.forEach((select) => { select.value = select.querySelector('option[value="all"]') ? 'all' : 'default'; select.dispatchEvent(new Event('change')); }); updateIndicator(); popover.classList.remove('is-open'); filterButton.setAttribute('aria-expanded', 'false'); });
    control.filters.forEach((select) => select.addEventListener('change', updateIndicator)); searchInput.addEventListener('keydown', (event) => { if (event.key === 'Escape') { searchPanel.classList.remove('is-open'); searchButton.setAttribute('aria-expanded', 'false'); searchButton.focus(); } }); updateIndicator();
  }
  configurations.forEach(setup);
  document.addEventListener('click', (event) => { if (!event.target.closest('.listing-tools')) closeAll(); });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeAll(); });
}());
