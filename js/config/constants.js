(function (root) {
    root.SESSION_KEY = 'todoapp_current_user';
    root.USERS_KEY = 'todoapp_registered_users';

    root.todosKeyForUser = function todosKeyForUser(username) {
        return 'todos_' + username;
    };
})(window.TodoApp = window.TodoApp || {});
