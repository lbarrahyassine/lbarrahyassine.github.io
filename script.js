// The starting theme is applied by the small inline script in <head>, before the
// page is drawn, so there is no flash. Light is the default. This file keeps the
// toggle in sync with that theme and saves the visitor's choice.
document.addEventListener('DOMContentLoaded', function() {
    const themeToggle = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;
    const themeColorMeta = document.querySelector('meta[name="theme-color"]');

    // Guard clause - make sure elements exist
    if (!themeToggle) {
        console.warn('Theme toggle element not found');
        return;
    }

    function applyTheme(isDark) {
        htmlElement.classList.toggle('dark-theme', isDark);
        if (themeColorMeta) {
            themeColorMeta.setAttribute('content', isDark ? '#1F1B24' : '#f9f9f9');
        }
    }

    // Checked = dark theme (moon), unchecked = light theme (sun)
    themeToggle.checked = htmlElement.classList.contains('dark-theme');
    applyTheme(themeToggle.checked);

    themeToggle.addEventListener('change', function() {
        applyTheme(this.checked);
        try {
            localStorage.setItem('theme', this.checked ? 'dark' : 'light');
        } catch (e) {
            // Storage can be blocked (private mode); the theme still switches for this visit
        }
    });
});
