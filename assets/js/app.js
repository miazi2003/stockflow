// Initialize the data layer without connecting it to dashboard business logic yet.
const applicationData = window.StockFlowStorage.loadData();
const navItems = document.querySelectorAll('[data-page]');
const pageSections = document.querySelectorAll('[data-section]');
const pageTitle = document.querySelector('[data-page-title]');
const sidebar = document.querySelector('[data-sidebar]');
const sidebarOverlay = document.querySelector('[data-sidebar-overlay]');

function setActivePage(pageName) {
  pageSections.forEach((section) => section.classList.toggle('active', section.dataset.section === pageName));
  const navigationPage = pageName === 'inventory-history' ? 'inventory' : pageName;
  navItems.forEach((item) => item.classList.toggle('active', item.dataset.page === navigationPage));
  pageTitle.textContent = pageName === 'activity' ? 'Activity Log' : pageName === 'inventory-history' ? 'Stock Movement History' : pageName[0].toUpperCase() + pageName.slice(1);
  document.title = `StockFlow | ${pageTitle.textContent}`;
  if (pageName === 'dashboard' && window.StockFlowDashboard) window.StockFlowDashboard.refresh();
  if (pageName === 'activity' && window.StockFlowActivity) window.StockFlowActivity.refresh();
  if (pageName === 'inventory-history' && window.StockFlowMovementHistory) window.StockFlowMovementHistory.refresh();
  closeSidebar();
}

function openSidebar() {
  sidebar.classList.add('is-open');
  sidebarOverlay.classList.add('is-visible');
}

function closeSidebar() {
  sidebar.classList.remove('is-open');
  sidebarOverlay.classList.remove('is-visible');
}

navItems.forEach((item) => item.addEventListener('click', (event) => {
  event.preventDefault();
  setActivePage(item.dataset.page);
  window.history.replaceState(null, '', `#${item.dataset.page}`);
}));

document.querySelector('[data-sidebar-toggle]').addEventListener('click', openSidebar);
document.querySelector('[data-sidebar-close]').addEventListener('click', closeSidebar);
sidebarOverlay.addEventListener('click', closeSidebar);

const initialPage = window.location.hash.slice(1);
if (initialPage && document.querySelector(`[data-section="${initialPage}"]`)) setActivePage(initialPage);
