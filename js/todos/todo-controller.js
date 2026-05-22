(function (root) {
    root.createTodoController = function createTodoController(username) {
        const todoInput = document.getElementById('todoInput');
        const addTodoBtn = document.getElementById('addTodoBtn');
        const todoList = document.getElementById('todoList');
        const filterBtns = document.querySelectorAll('.filter-btn');
        const clearCompletedBtn = document.getElementById('clearCompletedBtn');
        const todoCount = document.getElementById('todo-count');

        let todos = root.loadTodos(username);
        let currentFilter = 'all';

        function persist() {
            root.saveTodos(username, todos);
        }

        function renderTodos() {
            todoList.innerHTML = '';
            const filtered = todos.filter(function (todo) {
                if (currentFilter === 'active') return !todo.completed;
                if (currentFilter === 'completed') return todo.completed;
                return true;
            });

            if (filtered.length === 0) {
                const empty = document.createElement('li');
                empty.className = 'todo-item empty-state';
                empty.textContent = 'No todos yet.';
                todoList.appendChild(empty);
            }

            filtered.forEach(function (todo) {
                const li = document.createElement('li');
                li.className = 'todo-item' + (todo.completed ? ' completed' : '');

                const contentDiv = document.createElement('div');
                contentDiv.className = 'todo-item-content';

                const checkbox = document.createElement('input');
                checkbox.type = 'checkbox';
                checkbox.className = 'todo-checkbox';
                checkbox.checked = todo.completed;
                checkbox.addEventListener('change', function () {
                    toggleTodo(todo.id);
                });

                const textSpan = document.createElement('span');
                textSpan.className = 'todo-text';
                textSpan.textContent = todo.text;

                contentDiv.appendChild(checkbox);
                contentDiv.appendChild(textSpan);

                const deleteBtn = document.createElement('button');
                deleteBtn.type = 'button';
                deleteBtn.className = 'delete-btn';
                deleteBtn.innerHTML = '&times;';
                deleteBtn.addEventListener('click', function () {
                    deleteTodo(todo.id);
                });

                li.appendChild(contentDiv);
                li.appendChild(deleteBtn);
                todoList.appendChild(li);
            });

            const active = todos.filter(function (t) { return !t.completed; }).length;
            todoCount.textContent = active + ' item' + (active === 1 ? '' : 's') + ' left';
        }

        function addTodo() {
            const text = todoInput.value.trim();
            if (!text) return;
            todos.push({ id: Date.now().toString(), text: text, completed: false });
            persist();
            renderTodos();
            todoInput.value = '';
        }

        function toggleTodo(id) {
            todos = todos.map(function (t) {
                return t.id === id ? Object.assign({}, t, { completed: !t.completed }) : t;
            });
            persist();
            renderTodos();
        }

        function deleteTodo(id) {
            todos = todos.filter(function (t) { return t.id !== id; });
            persist();
            renderTodos();
        }

        addTodoBtn.addEventListener('click', addTodo);
        todoInput.addEventListener('keypress', function (e) {
            if (e.key === 'Enter') addTodo();
        });

        filterBtns.forEach(function (btn) {
            btn.addEventListener('click', function (e) {
                if (btn.id === 'clearCompletedBtn') return;
                filterBtns.forEach(function (b) {
                    if (b.id !== 'clearCompletedBtn') b.classList.remove('active');
                });
                e.target.classList.add('active');
                currentFilter = e.target.getAttribute('data-filter');
                renderTodos();
            });
        });

        clearCompletedBtn.addEventListener('click', function () {
            todos = todos.filter(function (t) { return !t.completed; });
            persist();
            renderTodos();
        });

        return {
            renderTodos: renderTodos,
            flush: persist,
        };
    };
})(window.TodoApp);
