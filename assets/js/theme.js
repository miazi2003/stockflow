(function () {
  const key = 'stockflow_theme';
  function apply(theme) { document.documentElement.dataset.theme = theme; const button = document.querySelector('[data-theme-toggle]'); if (button) { button.textContent = theme === 'dark' ? '☀' : '☾'; button.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'); } }
  const saved = localStorage.getItem(key) || 'light'; apply(saved);
  document.addEventListener('click', (event) => { if (event.target.closest('[data-theme-toggle]')) { const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; localStorage.setItem(key, next); apply(next); } });
}());
