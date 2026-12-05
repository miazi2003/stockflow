(function () {
  'use strict';

  const elements = {
    list: document.querySelector('[data-product-list]'),
    empty: document.querySelector('[data-product-empty]'),
    emptyTitle: document.querySelector('[data-empty-title]'),
    emptyMessage: document.querySelector('[data-empty-message]'),
    count: document.querySelector('[data-product-count]'),
    feedback: document.querySelector('[data-product-feedback]'),
    search: document.querySelector('[data-product-search]'),
    category: document.querySelector('[data-category-filter]'),
    sort: document.querySelector('[data-sort-products]'),
    modal: document.querySelector('[data-product-modal]'),
    modalTitle: document.querySelector('[data-modal-title]'),
    form: document.querySelector('[data-product-form]')
  };
  let data = window.StockFlowStorage.loadData();
  let editingProductId = null;
  const paginationState = window.StockFlowPagination.createState();

  function escapeHtml(value) {
    return String(value).replace(/[&<>'"]/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[character]));
  }

  function getStatus(product) {
    if (product.stock === 0) return { label: 'Out of Stock', className: 'status-out' };
    if (product.stock <= product.lowStockThreshold) return { label: 'Low Stock', className: 'status-low' };
    return { label: 'In Stock', className: 'status-in' };
  }

  function getVisibleProducts() {
    const query = elements.search.value.trim().toLowerCase();
    const category = elements.category.value;
    const visible = data.products.filter((product) => {
      const matchesQuery = !query || product.name.toLowerCase().includes(query) || product.sku.toLowerCase().includes(query);
      return matchesQuery && (category === 'all' || product.category === category);
    });
    const sort = elements.sort.value;
    return visible.sort((first, second) => {
      if (sort === 'price-asc') return first.price - second.price;
      if (sort === 'price-desc') return second.price - first.price;
      if (sort === 'stock-asc') return first.stock - second.stock;
      if (sort === 'stock-desc') return second.stock - first.stock;
      return 0;
    });
  }

  function renderCategories() {
    const current = elements.category.value;
    const categories = [...new Set(data.products.map((product) => product.category))].sort();
    elements.category.innerHTML = '<option value="all">All categories</option>' + categories.map((category) => `<option value="${escapeHtml(category)}">${escapeHtml(category)}</option>`).join('');
    elements.category.value = categories.includes(current) ? current : 'all';
  }

  function renderProducts() {
    const visibleProducts = getVisibleProducts();
    const page = window.StockFlowPagination.slice(visibleProducts, paginationState);
    const products = page.records;
    elements.count.textContent = data.products.length;
    elements.list.innerHTML = products.map((product) => {
      const status = getStatus(product);
      return `<tr><td><strong>${escapeHtml(product.name)}</strong></td><td class="sku-cell">${escapeHtml(product.sku)}</td><td>${escapeHtml(product.category)}</td><td>৳${product.price.toLocaleString()}</td><td>${product.stock}</td><td><span class="stock-status ${status.className}"><i></i>${status.label}</span></td><td><div class="row-actions"><button type="button" data-edit-product="${escapeHtml(product.id)}">Edit</button><button type="button" data-delete-product="${escapeHtml(product.id)}">Delete</button></div></td></tr>`;
    }).join('');
    const noProducts = data.products.length === 0;
    const noResults = !noProducts && products.length === 0;
    elements.empty.hidden = !noProducts && !noResults;
    elements.list.parentElement.classList.toggle('is-empty', noProducts || noResults);
    elements.emptyTitle.textContent = noProducts ? 'No products yet' : 'No products found';
    elements.emptyMessage.textContent = noProducts ? 'Add your first product to start building your catalog.' : 'Try changing your search or filter criteria.';
    elements.empty.querySelector('[data-empty-action]').hidden = !noProducts;
    window.StockFlowPagination.render(document.querySelector('[data-product-pagination]'), paginationState, page, renderProducts, 'products');
  }

  function showFeedback(message, type) {
    elements.feedback.textContent = message;
    elements.feedback.className = `feedback ${type || ''}`;
    window.setTimeout(() => { elements.feedback.textContent = ''; elements.feedback.className = 'feedback'; }, 3500);
  }

  function openForm(product) {
    editingProductId = product ? product.id : null;
    elements.modalTitle.textContent = product ? 'Edit Product' : 'Add Product';
    elements.form.reset();
    clearErrors();
    if (product) Object.keys(product).forEach((key) => { if (elements.form.elements[key]) elements.form.elements[key].value = product[key]; });
    elements.modal.hidden = false;
    elements.form.elements.name.focus();
  }

  function closeForm() { elements.modal.hidden = true; editingProductId = null; clearErrors(); }

  function clearErrors() { document.querySelectorAll('.field-error').forEach((error) => { error.textContent = ''; }); document.querySelectorAll('.form-grid input').forEach((input) => input.classList.remove('has-error')); }

  function validateProduct(values) {
    const errors = {};
    ['name', 'sku', 'category'].forEach((field) => { if (!values[field]) errors[field] = 'This field is required.'; });
    const price = Number(values.price);
    const stock = Number(values.stock);
    const threshold = Number(values.lowStockThreshold);
    if (values.price === '' || !Number.isFinite(price) || price < 0) errors.price = 'Enter a valid non-negative price.';
    if (values.stock === '') errors.stock = 'Stock quantity is required.';
    else if (stock < 0) errors.stock = 'Stock quantity cannot be negative.';
    else if (!Number.isInteger(stock)) errors.stock = 'Stock quantity must be a whole number. Decimals are not allowed.';
    if (values.lowStockThreshold === '') errors.lowStockThreshold = 'Low-stock threshold is required.';
    else if (threshold < 0) errors.lowStockThreshold = 'Low-stock threshold cannot be negative.';
    else if (!Number.isInteger(threshold)) errors.lowStockThreshold = 'Low-stock threshold must be a whole number. Decimals are not allowed.';
    const duplicate = data.products.find((product) => product.sku.trim().toUpperCase() === values.sku.trim().toUpperCase() && product.id !== editingProductId);
    if (duplicate) errors.sku = 'This SKU is already in use.';
    return { errors, price, stock, threshold };
  }

  function clearCorrectedFieldError(input) {
    const values = Object.fromEntries(new FormData(elements.form).entries());
    if (input.name === 'sku') values.sku = input.value.trim().toUpperCase();
    const result = validateProduct(values);
    if (!result.errors[input.name]) {
      input.classList.remove('has-error');
      const error = document.querySelector(`[data-error-for="${input.name}"]`);
      if (error) error.textContent = '';
    }
  }

  function addActivity(type, product, timestamp) {
    return { id: window.StockFlowStorage.generateId('act'), type, description: `${product.name} product ${type === 'product_created' ? 'created' : type === 'product_updated' ? 'updated' : 'deleted'}`, entityType: 'product', entityId: product.id, createdAt: timestamp };
  }

  function handleSubmit(event) {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(elements.form).entries());
    values.name = values.name.trim(); values.sku = values.sku.trim().toUpperCase(); values.category = values.category.trim();
    const result = validateProduct(values);
    clearErrors();
    Object.entries(result.errors).forEach(([field, message]) => { document.querySelector(`[data-error-for="${field}"]`).textContent = message; elements.form.elements[field].classList.add('has-error'); });
    if (Object.keys(result.errors).length) return;
    const timestamp = new Date().toISOString();
    const product = { id: editingProductId || window.StockFlowStorage.generateId('prod'), name: values.name, sku: values.sku, category: values.category, price: result.price, stock: result.stock, lowStockThreshold: result.threshold, createdAt: timestamp, updatedAt: timestamp };
    const existing = editingProductId ? data.products.find((item) => item.id === editingProductId) : null;
    if (existing) { product.createdAt = existing.createdAt; }
    const nextProducts = existing ? data.products.map((item) => item.id === editingProductId ? product : item) : [...data.products, product];
    const nextData = { ...data, products: nextProducts, activities: [...data.activities, addActivity(existing ? 'product_updated' : 'product_created', product, timestamp)] };
    if (!window.StockFlowStorage.saveData(nextData)) { showFeedback('Product could not be saved.', 'error'); return; }
    data = nextData; closeForm(); renderCategories(); renderProducts(); showFeedback(existing ? 'Product updated successfully.' : 'Product added successfully.', 'success'); if (window.StockFlowDashboard) window.StockFlowDashboard.refresh();
  }

  function deleteProduct(productId) {
    data = window.StockFlowStorage.loadData();
    const product = data.products.find((item) => item.id === productId);
    if (!product || !window.confirm(`Delete ${product.name}? This action cannot be undone.`)) return;
    const activeOrder = data.orders.find((order) => ['pending', 'processing'].includes(order.status) && order.items.some((item) => item.productId === productId));
    if (activeOrder) { showFeedback(`Cannot delete this product while order ${activeOrder.orderNumber} is active.`, 'error'); return; }
    const timestamp = new Date().toISOString();
    const nextData = { ...data, products: data.products.filter((item) => item.id !== productId), activities: [...data.activities, addActivity('product_deleted', product, timestamp)] };
    if (!window.StockFlowStorage.saveData(nextData)) { showFeedback('Product could not be deleted.', 'error'); return; }
    data = nextData; renderCategories(); renderProducts(); showFeedback('Product deleted successfully.', 'success'); if (window.StockFlowDashboard) window.StockFlowDashboard.refresh();
  }

  elements.form.addEventListener('submit', handleSubmit);
  elements.form.elements.sku.addEventListener('input', (event) => {
    const input = event.target;
    const cursorPosition = input.selectionStart;
    input.value = input.value.toUpperCase();
    input.setSelectionRange(cursorPosition, cursorPosition);
    clearCorrectedFieldError(input);
  });
  elements.form.querySelectorAll('input').forEach((input) => {
    if (input.name !== 'sku') input.addEventListener('input', () => clearCorrectedFieldError(input));
  });
  elements.search.addEventListener('input', () => { window.StockFlowPagination.reset(paginationState); renderProducts(); }); elements.category.addEventListener('change', () => { window.StockFlowPagination.reset(paginationState); renderProducts(); }); elements.sort.addEventListener('change', () => { window.StockFlowPagination.reset(paginationState); renderProducts(); });
  document.querySelector('[data-add-product]').addEventListener('click', () => openForm()); document.querySelector('[data-empty-action]').addEventListener('click', () => openForm());
  document.querySelector('[data-modal-close]').addEventListener('click', closeForm); document.querySelector('[data-modal-cancel]').addEventListener('click', closeForm);
  elements.modal.addEventListener('click', (event) => { if (event.target === elements.modal) closeForm(); });
  elements.list.addEventListener('click', (event) => { const editId = event.target.dataset.editProduct; const deleteId = event.target.dataset.deleteProduct; if (editId) openForm(data.products.find((product) => product.id === editId)); if (deleteId) deleteProduct(deleteId); });
  window.StockFlowProducts = { refresh: () => { data = window.StockFlowStorage.loadData(); renderCategories(); renderProducts(); } };
  renderCategories(); renderProducts();
}());
