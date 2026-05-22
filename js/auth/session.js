(function (root) {
    root.getCurrentUsername = function getCurrentUsername() {
        return localStorage.getItem(root.SESSION_KEY) || '';
    };

    root.setCurrentUsername = function setCurrentUsername(username) {
        if (username) {
            localStorage.setItem(root.SESSION_KEY, username);
        } else {
            localStorage.removeItem(root.SESSION_KEY);
        }
    };

    root.clearSession = function clearSession() {
        root.setCurrentUsername('');
    };

    root.resumeSession = function resumeSession() {
        const username = root.getCurrentUsername();
        if (!username) return null;
        const users = root.loadUsers();
        return users.some(function (u) { return u.username === username; }) ? username : null;
    };
})(window.TodoApp);
