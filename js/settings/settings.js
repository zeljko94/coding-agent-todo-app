(function (root) {
    var DEFAULTS = { theme: 'dark' };

    function loadSettings() {
        try {
            var raw = localStorage.getItem(root.SETTINGS_KEY);
            if (!raw) return Object.assign({}, DEFAULTS);
            return Object.assign({}, DEFAULTS, JSON.parse(raw));
        } catch (e) {
            return Object.assign({}, DEFAULTS);
        }
    }

    function saveSettings(settings) {
        localStorage.setItem(root.SETTINGS_KEY, JSON.stringify(settings));
    }

    function applyTheme(theme) {
        var t = theme === 'light' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', t);
        return t;
    }

    root.loadSettings = loadSettings;
    root.saveSettings = saveSettings;
    root.applyTheme = applyTheme;

    root.initSettings = function initSettings() {
        var settings = loadSettings();
        applyTheme(settings.theme);
        return settings;
    };

    root.createSettingsUI = function createSettingsUI(options) {
        var onBack = options.onBack || function () {};
        var settingsView = document.getElementById('settings-view');
        var authView = document.getElementById('auth-view');
        var todoView = document.getElementById('todo-view');
        var themeSelect = document.getElementById('theme-select');
        var backBtn = document.getElementById('settings-back-btn');
        var lastView = 'auth';

        function showSettings(from) {
            lastView = from || lastView;
            if (authView) authView.hidden = true;
            if (todoView) todoView.hidden = true;
            if (settingsView) settingsView.hidden = false;
            var settings = loadSettings();
            if (themeSelect) themeSelect.value = settings.theme;
        }

        function hideSettings() {
            if (settingsView) settingsView.hidden = true;
            onBack(lastView);
        }

        if (themeSelect) {
            themeSelect.addEventListener('change', function () {
                var settings = loadSettings();
                settings.theme = applyTheme(themeSelect.value);
                saveSettings(settings);
            });
        }

        if (backBtn) {
            backBtn.addEventListener('click', hideSettings);
        }

        document.querySelectorAll('.open-settings-btn').forEach(function (btn) {
            btn.addEventListener('click', function () {
                var from = btn.getAttribute('data-from') || 'auth';
                showSettings(from);
            });
        });

        return { showSettings: showSettings, hideSettings: hideSettings };
    };
})(window.TodoApp);
