(function (root) {
    root.createAuthUI = function createAuthUI(options) {
        const onLogin = options.onLogin;
        const authView = document.getElementById('auth-view');
        const todoView = document.getElementById('todo-view');
        const loginForm = document.getElementById('login-form');
        const signupForm = document.getElementById('signup-form');
        const loginError = document.getElementById('login-error');
        const signupError = document.getElementById('signup-error');
        const authTabs = document.querySelectorAll('.auth-tab');
        const authPanels = document.querySelectorAll('.auth-panel');
        const logoutButton = document.getElementById('logout-button');
        const currentUserEl = document.getElementById('current-user');

        function showAuthError(el, message) {
            if (!el) return;
            if (message) {
                el.textContent = message;
                el.hidden = false;
            } else {
                el.hidden = true;
            }
        }

        function showLogin() {
            authView.hidden = false;
            todoView.hidden = true;
        }

        function showTodoApp(username) {
            root.setCurrentUsername(username);
            currentUserEl.textContent = username;
            authView.hidden = true;
            todoView.hidden = false;
            onLogin(username);
        }

        function setAuthTab(tab) {
            authTabs.forEach(function (btn) {
                btn.classList.toggle('active', btn.dataset.tab === tab);
            });
            authPanels.forEach(function (panel) {
                const isLogin = panel.id === 'login-form';
                panel.classList.toggle(
                    'active',
                    (tab === 'login' && isLogin) || (tab === 'signup' && !isLogin)
                );
            });
        }

        authTabs.forEach(function (btn) {
            btn.addEventListener('click', function () {
                setAuthTab(btn.dataset.tab);
            });
        });

        signupForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const username = document.getElementById('signup-username').value.trim();
            const password = document.getElementById('signup-password').value;
            const confirm = document.getElementById('signup-password-confirm').value;
            if (!username || !password) {
                showAuthError(signupError, 'Username and password are required.');
                return;
            }
            if (password !== confirm) {
                showAuthError(signupError, 'Passwords do not match.');
                return;
            }
            const result = root.registerUser(username, password);
            if (!result.ok) {
                showAuthError(signupError, result.error);
                return;
            }
            signupForm.reset();
            showAuthError(signupError, '');
            setAuthTab('login');
            document.getElementById('login-username').value = username;
        });

        loginForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const username = document.getElementById('login-username').value.trim();
            const password = document.getElementById('login-password').value;
            if (!username || !password) {
                showAuthError(loginError, 'Enter username and password.');
                return;
            }
            if (!root.findUser(username, password)) {
                showAuthError(loginError, 'Invalid username or password. Sign up first.');
                return;
            }
            showAuthError(loginError, '');
            loginForm.reset();
            showTodoApp(username);
        });

        logoutButton.addEventListener('click', function () {
            root.clearSession();
            showLogin();
            onLogin(null);
        });

        return { showLogin: showLogin, showTodoApp: showTodoApp };
    };
})(window.TodoApp);
