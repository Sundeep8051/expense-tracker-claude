// main.js — students will add JavaScript here as features are built

// ------------------------------------------------------------------ //
// Theme toggle                                                        //
// The initial theme is set by an inline script in base.html <head>.  //
// ------------------------------------------------------------------ //

(function () {
    var STORAGE_KEY = 'spendly-theme';
    var button = document.getElementById('theme-toggle');
    if (!button) return;

    function applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        var isDark = theme === 'dark';
        button.setAttribute('aria-pressed', String(isDark));
        button.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    }

    applyTheme(document.documentElement.getAttribute('data-theme') || 'light');

    button.addEventListener('click', function () {
        var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        try { localStorage.setItem(STORAGE_KEY, next); } catch (e) {}
    });
})();
