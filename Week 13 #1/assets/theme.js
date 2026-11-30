(() => {
    const root = document.documentElement, button = document.getElementById('themeToggle');
    const saved = localStorage.getItem('anar-theme'); if (saved === 'light') root.dataset.theme = 'light';
    const update = () => { if (button) button.textContent = root.dataset.theme === 'light' ? '🌙 Dark mode' : '☀️ Light mode' };
    update(); if (button) button.addEventListener('click', () => { root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light'; localStorage.setItem('anar-theme', root.dataset.theme); update() });
})();
