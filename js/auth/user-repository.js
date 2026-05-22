(function (root) {
    function loadUsers() {
        try {
            return JSON.parse(localStorage.getItem(root.USERS_KEY) || '[]');
        } catch {
            return [];
        }
    }

    function saveUsers(users) {
        localStorage.setItem(root.USERS_KEY, JSON.stringify(users));
    }

    root.loadUsers = loadUsers;
    root.saveUsers = saveUsers;

    root.findUser = function findUser(username, password) {
        const users = loadUsers();
        return users.find(function (u) {
            return u.username === username && u.password === password;
        }) || null;
    };

    root.registerUser = function registerUser(username, password) {
        const users = loadUsers();
        if (users.some(function (u) { return u.username === username; })) {
            return { ok: false, error: 'Username already taken.' };
        }
        users.push({ username: username, password: password });
        saveUsers(users);
        return { ok: true };
    };
})(window.TodoApp);
