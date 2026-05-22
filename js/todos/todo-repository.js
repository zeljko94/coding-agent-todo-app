(function (root) {
    root.loadTodos = function loadTodos(username) {
        if (!username) return [];
        try {
            return JSON.parse(localStorage.getItem(root.todosKeyForUser(username)) || '[]');
        } catch {
            return [];
        }
    };

    root.saveTodos = function saveTodos(username, todos) {
        if (!username) return;
        localStorage.setItem(root.todosKeyForUser(username), JSON.stringify(todos));
    };
})(window.TodoApp);
