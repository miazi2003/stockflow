(function () {
  'use strict';

  const STORAGE_KEY = 'stockflow_db';
  const REQUIRED_ARRAYS = ['products', 'orders', 'stockMovements', 'activities'];

  function createInitialData() {
    return {
      version: 1,
      products: [],
      orders: [],
      stockMovements: [],
      activities: []
    };
  }

  function generateId(prefix) {
    return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  }

  function saveData(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      return true;
    } catch (error) {
      console.error('StockFlow could not save data to LocalStorage.', error);
      return false;
    }
  }

  function hasExpectedArrays(data) {
    return data && REQUIRED_ARRAYS.every((key) => Array.isArray(data[key]));
  }

  function createDemoProducts() {
    const now = new Date().toISOString();
    return [
      { id: 'prod_001', name: 'Wireless Mouse', sku: 'WM-001', category: 'Accessories', price: 850, stock: 45, lowStockThreshold: 10, createdAt: now, updatedAt: now },
      { id: 'prod_002', name: 'Mechanical Keyboard', sku: 'MK-002', category: 'Accessories', price: 3250, stock: 18, lowStockThreshold: 8, createdAt: now, updatedAt: now },
      { id: 'prod_003', name: 'USB-C Hub', sku: 'UCH-003', category: 'Connectivity', price: 1850, stock: 7, lowStockThreshold: 10, createdAt: now, updatedAt: now },
      { id: 'prod_004', name: 'Laptop Stand', sku: 'LS-004', category: 'Office', price: 2450, stock: 26, lowStockThreshold: 5, createdAt: now, updatedAt: now },
      { id: 'prod_005', name: 'Noise Cancelling Headphones', sku: 'NCH-005', category: 'Audio', price: 6750, stock: 0, lowStockThreshold: 6, createdAt: now, updatedAt: now },
      { id: 'prod_006', name: '1080p Webcam', sku: 'WC-006', category: 'Video', price: 3950, stock: 12, lowStockThreshold: 5, createdAt: now, updatedAt: now }
    ];
  }

  function loadData() {
    let storedValue;

    try {
      storedValue = localStorage.getItem(STORAGE_KEY);
    } catch (error) {
      console.error('StockFlow could not access LocalStorage. Data will remain in memory for this session.', error);
      return createInitialData();
    }

    if (storedValue === null) {
      const initialData = createInitialData();
      initialData.products = createDemoProducts();
      saveData(initialData);
      return initialData;
    }

    try {
      const savedData = JSON.parse(storedValue);
      if (!hasExpectedArrays(savedData)) {
        console.error('StockFlow data is missing required arrays. Existing LocalStorage data was left unchanged.');
        return createInitialData();
      }
      return savedData;
    } catch (error) {
      console.error('StockFlow data is not valid JSON. Existing LocalStorage data was left unchanged.', error);
      return createInitialData();
    }
  }

  window.StockFlowStorage = {
    STORAGE_KEY,
    createInitialData,
    generateId,
    saveData,
    loadData
  };
}());
