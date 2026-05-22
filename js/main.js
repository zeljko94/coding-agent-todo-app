document.addEventListener('DOMContentLoaded', function () {
    const TodoApp = window.TodoApp;
    let todoController = null;

    const auth = TodoApp.createAuthUI({
        onLogin: function (username) {
            if (username) {
                todoController = TodoApp.createTodoController(username);
                todoController.renderTodos();
            } else if (todoController) {
                todoController.flush();
                todoController = null;
            }
        },
    });

    const session = TodoApp.resumeSession();
    if (session) {
        auth.showTodoApp(session);
    } else {
        auth.showLogin();
    }
});
