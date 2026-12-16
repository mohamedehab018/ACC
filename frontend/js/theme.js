
(function () {
  var STORAGE_KEY = 'theme';
  var VALID_THEMES = { light: true, dark: true };

  function getStoredTheme() {
    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      return VALID_THEMES[saved] ? saved : null;
    } catch (e) {
      return null;
    }
  }

  function saveTheme(theme) {
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch (e) {
      
    }
  }

  function getSystemTheme() {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  }

  function applyTheme(theme) {
    var resolved = VALID_THEMES[theme] ? theme : 'light';
    document.documentElement.setAttribute('data-theme', resolved);
    return resolved;
  }

  var currentTheme = applyTheme(getStoredTheme() || getSystemTheme());

  function syncToggleButtons(theme) {
    var isDark = theme === 'dark';
    var buttons = document.querySelectorAll('[data-theme-toggle], #theme-toggle');

    buttons.forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(isDark));
      btn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');

      var labelEl = btn.querySelector('[data-theme-label]');
      if (labelEl) {
        labelEl.textContent = isDark ? 'Light Mode' : 'Dark Mode';
      }
    });
  }

  function setTheme(theme, persist) {
    if (persist === void 0) persist = true;
    currentTheme = applyTheme(theme);
    if (persist) {
      saveTheme(currentTheme);
    }
    syncToggleButtons(currentTheme);
    window.dispatchEvent(new CustomEvent('themechange', { detail: { theme: currentTheme } }));
    return currentTheme;
  }

  function toggleTheme() {
    return setTheme(currentTheme === 'dark' ? 'light' : 'dark', true);
  }

  
  window.ThemeManager = {
    getTheme: function () {
      return currentTheme;
    },
    setTheme: setTheme,
    toggleTheme: toggleTheme
  };

  document.addEventListener('DOMContentLoaded', function () {
    syncToggleButtons(currentTheme);

    document.addEventListener('click', function (event) {
      var toggleBtn = event.target.closest('[data-theme-toggle], #theme-toggle');
      if (!toggleBtn) return;
      toggleTheme();
    });

    if (window.requestAnimationFrame) {
      window.requestAnimationFrame(function () {
        document.documentElement.classList.add('theme-ready');
      });
    } else {
      document.documentElement.classList.add('theme-ready');
    }
  });

  window.addEventListener('storage', function (event) {
    if (event.key !== STORAGE_KEY || !VALID_THEMES[event.newValue]) return;
    currentTheme = applyTheme(event.newValue);
    syncToggleButtons(currentTheme);
    window.dispatchEvent(new CustomEvent('themechange', { detail: { theme: currentTheme } }));
  });
})();
